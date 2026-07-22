import { createClient } from '@supabase/supabase-js';
import { LeadData } from './types';

// Read config from Vite env variables or fallback to provided credentials
const metaEnv = (import.meta as any).env || {};

function getSanitizedUrl(): string {
  const defaultUrl = 'https://asywqnmantupwctlvupd.supabase.co';
  try {
    let url = metaEnv.VITE_SUPABASE_URL;
    if (!url || typeof url !== 'string' || !url.trim()) {
      return defaultUrl;
    }
    url = url.trim().replace(/\/rest\/v1\/?$/, '');
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return defaultUrl;
    }
    return url;
  } catch {
    return defaultUrl;
  }
}

function getSanitizedKey(): string {
  const defaultKey = 'sb_publishable_AO5oqc0MwSlM7udAlDvlWw_-bW80n65';
  try {
    const key = metaEnv.VITE_SUPABASE_ANON_KEY;
    if (!key || typeof key !== 'string' || !key.trim()) {
      return defaultKey;
    }
    return key.trim();
  } catch {
    return defaultKey;
  }
}

export const SUPABASE_URL = getSanitizedUrl();
export const SUPABASE_ANON_KEY = getSanitizedKey();

// Track the latest error to display in the UI
export interface SupabaseErrorDetail {
  message: string;
  details: string;
  hint: string;
  code: string;
}

export let lastSupabaseError: SupabaseErrorDetail | null = null;

export function clearSupabaseError() {
  lastSupabaseError = null;
}

let clientInstance: ReturnType<typeof createClient> | null = null;

try {
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    clientInstance = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      global: {
        fetch: (input, init) => window.fetch(input, init)
      }
    });
  }
} catch (err) {
  console.error('Failed to initialize Supabase client:', err);
}

export const supabase = clientInstance!;

export const isSupabaseConfigured = (): boolean => {
  return !!(supabase && SUPABASE_URL && SUPABASE_ANON_KEY);
};

/**
 * Salva ou atualiza um lead no Supabase.
 * Usa inserção direta por padrão (compatível com políticas RLS de INSERT público)
 * e implementa fallbacks automáticos para esquemas legados ou colunas ausentes.
 */
export async function saveLeadToSupabase(lead: LeadData): Promise<boolean> {
  if (!isSupabaseConfigured()) {
    return false;
  }

  // 1. Full data payload (todos os campos mais recentes)
  const fullPayload = {
    id: lead.id,
    name: lead.name,
    email: lead.email,
    whatsapp: lead.whatsapp,
    store_name: lead.storeName,
    store_url: lead.storeUrl,
    submitted_at: lead.submittedAt,
    monthly_revenue: lead.monthlyRevenue,
    monthly_traffic: lead.monthlyTraffic,
    average_ticket: lead.averageTicket,
    current_conversion_rate: lead.currentConversionRate,
    monthly_purchases: lead.monthlyPurchases,
    is_conversion_estimated: lead.isConversionEstimated,
    is_traffic_estimated: lead.isTrafficEstimated,
    rcs_score: lead.rcsScore,
    classification: lead.classification,
    efficiency_factor: lead.efficiencyFactor,
    potential_conversion_rate: lead.potentialConversionRate,
    potential_revenue: lead.potentialRevenue,
    monthly_loss: lead.monthlyLoss,
    yearly_loss: lead.yearlyLoss,
    answers: lead.answers || {} // JSON column
  };

  // 2. Base payload (sem colunas mais recentes como estimativas e compras para retrocompatibilidade)
  const basePayload = {
    id: lead.id,
    name: lead.name,
    email: lead.email,
    whatsapp: lead.whatsapp,
    store_name: lead.storeName,
    store_url: lead.storeUrl,
    submitted_at: lead.submittedAt,
    monthly_revenue: lead.monthlyRevenue,
    monthly_traffic: lead.monthlyTraffic,
    average_ticket: lead.averageTicket,
    current_conversion_rate: lead.currentConversionRate,
    rcs_score: lead.rcsScore,
    classification: lead.classification,
    efficiency_factor: lead.efficiencyFactor,
    potential_conversion_rate: lead.potentialConversionRate,
    potential_revenue: lead.potentialRevenue,
    monthly_loss: lead.monthlyLoss,
    yearly_loss: lead.yearlyLoss,
    answers: lead.answers || {}
  };

  // 3. Minimal payload (apenas contato e pontuação básica)
  const minimalPayload = {
    id: lead.id,
    name: lead.name,
    email: lead.email,
    whatsapp: lead.whatsapp,
    store_name: lead.storeName,
    store_url: lead.storeUrl,
    submitted_at: lead.submittedAt,
    rcs_score: lead.rcsScore
  };

  const payloadsToTry = [fullPayload, basePayload, minimalPayload];

  for (let i = 0; i < payloadsToTry.length; i++) {
    const payload = payloadsToTry[i];

    // Tenta primeiro INSERT direto (funciona melhor com RLS público sem necessidade de permissão de UPDATE)
    const { error: insertErr } = await (supabase.from('leads') as any).insert(payload);

    if (!insertErr) {
      clearSupabaseError();
      console.log(`✅ Lead salvo com sucesso no Supabase (tentativa ${i + 1})!`);
      return true;
    }

    // Se o erro for chave duplicada / ID existente (código Postgres 23505), faz UPDATE
    if (insertErr.code === '23505') {
      const { error: updateErr } = await (supabase.from('leads') as any)
        .update(payload)
        .eq('id', lead.id);

      if (!updateErr) {
        clearSupabaseError();
        console.log('✅ Lead atualizado com sucesso no Supabase!');
        return true;
      }

      // Tenta upsert como última alternativa para duplicação
      const { error: upsertErr } = await (supabase.from('leads') as any)
        .upsert(payload, { onConflict: 'id' });

      if (!upsertErr) {
        clearSupabaseError();
        return true;
      }
    }

    // Verifica se o erro ocorreu por coluna inexistente no banco do usuário
    const isColumnError = 
      insertErr.code === 'PGRST204' || 
      insertErr.code === '42703' || 
      (insertErr.message && (
        insertErr.message.toLowerCase().includes('column') || 
        insertErr.message.toLowerCase().includes('schema cache') ||
        insertErr.message.toLowerCase().includes('could not find')
      ));

    if (isColumnError && i < payloadsToTry.length - 1) {
      console.warn(`⚠️ Coluna ausente no Supabase na tentativa ${i + 1}. Tentando payload simplificado...`, insertErr.message);
      continue;
    }

    // Se chegou aqui e é a última tentativa ou outro tipo de erro (ex: RLS / permissão / tabela não existe)
    console.error('❌ Erro no salvamento do Supabase:', insertErr);
    
    let friendlyMessage = insertErr.message || 'Erro ao gravar no Supabase.';
    if (insertErr.code === '42P01' || (insertErr.message && insertErr.message.includes('relation "public.leads" does not exist'))) {
      friendlyMessage = 'A tabela "leads" ainda não existe no seu projeto Supabase. Por favor, execute o script SQL no Admin Panel.';
    } else if (insertErr.code === '42501' || (insertErr.message && insertErr.message.toLowerCase().includes('row-level security'))) {
      friendlyMessage = 'Erro de RLS (Row Level Security). Desative o RLS ou aplique as políticas públicas na tabela "leads".';
    }

    lastSupabaseError = {
      message: friendlyMessage,
      details: insertErr.details || '',
      hint: insertErr.hint || '',
      code: insertErr.code || ''
    };
    return false;
  }

  return false;
}

/**
 * Busca todos os leads do Supabase ordenados por data de envio (mais recentes primeiro).
 */
export async function getLeadsFromSupabase(): Promise<LeadData[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  try {
    const { data, error } = await (supabase.from('leads') as any)
      .select('*');

    if (error) {
      console.error('❌ Erro ao buscar leads no Supabase:', error);
      lastSupabaseError = {
        message: error.message,
        details: error.details || '',
        hint: error.hint || '',
        code: error.code || ''
      };
      return [];
    }

    if (!data) return [];

    // Mapeia de volta do banco tratando tanto snake_case quanto camelCase
    const leads: LeadData[] = data.map((item: any) => ({
      id: item.id,
      name: item.name || '',
      email: item.email || '',
      whatsapp: item.whatsapp || '',
      storeName: item.store_name !== undefined ? item.store_name : (item.storeName || ''),
      storeUrl: item.store_url !== undefined ? item.store_url : (item.storeUrl || ''),
      submittedAt: item.submitted_at !== undefined ? item.submitted_at : (item.submittedAt || new Date().toISOString()),
      monthlyRevenue: Number(item.monthly_revenue !== undefined ? item.monthly_revenue : (item.monthlyRevenue || 0)),
      monthlyTraffic: Number(item.monthly_traffic !== undefined ? item.monthly_traffic : (item.monthlyTraffic || 0)),
      averageTicket: Number(item.average_ticket !== undefined ? item.average_ticket : (item.averageTicket || 0)),
      currentConversionRate: Number(item.current_conversion_rate !== undefined ? item.current_conversion_rate : (item.currentConversionRate || 0)),
      monthlyPurchases: item.monthly_purchases !== undefined ? (item.monthly_purchases ? Number(item.monthly_purchases) : null) : (item.monthlyPurchases || null),
      isConversionEstimated: Boolean(item.is_conversion_estimated !== undefined ? item.is_conversion_estimated : (item.isConversionEstimated || false)),
      isTrafficEstimated: Boolean(item.is_traffic_estimated !== undefined ? item.is_traffic_estimated : (item.isTrafficEstimated || false)),
      rcsScore: Number(item.rcs_score !== undefined ? item.rcs_score : (item.rcsScore || 0)),
      classification: item.classification || '',
      efficiencyFactor: Number(item.efficiency_factor !== undefined ? item.efficiency_factor : (item.efficiencyFactor || 0)),
      potentialConversionRate: Number(item.potential_conversion_rate !== undefined ? item.potential_conversion_rate : (item.potentialConversionRate || 0)),
      potentialRevenue: Number(item.potential_revenue !== undefined ? item.potential_revenue : (item.potentialRevenue || 0)),
      monthlyLoss: Number(item.monthly_loss !== undefined ? item.monthly_loss : (item.monthlyLoss || 0)),
      yearlyLoss: Number(item.yearly_loss !== undefined ? item.yearly_loss : (item.yearlyLoss || 0)),
      answers: item.answers || {}
    }));

    // Ordenar manualmente por data decrescente
    return leads.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  } catch (error: any) {
    console.error('❌ Erro geral ao buscar leads no Supabase:', error);
    lastSupabaseError = {
      message: error?.message || 'Erro de rede ou conexão',
      details: error?.details || '',
      hint: error?.hint || '',
      code: error?.code || 'UNKNOWN'
    };
    return [];
  }
}


/**
 * Exclui um lead do Supabase.
 */
export async function deleteLeadFromSupabase(id: string): Promise<boolean> {
  if (!isSupabaseConfigured()) {
    return false;
  }

  try {
    const { error } = await (supabase.from('leads') as any)
      .delete()
      .eq('id', id);

    if (error) {
      console.error('❌ Erro ao deletar lead no Supabase:', error);
      return false;
    }
    return true;
  } catch (error) {
    console.error('❌ Erro ao excluir lead no Supabase:', error);
    return false;
  }
}

/**
 * Sincroniza uma lista de leads local com o Supabase.
 */
export async function syncLeadsToSupabase(localLeads: LeadData[]): Promise<boolean> {
  if (!isSupabaseConfigured() || localLeads.length === 0) {
    return false;
  }

  try {
    const promises = localLeads.map(lead => saveLeadToSupabase(lead));
    await Promise.all(promises);
    return true;
  } catch (error) {
    console.error('❌ Erro durante sincronização com Supabase:', error);
    return false;
  }
}

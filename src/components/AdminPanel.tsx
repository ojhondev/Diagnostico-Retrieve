import React, { useState } from 'react';
import { LeadData } from '../types';
import { Download, Trash2, Calendar, FileSpreadsheet, User, ShoppingCart, Percent, AlertCircle, RefreshCw, Database, CheckCircle2, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { isSupabaseConfigured, lastSupabaseError } from '../supabase';

const sqlCode = `-- ========================================================
-- 1. CRIAÇÃO DA TABELA E ESTRUTURA
-- ========================================================
create table if not exists leads (
  id text primary key,
  name text,
  email text,
  whatsapp text
);

alter table leads add column if not exists store_name text;
alter table leads add column if not exists store_url text;
alter table leads add column if not exists submitted_at timestamp with time zone default timezone('utc'::text, now());
alter table leads add column if not exists monthly_revenue numeric;
alter table leads add column if not exists monthly_traffic numeric;
alter table leads add column if not exists average_ticket numeric;
alter table leads add column if not exists current_conversion_rate numeric;
alter table leads add column if not exists monthly_purchases numeric;
alter table leads add column if not exists is_conversion_estimated boolean default false;
alter table leads add column if not exists is_traffic_estimated boolean default false;
alter table leads add column if not exists rcs_score numeric;
alter table leads add column if not exists classification text;
alter table leads add column if not exists efficiency_factor numeric;
alter table leads add column if not exists potential_conversion_rate numeric;
alter table leads add column if not exists potential_revenue numeric;
alter table leads add column if not exists monthly_loss numeric;
alter table leads add column if not exists yearly_loss numeric;
alter table leads add column if not exists answers jsonb default '{}'::jsonb;

-- ========================================================
-- 2. SOLUÇÃO DE PERMISSÕES E RLS (ROW LEVEL SECURITY)
-- Escolha uma das duas opções abaixo no seu Supabase:
-- ========================================================

-- OPÇÃO A (RECOMENDADA): Desativa o RLS para a tabela "leads"
-- Permite que o formulário público envie novos leads sem bloqueios.
alter table leads disable row level security;

-- OPÇÃO B (ALTERNATIVA): Mantém o RLS ativado e define políticas de permissão pública:
-- alter table leads enable row level security;
-- drop policy if exists "Allow public insert" on leads;
-- drop policy if exists "Allow public select" on leads;
-- drop policy if exists "Allow public update" on leads;
-- drop policy if exists "Allow public delete" on leads;
-- create policy "Allow public insert" on leads for insert to anon, authenticated, public with check (true);
-- create policy "Allow public select" on leads for select to anon, authenticated, public using (true);
-- create policy "Allow public update" on leads for update to anon, authenticated, public using (true);
-- create policy "Allow public delete" on leads for delete to anon, authenticated, public using (true);`;

interface AdminPanelProps {
  leads: LeadData[];
  onDeleteLead: (id: string) => void;
  onClearLeads: () => void;
  isSyncing?: boolean;
  onRefresh?: () => void;
}

export default function AdminPanel({ 
  leads, 
  onDeleteLead, 
  onClearLeads, 
  isSyncing = false, 
  onRefresh 
}: AdminPanelProps) {

  const supabaseActive = isSupabaseConfigured();
  const [showSetupGuide, setShowSetupGuide] = useState(false);
  const [copied, setCopied] = useState(false);

  const copySqlToClipboard = () => {
    navigator.clipboard.writeText(sqlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const exportCSV = () => {
    if (leads.length === 0) return;
    
    // Create CSV header
    const headers = [
      'ID', 'Nome', 'E-mail', 'WhatsApp', 'Nome do E-commerce', 'URL do E-commerce', 
      'Faturamento Mensal', 'Tráfego Estimado', 'Ticket Médio', 'Taxa Conversão',
      'Score RCS', 'Classificação', 'Perda Mensal', 'Perda Anual', 'Data Submissão'
    ];

    const rows = leads.map(lead => [
      lead.id,
      `"${lead.name.replace(/"/g, '""')}"`,
      lead.email,
      `"${lead.whatsapp}"`,
      `"${lead.storeName.replace(/"/g, '""')}"`,
      `"${lead.storeUrl}"`,
      lead.monthlyRevenue,
      lead.monthlyTraffic,
      lead.averageTicket,
      `${lead.currentConversionRate}%`,
      lead.rcsScore,
      `"${lead.classification}"`,
      lead.monthlyLoss,
      lead.yearlyLoss,
      lead.submittedAt
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(e => e.join(','))
    ].join('\n');

    const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `leads_diagnostico_rcs_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Admin header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-slate-800">
            Painel Administrativo de Leads
          </h2>
          <p className="text-slate-500 text-xs mt-1">
            Gestão dos leads gerados e qualificados pela landing page de Diagnóstico de Moda (RCS).
          </p>
        </div>

        <div className="flex gap-2 shrink-0 items-center">
          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={isSyncing}
              className={`p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-all cursor-pointer ${isSyncing ? 'animate-spin opacity-60' : ''}`}
              title="Sincronizar e atualizar dados"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={exportCSV}
            disabled={leads.length === 0}
            className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-lg border transition-all ${
              leads.length === 0
                ? 'bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#F43725] to-[#070720] text-white border-transparent hover:scale-[1.01] active:scale-95 cursor-pointer shadow-sm'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-white" />
            <span>BAIXAR DADOS DOS LEADS</span>
          </button>

          <button
            onClick={() => {
              if (window.confirm('Deseja realmente limpar todos os leads gerados?')) {
                onClearLeads();
              }
            }}
            disabled={leads.length === 0}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg border transition-all ${
              leads.length === 0
                ? 'bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed'
                : 'border-red-200 text-red-600 bg-red-50/50 hover:bg-red-50 hover:border-red-300 active:scale-95 cursor-pointer'
            }`}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Limpar Todos</span>
          </button>
        </div>
      </div>

      {/* Supabase Status Banner */}
      <div className="mb-6 flex flex-col gap-3">
        <div className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
          supabaseActive 
            ? lastSupabaseError 
              ? 'bg-rose-50/80 border-rose-100 text-rose-900'
              : 'bg-emerald-50/70 border-emerald-100 text-emerald-800' 
            : 'bg-amber-50/70 border-amber-100 text-amber-800'
        }`}>
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
              supabaseActive 
                ? lastSupabaseError ? 'bg-rose-100' : 'bg-emerald-100' 
                : 'bg-amber-100'
            }`}>
              <Database className={`w-5 h-5 ${
                supabaseActive 
                  ? lastSupabaseError ? 'text-rose-600' : 'text-emerald-600' 
                  : 'text-amber-600'
              }`} />
            </div>
            <div>
              <h4 className="font-bold text-sm">
                {supabaseActive 
                  ? lastSupabaseError 
                    ? 'Erro de Conexão com o Supabase' 
                    : 'Banco de Dados Supabase Ativo' 
                  : 'Supabase não configurado (Modo Local)'}
              </h4>
              <p className="text-xs opacity-90 mt-0.5 leading-relaxed">
                {supabaseActive 
                  ? lastSupabaseError 
                    ? `O Supabase retornou um erro: "${lastSupabaseError.message}". Certifique-se de que a tabela "leads" foi criada e que o RLS está configurado.` 
                    : 'Os dados dos leads estão sendo gravados e sincronizados em tempo real no Supabase.' 
                  : 'O aplicativo está salvando as informações localmente em seu navegador (LocalStorage). Configure as variáveis de ambiente VITE_SUPABASE_* para ativar a persistência na nuvem.'}
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-2 self-start md:self-center">
            {supabaseActive && !lastSupabaseError && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100/50 rounded-lg text-emerald-700 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Nuvem Ativa</span>
              </div>
            )}
            {supabaseActive && lastSupabaseError && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-100/50 rounded-lg text-rose-700 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span>Erro Ativo</span>
              </div>
            )}
            {supabaseActive && (
              <button
                onClick={() => setShowSetupGuide(!showSetupGuide)}
                className="flex items-center gap-1 px-2.5 py-1.5 bg-white/80 hover:bg-white text-slate-700 border border-slate-200 hover:border-slate-300 rounded-lg text-xs font-semibold transition-all cursor-pointer"
              >
                <span>{showSetupGuide ? 'Ocultar Script SQL' : 'Ver Script SQL'}</span>
                {showSetupGuide ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>
        </div>

        {/* Detailed SQL Setup Guide */}
        {supabaseActive && (showSetupGuide || lastSupabaseError) && (
          <div className="bg-slate-900 text-slate-100 p-5 rounded-xl border border-slate-800 shadow-md flex flex-col gap-4 animate-fadeIn">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h5 className="font-bold text-sm text-amber-400">Guia de Inicialização do Supabase</h5>
                <p className="text-xs text-slate-400 mt-1">
                  Se você está vendo erros (como tabela inexistente ou falha no RLS), execute este script SQL no <strong className="text-white">SQL Editor</strong> do seu painel do Supabase para criar a estrutura correta:
                </p>
              </div>
              <button
                onClick={copySqlToClipboard}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  copied 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer active:scale-95'
                }`}
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar SQL</span>
                  </>
                )}
              </button>
            </div>

            <pre className="text-[11px] font-mono p-3.5 rounded bg-slate-950 border border-slate-800 overflow-x-auto text-emerald-400 max-h-60 scrollbar-thin">
              {sqlCode}
            </pre>

            <div className="text-[11px] text-slate-400 leading-relaxed bg-slate-950/50 p-3 rounded border border-slate-800/50">
              <span className="font-bold text-slate-200">Passos para aplicar:</span>
              <ol className="list-decimal pl-4 mt-1 space-y-1">
                <li>Abra o painel do seu projeto no <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">Supabase</a>.</li>
                <li>No menu lateral esquerdo, clique em <strong className="text-slate-200">SQL Editor</strong> (ícone de terminal/código).</li>
                <li>Clique em <strong className="text-slate-200">New Query</strong>.</li>
                <li>Cole o script acima no campo de texto e clique em <strong className="text-emerald-500">Run</strong> (ou aperte Ctrl+Enter).</li>
                <li>Clique no botão de <strong className="text-slate-200">Sincronizar</strong> (ícone de recarregar) no painel acima para atualizar a lista.</li>
              </ol>
            </div>
          </div>
        )}
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">Total de Leads Capturados</span>
          <span className="block font-display font-black text-2xl text-slate-800 mt-0.5">{leads.length}</span>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">Leads Quentes (&gt; R$10k Perda/mês)</span>
          <span className="block font-display font-black text-2xl text-red-600 mt-0.5">
            {leads.filter(l => l.monthlyLoss >= 10000).length}
          </span>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">Média Score RCS</span>
          <span className="block font-display font-black text-2xl text-slate-800 mt-0.5">
            {leads.length > 0 
              ? Math.round(leads.reduce((acc, curr) => acc + curr.rcsScore, 0) / leads.length) 
              : 0} / 100
          </span>
        </div>
      </div>

      {/* Leads Table Card */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        {leads.length === 0 ? (
          <div className="text-center py-12 px-4">
            <AlertCircle className="w-10 h-10 text-slate-300 mx-auto mb-2.5" />
            <h4 className="font-display font-bold text-slate-700 text-sm">Nenhum lead gerado ainda</h4>
            <p className="text-slate-400 text-xs max-w-xs mx-auto mt-0.5 leading-relaxed">
              Os leads gerados por preenchimento do formulário e onboarding de perguntas aparecerão aqui para acompanhamento comercial.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[9px] font-bold font-mono uppercase tracking-wider">
                  <th className="py-3 px-5">Lojista / Data</th>
                  <th className="py-3 px-5">E-commerce / URL</th>
                  <th className="py-3 px-5 text-center">Score RCS</th>
                  <th className="py-3 px-5 text-right">Perda Estimada</th>
                  <th className="py-3 px-5 text-center">Status Lead</th>
                  <th className="py-3 px-5 text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 text-xs">
                {leads.map((lead) => {
                  const isHot = lead.monthlyLoss >= 10000;
                  
                  return (
                    <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Name / Date */}
                      <td className="py-3 px-5">
                        <div className="font-bold text-slate-900">{lead.name}</div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 font-mono">
                          <Calendar className="w-2.5 h-2.5" />
                          <span>{new Date(lead.submittedAt).toLocaleDateString('pt-BR')}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{lead.email}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{lead.whatsapp}</div>
                      </td>

                      {/* Store details */}
                      <td className="py-3 px-5">
                        <div className="font-semibold text-slate-800 flex items-center gap-1">
                          <ShoppingCart className="w-3 h-3 text-slate-400 shrink-0" />
                          <span>{lead.storeName}</span>
                        </div>
                        <a 
                          href={lead.storeUrl.startsWith('http') ? lead.storeUrl : `https://${lead.storeUrl}`}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[10px] text-primary font-mono hover:underline mt-0.5 block"
                          style={{ color: '#F43725' }}
                        >
                          {lead.storeUrl}
                        </a>
                      </td>

                      {/* Score RCS */}
                      <td className="py-3 px-5 text-center">
                        <span className="font-mono font-black text-sm text-slate-800">{lead.rcsScore}</span>
                        <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{lead.classification}</div>
                      </td>

                      {/* Estimative monthly loss */}
                      <td className="py-3 px-5 text-right font-mono">
                        <div className="font-bold text-slate-900">R$ {lead.monthlyLoss.toLocaleString('pt-BR')} <span className="text-[9px] text-slate-400 font-medium">/mês</span></div>
                        <div className="text-[9px] text-slate-400">R$ {lead.yearlyLoss.toLocaleString('pt-BR')} /ano</div>
                      </td>

                      {/* Lead Status */}
                      <td className="py-3 px-5 text-center">
                        {isHot ? (
                          <span className="inline-flex text-[8px] font-bold px-1.5 py-0.5 rounded bg-red-100 text-red-700 uppercase tracking-widest font-mono">
                            LEAD QUENTE
                          </span>
                        ) : (
                          <span className="inline-flex text-[8px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 uppercase tracking-widest font-mono">
                            LEAD QUALIFICADO
                          </span>
                        )}
                      </td>

                      {/* Delete Action */}
                      <td className="py-3 px-5 text-center">
                        <button
                          onClick={() => {
                            if (window.confirm(`Deseja realmente excluir o lead de ${lead.name}?`)) {
                              onDeleteLead(lead.id);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

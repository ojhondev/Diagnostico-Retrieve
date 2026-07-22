import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import LandingScreen from './components/LandingScreen';
import QuestionnaireScreen from './components/QuestionnaireScreen';
import DadosComerciaisScreen from './components/DadosComerciaisScreen';
import LoadingScreen from './components/LoadingScreen';
import ResultsScreen from './components/ResultsScreen';
import AdminPanel from './components/AdminPanel';

import { QUESTIONS, RichQuestion } from './questions';
import { calculateDiagnostic } from './calculator';
import { LeadData } from './types';
import { Sparkles, BarChart3, Database } from 'lucide-react';

import { 
  isSupabaseConfigured, 
  saveLeadToSupabase, 
  getLeadsFromSupabase, 
  deleteLeadFromSupabase, 
  syncLeadsToSupabase 
} from './supabase';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'questionnaire' | 'dados_comerciais' | 'loading' | 'results'>('landing');
  
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => {
    return window.location.pathname === '/admin' || window.location.hash === '#/admin';
  });

  useEffect(() => {
    const handleLocationChange = () => {
      setIsAdminRoute(window.location.pathname === '/admin' || window.location.hash === '#/admin');
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    
    const interval = setInterval(handleLocationChange, 300);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
      clearInterval(interval);
    };
  }, []);
  
  // Leads Database (RF09)
  const [leadsList, setLeadsList] = useState<LeadData[]>([]);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // User input states
  const [leadData, setLeadData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    storeName: '',
    storeUrl: '',
  });

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  
  const [commercialData, setCommercialData] = useState<{
    monthlyRevenue: number | null;
    monthlyTraffic: number | null;
    averageTicket: number | null;
    currentConversionRate: number | null;
    monthlyPurchases: number | null;
  }>({
    monthlyRevenue: null,
    monthlyTraffic: null,
    averageTicket: 180,
    currentConversionRate: null,
    monthlyPurchases: null
  });

  const [calculatedResults, setCalculatedResults] = useState<any>(null);

  // Sync / Load leads logic (Hybrid LocalStorage & Supabase)
  const loadLeads = async () => {
    // 1. Always load local state first for instantaneous initial load
    const stored = localStorage.getItem('rcs_diagnostico_leads');
    let localLeads: LeadData[] = [];
    if (stored) {
      try {
        localLeads = JSON.parse(stored);
        setLeadsList(localLeads);
      } catch (e) {
        console.error('Erro ao ler leads salvos:', e);
      }
    }

    // 2. If Supabase is active, sync and load from Supabase
    if (isSupabaseConfigured()) {
      setIsSyncing(true);
      try {
        const supabaseLeads = await getLeadsFromSupabase();
        
        if (supabaseLeads.length > 0) {
          // Find if there are any local leads not yet saved to Supabase
          const supabaseIds = new Set(supabaseLeads.map(l => l.id));
          const unsyncedLeads = localLeads.filter(l => !supabaseIds.has(l.id));

          if (unsyncedLeads.length > 0) {
            await syncLeadsToSupabase(unsyncedLeads);
            const updatedSupabaseLeads = await getLeadsFromSupabase();
            setLeadsList(updatedSupabaseLeads);
            localStorage.setItem('rcs_diagnostico_leads', JSON.stringify(updatedSupabaseLeads));
          } else {
            setLeadsList(supabaseLeads);
            localStorage.setItem('rcs_diagnostico_leads', JSON.stringify(supabaseLeads));
          }
        } else if (localLeads.length > 0) {
          // Supabase is empty but we have local leads, let's seed them to Supabase
          await syncLeadsToSupabase(localLeads);
          const updatedSupabaseLeads = await getLeadsFromSupabase();
          setLeadsList(updatedSupabaseLeads);
        }
      } catch (error) {
        console.error('Erro ao sincronizar com Supabase:', error);
      } finally {
        setIsSyncing(false);
      }
    }
  };

  // Load leads on mount
  useEffect(() => {
    loadLeads();
  }, []);

  // Sync leads list to LocalStorage
  const saveLeadsToStorage = (updatedLeads: LeadData[]) => {
    setLeadsList(updatedLeads);
    localStorage.setItem('rcs_diagnostico_leads', JSON.stringify(updatedLeads));
  };

  // 1. Landing Completes
  const handleStart = (data: {
    name: string;
    email: string;
    whatsapp: string;
    storeName: string;
    storeUrl: string;
  }) => {
    setLeadData(data);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setCurrentScreen('questionnaire');
  };

  // 2. Select Question Answer
  const handleSelectAnswer = (questionId: string, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  // 3. Wizard navigation
  const handleNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setCurrentScreen('dados_comerciais');
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      setCurrentScreen('landing');
    }
  };

  // 4. Commercial Data Completes -> Trigger calculations and transition
  const handleCalculate = (data: {
    monthlyRevenue: number | null;
    monthlyTraffic: number | null;
    averageTicket: number | null;
    currentConversionRate: number | null;
    monthlyPurchases: number | null;
  }) => {
    setCommercialData(data);
    setCurrentScreen('loading');
  };

  // 5. Loading simulation finishes -> Compute final results & append lead to database
  const handleLoadingComplete = () => {
    const diagnostic = calculateDiagnostic({
      scoreAnswers: answers,
      monthlyRevenueInput: commercialData.monthlyRevenue,
      monthlyTrafficInput: commercialData.monthlyTraffic,
      averageTicketInput: commercialData.averageTicket,
      currentConversionRateInput: commercialData.currentConversionRate,
      questions: QUESTIONS as RichQuestion[]
    });

    setCalculatedResults(diagnostic);

    // Create persistent lead entity (RF09)
    const newLead: LeadData = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: leadData.name,
      email: leadData.email,
      whatsapp: leadData.whatsapp,
      storeName: leadData.storeName,
      storeUrl: leadData.storeUrl,
      submittedAt: new Date().toISOString(),
      
      monthlyRevenue: diagnostic.monthlyRevenue,
      monthlyTraffic: diagnostic.monthlyTraffic,
      averageTicket: diagnostic.averageTicket,
      currentConversionRate: diagnostic.currentConversionRate,
      monthlyPurchases: commercialData.monthlyPurchases,
      isConversionEstimated: diagnostic.isConversionEstimated,
      isTrafficEstimated: diagnostic.isTrafficEstimated,
      
      rcsScore: diagnostic.rcsScore,
      classification: diagnostic.classification,
      efficiencyFactor: diagnostic.efficiencyFactor,
      
      potentialConversionRate: diagnostic.potentialConversionRate,
      potentialRevenue: diagnostic.potentialRevenue,
      monthlyLoss: diagnostic.monthlyLoss,
      yearlyLoss: diagnostic.yearlyLoss,
      
      answers: answers
    };

    const updated = [newLead, ...leadsList];
    saveLeadsToStorage(updated);

    // Save asynchronously to Supabase if configured
    if (isSupabaseConfigured()) {
      saveLeadToSupabase(newLead).then(success => {
        if (success) {
          console.log('Lead salvo com sucesso no Supabase!');
        }
      });
    }
    
    setCurrentScreen('results');
  };

  // 6. Reset diagnosis to start over
  const handleReset = () => {
    setAnswers({});
    setCommercialData({
      monthlyRevenue: null,
      monthlyTraffic: null,
      averageTicket: 180,
      currentConversionRate: null,
      monthlyPurchases: null
    });
    setCalculatedResults(null);
    setCurrentScreen('landing');
  };

  // Lead deletion helpers for Admin Panel
  const handleDeleteLead = async (id: string) => {
    const filtered = leadsList.filter(l => l.id !== id);
    saveLeadsToStorage(filtered);
    
    if (isSupabaseConfigured()) {
      await deleteLeadFromSupabase(id);
    }
  };

  const handleClearLeads = async () => {
    if (isSupabaseConfigured()) {
      setIsSyncing(true);
      try {
        for (const lead of leadsList) {
          await deleteLeadFromSupabase(lead.id);
        }
      } catch (error) {
        console.error('Erro ao limpar leads do Supabase:', error);
      } finally {
        setIsSyncing(false);
      }
    }
    saveLeadsToStorage([]);
  };

  const talkToSpecialistDirect = () => {
    const msg = `Olá! Vim do diagnóstico de e-commerce de moda e gostaria de conversar com um especialista em otimização de conversão.`;
    window.open(`https://wa.me/5511998568834?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50/70 flex flex-col selection:bg-red-100 selection:text-primary">
      
      {/* Shared Nav Header */}
      <Header />

      {/* Main Container Layout */}
      <main className="flex-grow py-4 md:py-8">
        {isAdminRoute ? (
          <AdminPanel 
            leads={leadsList}
            onDeleteLead={handleDeleteLead}
            onClearLeads={handleClearLeads}
            isSyncing={isSyncing}
            onRefresh={loadLeads}
          />
        ) : (
          <>
            {currentScreen === 'landing' && (
              <LandingScreen 
                onStart={handleStart}
                initialData={leadData}
              />
            )}

            {currentScreen === 'questionnaire' && (
              <QuestionnaireScreen 
                questions={QUESTIONS}
                currentIndex={currentQuestionIndex}
                answers={answers}
                onSelectAnswer={handleSelectAnswer}
                onNext={handleNext}
                onPrev={handlePrev}
              />
            )}

            {currentScreen === 'dados_comerciais' && (
              <DadosComerciaisScreen 
                onCalculate={handleCalculate}
                onPrev={() => setCurrentScreen('questionnaire')}
                initialData={commercialData}
              />
            )}

            {currentScreen === 'loading' && (
              <LoadingScreen 
                onComplete={handleLoadingComplete}
              />
            )}

            {currentScreen === 'results' && calculatedResults && (
              <ResultsScreen 
                leadData={leadData as LeadData}
                results={calculatedResults}
                onReset={handleReset}
              />
            )}
          </>
        )}
      </main>

      {/* Bottom Footer Credits - Humid and Professional (Anti-AI-Slop guideline) */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-slate-400 text-xs no-print">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 Assessoria Retrieve • Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <span className="text-slate-400 font-medium">Diagnóstico de Conversão de E-commerce</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

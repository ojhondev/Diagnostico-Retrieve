import React, { useState } from 'react';
import { DollarSign, Eye, CreditCard, ChevronLeft, ArrowRight, TrendingUp, ShoppingBag, Sparkles } from 'lucide-react';

interface DadosComerciaisScreenProps {
  onCalculate: (data: {
    monthlyRevenue: number | null;
    monthlyTraffic: number | null;
    averageTicket: number | null;
    currentConversionRate: number | null;
    monthlyPurchases: number | null;
  }) => void;
  onPrev: () => void;
  initialData: {
    monthlyRevenue: number | null;
    monthlyTraffic: number | null;
    averageTicket: number | null;
    currentConversionRate: number | null;
    monthlyPurchases: number | null;
  };
}

export default function DadosComerciaisScreen({
  onCalculate,
  onPrev,
  initialData
}: DadosComerciaisScreenProps) {
  const [revenue, setRevenue] = useState<string>(
    initialData.monthlyRevenue ? initialData.monthlyRevenue.toString() : ''
  );
  
  const [ticket, setTicket] = useState<string>(
    initialData.averageTicket ? initialData.averageTicket.toString() : '180'
  );

  const [traffic, setTraffic] = useState<string>(
    initialData.monthlyTraffic ? initialData.monthlyTraffic.toString() : ''
  );

  const [purchases, setPurchases] = useState<string>(
    initialData.monthlyPurchases ? initialData.monthlyPurchases.toString() : ''
  );

  const [estimateTraffic, setEstimateTraffic] = useState<boolean>(false);

  const [estimatePurchases, setEstimatePurchases] = useState<boolean>(false);

  const [error, setError] = useState<string>('');

  const handleRevenuePreset = (val: number) => {
    setRevenue(val.toString());
  };

  const handleTrafficPreset = (val: number) => {
    setTraffic(val.toString());
    setEstimateTraffic(false);
  };

  const handlePurchasesPreset = (val: number) => {
    setPurchases(val.toString());
    setEstimatePurchases(false);
  };

  const handleToggleEstimateTraffic = () => {
    setEstimateTraffic(prev => {
      const next = !prev;
      if (next) setTraffic('');
      return next;
    });
  };

  const handleToggleEstimatePurchases = () => {
    setEstimatePurchases(prev => {
      const next = !prev;
      if (next) setPurchases('');
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const parsedRevenue = revenue ? parseFloat(revenue) : null;
    const parsedTicket = ticket ? parseFloat(ticket) : 180;
    const parsedTraffic = estimateTraffic ? null : (traffic ? parseFloat(traffic) : null);
    const parsedPurchases = estimatePurchases ? null : (purchases ? parseFloat(purchases) : null);

    if (!parsedRevenue || parsedRevenue <= 0) {
      setError('Por favor, informe seu faturamento médio mensal.');
      return;
    }

    if (!estimateTraffic && (!parsedTraffic || parsedTraffic <= 0)) {
      setError('Por favor, informe o número de sessões ou selecione a opção de estimar.');
      return;
    }

    if (!estimatePurchases && (!parsedPurchases || parsedPurchases <= 0)) {
      setError('Por favor, informe a quantidade de compras ou selecione a opção de estimar.');
      return;
    }

    if (!estimateTraffic && !estimatePurchases && parsedPurchases && parsedTraffic && parsedPurchases > parsedTraffic) {
      setError('O número de compras não pode ser maior que o número de sessões.');
      return;
    }

    // Calculate exact conversion rate from input: (compras / sessoes) * 100
    const calculatedConversion = (!estimateTraffic && !estimatePurchases && parsedPurchases && parsedTraffic)
      ? (parsedPurchases / parsedTraffic) * 100
      : null;

    onCalculate({
      monthlyRevenue: parsedRevenue,
      monthlyTraffic: parsedTraffic,
      averageTicket: parsedTicket,
      currentConversionRate: calculatedConversion,
      monthlyPurchases: parsedPurchases
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 md:py-12">
      {/* Top Header info */}
      <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-400 mb-2">
        <span>Etapa Final do Diagnóstico</span>
        <span style={{ color: '#F43725' }}>95%</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-100 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-300 bg-gradient-to-r from-[#F43725] to-[#070720]"
          style={{ width: '95%' }}
        ></div>
      </div>

      {/* Pilar Title */}
      <div className="flex items-center gap-2 mb-3">
        <span className="w-4 h-[2px] bg-gradient-to-r from-[#F43725] to-[#070720]"></span>
        <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest uppercase" style={{ color: '#F43725' }}>
          DESEMPENHO DA SUA LOJA
        </span>
      </div>

      <h2 className="font-display font-bold text-xl md:text-3xl text-slate-800 leading-tight mb-2">
        Sobre o faturamento e desempenho da sua loja
      </h2>
      <p className="text-slate-500 text-sm mb-8">
        Insira seus dados comerciais abaixo para calcularmos a projeção de faturamento perdido.
      </p>

      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg mb-5 font-semibold">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* 1. Monthly Revenue Input */}
        <div className="bg-white p-4.5 rounded-lg border border-slate-200 shadow-sm">
          <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5 uppercase tracking-wider">
            <DollarSign className="w-3.5 h-3.5" style={{ color: '#F43725' }} />
            <span>Qual o faturamento médio mensal aproximado da loja?</span>
          </label>
          <p className="text-[11px] text-slate-500 mb-3">
            Isso ajuda a calibrar o tamanho da sua perda financeira direta.
          </p>
          
          <div className="relative mb-3.5">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">
              R$
            </span>
            <input
              type="number"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              placeholder="Ex: 50000"
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-800 text-xs font-semibold focus:outline-none focus:ring-1 focus:bg-white transition-all focus:ring-red-100"
              style={{ '--tw-ring-color': '#F43725' } as React.CSSProperties}
              required
            />
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap gap-1.5">
            {[10000, 30000, 75000, 150000, 300000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleRevenuePreset(preset)}
                className={`text-[10px] px-2.5 py-1 rounded-md border font-bold transition-all cursor-pointer ${
                  revenue === preset.toString()
                    ? 'border-primary text-primary font-extrabold'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300 bg-slate-50'
                }`}
                style={revenue === preset.toString() ? { borderColor: '#F43725', color: '#F43725', backgroundColor: '#FFF1F0' } : undefined}
              >
                até R$ {preset.toLocaleString('pt-BR')}
              </button>
            ))}
          </div>
        </div>

        {/* 2. SESSÕES DOS ÚLTIMOS 30 DIAS */}
        <div className="bg-white p-4.5 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-1">
            <label className="block text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wider">
              <Eye className="w-3.5 h-3.5" style={{ color: '#F43725' }} />
              <span>Número de sessões dos últimos 30 dias</span>
            </label>
            {estimateTraffic && (
              <span className="text-[10px] bg-red-50 text-[#F43725] font-bold px-2 py-0.5 rounded flex items-center gap-1 animate-pulse border border-red-100">
                <Sparkles className="w-3 h-3" />
                Estimar Tráfego
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-500 mb-2.5">
            Total de visitas ou sessões que seu site de moda registrou no último mês.
          </p>
          <div className="relative mb-3">
            <input
              type="number"
              value={estimateTraffic ? '' : traffic}
              onChange={(e) => setTraffic(e.target.value)}
              placeholder={estimateTraffic ? "Será calculado automaticamente ⚡" : "Ex: 25000"}
              disabled={estimateTraffic}
              className={`w-full px-3 py-2 rounded-lg border text-xs font-semibold focus:outline-none focus:ring-1 transition-all ${
                estimateTraffic 
                  ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed italic font-medium' 
                  : 'border-slate-200 bg-white text-slate-800 focus:bg-white focus:ring-red-100'
              }`}
              style={!estimateTraffic ? { '--tw-ring-color': '#F43725' } as React.CSSProperties : undefined}
              required={!estimateTraffic}
            />
          </div>

          {/* Presets + Estimar option */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[5000, 15000, 50000, 150000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleTrafficPreset(preset)}
                className={`text-[10px] px-2.5 py-1 rounded-md border font-bold transition-all cursor-pointer ${
                  !estimateTraffic && traffic === preset.toString()
                    ? 'border-primary text-primary font-extrabold'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300 bg-slate-50'
                }`}
                style={!estimateTraffic && traffic === preset.toString() ? { borderColor: '#F43725', color: '#F43725', backgroundColor: '#FFF1F0' } : undefined}
              >
                {preset.toLocaleString('pt-BR')} sessões
              </button>
            ))}

            <button
              type="button"
              onClick={handleToggleEstimateTraffic}
              className={`text-[10px] px-3 py-1 rounded-md border font-bold transition-all cursor-pointer flex items-center gap-1 ${
                estimateTraffic
                  ? 'text-white border-[#F43725] font-extrabold bg-gradient-to-r from-[#F43725] to-[#D32F2F]'
                  : 'border-slate-200 text-[#F43725] hover:border-red-200 bg-[#FFF1F0]'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Não sei / Estimar</span>
            </button>
          </div>
        </div>

        {/* 3. COMPRAS DOS ÚLTIMOS 30 DIAS */}
        <div className="bg-white p-4.5 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-1">
            <label className="block text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wider">
              <ShoppingBag className="w-3.5 h-3.5" style={{ color: '#F43725' }} />
              <span>Quantas compras no seu site nos últimos 30 dias</span>
            </label>
            {estimatePurchases && (
              <span className="text-[10px] bg-red-50 text-[#F43725] font-bold px-2 py-0.5 rounded flex items-center gap-1 animate-pulse border border-red-100">
                <Sparkles className="w-3 h-3" />
                Estimar Conversão
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-500 mb-2.5">
            Quantidade de transações/pedidos fechados e faturados no site no último mês.
          </p>
          <div className="relative mb-3">
            <input
              type="number"
              value={estimatePurchases ? '' : purchases}
              onChange={(e) => setPurchases(e.target.value)}
              placeholder={estimatePurchases ? "Será calculado automaticamente (média de 1.2%) ⚡" : "Ex: 300"}
              disabled={estimatePurchases}
              className={`w-full px-3 py-2 rounded-lg border text-xs font-semibold focus:outline-none focus:ring-1 transition-all ${
                estimatePurchases 
                  ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed italic font-medium' 
                  : 'border-slate-200 bg-white text-slate-800 focus:bg-white focus:ring-red-100'
              }`}
              style={!estimatePurchases ? { '--tw-ring-color': '#F43725' } as React.CSSProperties : undefined}
              required={!estimatePurchases}
            />
          </div>

          {/* Presets + Estimar option */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[50, 150, 600, 1800].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handlePurchasesPreset(preset)}
                className={`text-[10px] px-2.5 py-1 rounded-md border font-bold transition-all cursor-pointer ${
                  !estimatePurchases && purchases === preset.toString()
                    ? 'border-primary text-primary font-extrabold'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300 bg-slate-50'
                }`}
                style={!estimatePurchases && purchases === preset.toString() ? { borderColor: '#F43725', color: '#F43725', backgroundColor: '#FFF1F0' } : undefined}
              >
                {preset.toLocaleString('pt-BR')} vendas
              </button>
            ))}

            <button
              type="button"
              onClick={handleToggleEstimatePurchases}
              className={`text-[10px] px-3 py-1 rounded-md border font-bold transition-all cursor-pointer flex items-center gap-1 ${
                estimatePurchases
                  ? 'text-white border-[#F43725] font-extrabold bg-gradient-to-r from-[#F43725] to-[#D32F2F]'
                  : 'border-slate-200 text-[#F43725] hover:border-red-200 bg-[#FFF1F0]'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Não sei / Estimar</span>
            </button>
          </div>
        </div>

        {/* 4. Average Ticket Input */}
        <div className="bg-white p-4.5 rounded-lg border border-slate-200 shadow-sm">
          <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5 uppercase tracking-wider">
            <CreditCard className="w-3.5 h-3.5" style={{ color: '#F43725' }} />
            <span>Qual o Ticket Médio de venda?</span>
          </label>
          <p className="text-[11px] text-slate-500 mb-2.5">
            O valor médio gasto em cada pedido na sua loja. (Prefilled com a média nacional de moda de R$ 180).
          </p>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">
              R$
            </span>
            <input
              type="number"
              value={ticket}
              onChange={(e) => setTicket(e.target.value)}
              placeholder="Ex: 180"
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-800 text-xs font-semibold focus:outline-none focus:ring-1 focus:bg-white transition-all focus:ring-red-100"
              style={{ '--tw-ring-color': '#F43725' } as React.CSSProperties}
              required
            />
          </div>
        </div>

        {/* Info Box */}
        <div className="flex items-start gap-2.5 p-3.5 bg-[#FFF1F0] rounded-lg border border-red-100">
          <TrendingUp className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#F43725' }} />
          <div className="text-[11px] text-slate-600 leading-relaxed">
            <strong className="text-slate-800 font-bold block mb-0.5">Estoque pronto e Tráfego rodando:</strong>
            Com esses dados, o algoritmo RCS cruzará a eficiência das suas respostas para prever em quanto sua taxa de conversão subiria se os gaps fossem fechados, e calculará o seu potencial faturamento real.
          </div>
        </div>

        {/* Footer Navigation Buttons - Increased button sizes as requested */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <button
            type="button"
            onClick={onPrev}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-6 py-4 rounded-xl text-xs font-semibold border text-slate-500 bg-white border-slate-200 hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            <span>Voltar</span>
          </button>

          <button
            type="submit"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-10 py-4.5 rounded-xl text-base font-bold text-white shadow-md cursor-pointer bg-gradient-to-r from-[#F43725] to-[#070720] hover:scale-[1.02] transform active:scale-95 transition-all uppercase tracking-wider"
          >
            <span>Gerar meu Diagnóstico</span>
            <ArrowRight className="w-4.5 h-4.5 stroke-[2.5]" />
          </button>
        </div>

      </form>
    </div>
  );
}

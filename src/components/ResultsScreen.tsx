import React, { useState } from 'react';
import { LeadData, PilarScore, ActionItem } from '../types';
import { 
  AlertTriangle, CheckCircle2, TrendingUp, Download, Phone, RefreshCw, 
  Sparkles, Award, Zap, ArrowRight, Check, Share2, HelpCircle, FileText
} from 'lucide-react';

interface ResultsScreenProps {
  leadData: LeadData;
  results: {
    rcsScore: number;
    classification: string;
    classificationDesc: string;
    classificationColor: string;
    efficiencyFactor: number;
    monthlyRevenue: number;
    monthlyTraffic: number;
    averageTicket: number;
    currentConversionRate: number;
    isConversionEstimated: boolean;
    isTrafficEstimated: boolean;
    potentialConversionRate: number;
    potentialRevenue: number;
    monthlyLoss: number;
    yearlyLoss: number;
    pilarScores: PilarScore[];
    actionItems: any[];
  };
  onReset: () => void;
}

export default function ResultsScreen({ leadData, results, onReset }: ResultsScreenProps) {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const {
    rcsScore,
    classification,
    classificationDesc,
    classificationColor,
    monthlyRevenue,
    monthlyTraffic,
    averageTicket,
    currentConversionRate,
    potentialConversionRate,
    monthlyLoss,
    yearlyLoss,
    pilarScores,
    actionItems
  } = results;

  // Dynamically calculate Paid Media forecasts (Google / Meta Ads) specific to their average ticket
  // Fashion acquisition CPA is typically 20% to 25% of the average ticket
  const cpa = Math.round(averageTicket * 0.22);
  
  // Scenario 1: budget R$ 1.500
  const budget1 = 1500;
  const orders1 = Math.round(budget1 / Math.max(10, cpa));
  const sales1 = orders1 * averageTicket;
  const roas1 = (sales1 / budget1).toFixed(1);

  // Scenario 2: budget R$ 4.500
  const budget2 = 4500;
  const orders2 = Math.round(budget2 / Math.max(10, cpa));
  const sales2 = orders2 * averageTicket;
  const roas2 = (sales2 / budget2).toFixed(1);

  // Format Whatsapp message
  const whatsappMsg = `Olá! Acabei de fazer o Diagnóstico de E-commerce de Moda da ${leadData.storeName} e recebi a pontuação RCS de ${rcsScore}/100. Gostaria de entender com um especialista como posso recuperar os R$ ${monthlyLoss.toLocaleString('pt-BR')} perdidos por mês por gaps de conversão!`;
  const whatsappUrl = `https://wa.me/5516996519025?text=${encodeURIComponent(whatsappMsg)}`;

  // Find the absolute worst pilar safely
  const sortedPilars = [...(pilarScores || [])].sort((a, b) => a.percentage - b.percentage);
  const worstPilar = sortedPilars[0] || { id: 'geral', name: 'Estrutura de Conversão', percentage: 0 };

  const handleDownloadPDF = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      window.print(); // Native browser printing is super nice for direct layout export
    }, 1200);
  };

  const handleEmailReport = () => {
    setShowEmailModal(true);
    setTimeout(() => {
      setShowEmailModal(false);
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 printable-area">
      
      {/* 1. Header Loss Banner (Matches Image 3) */}
      <div 
        className="rounded-xl border p-5 md:p-6 text-center shadow-sm relative overflow-hidden mb-10 flex flex-col items-center"
        style={{ borderColor: '#F43725', backgroundColor: '#FFF1F0' }}
      >
        <div className="text-xs md:text-xs text-slate-500 font-bold mb-1.5 uppercase tracking-wide">
          Seu e-commerce de moda está deixando de faturar aproximadamente
        </div>
        
        {/* Loss Value */}
        <div 
          className="font-display font-black text-3xl md:text-5xl tracking-tight mb-1 select-all"
          style={{ color: '#F43725' }}
        >
          R$ {monthlyLoss.toLocaleString('pt-BR')}
        </div>
        
        <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-4">
          por mês
        </div>

        {/* Year Loss Badge */}
        <div 
          className="text-white text-xs font-bold px-3 py-1.5 rounded-lg mb-5 shadow-xs animate-bounce bg-gradient-to-r from-[#F43725] to-[#070720]"
        >
          + R$ {yearlyLoss.toLocaleString('pt-BR')} por ano
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 w-full max-w-xs mb-3.5 shrink-0 no-print justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-1.5 text-white bg-gradient-to-r from-[#F43725] to-[#070720] hover:scale-[1.01] font-bold py-2.5 px-4 rounded-lg shadow-xs transition-all cursor-pointer text-xs uppercase tracking-wider text-center"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Falar com a Retrieve</span>
          </a>
        </div>

        <div className="text-[10px] text-slate-400 font-mono">
          Diagnóstico de <strong className="text-slate-600 font-semibold">{leadData.storeName}</strong> • {leadData.storeUrl}
        </div>
      </div>

      {/* 2. Saúde da sua loja (Circular progress) */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-md text-white flex items-center justify-center text-xs font-bold font-mono shadow-sm bg-gradient-to-br from-[#F43725] to-[#070720]">
            1
          </div>
          <h3 className="font-display font-bold text-base md:text-lg text-slate-800 uppercase tracking-tight">
            Saúde da sua loja de moda
          </h3>
        </div>

        <div className="bg-white rounded-xl p-5 md:p-6 border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Circular SVG Gauge */}
          <div className="md:col-span-4 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-200 pb-5 md:pb-0 md:pr-5">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="54"
                  className="stroke-slate-100"
                  strokeWidth="10"
                  fill="transparent"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="54"
                  className="transition-all duration-1000 ease-out"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 54}`}
                  strokeDashoffset={`${2 * Math.PI * 54 * (1 - rcsScore / 100)}`}
                  strokeLinecap="round"
                  stroke={classificationColor}
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="font-display font-black text-2xl md:text-3xl text-slate-800 leading-none">
                  {rcsScore}
                </span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                  de 100
                </span>
              </div>
            </div>
          </div>

          {/* Text and Badges */}
          <div className="md:col-span-8 md:pl-2">
            <div className="flex flex-wrap items-center gap-2 mb-2.5 justify-center md:justify-start">
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">
                NÍVEL ATENÇÃO
              </span>
              <div 
                className="text-[10px] font-bold px-2.5 py-0.5 rounded text-white"
                style={{ backgroundColor: classificationColor }}
              >
                {classification}
              </div>
            </div>

            <h4 className="font-display font-bold text-base md:text-lg text-slate-800 text-center md:text-left mb-1.5">
              {rcsScore >= 80 
                ? 'Boa base, continue otimizando seu e-commerce' 
                : 'Sua loja possui gargalos relevantes que barram suas vendas'}
            </h4>
            
            <p className="text-slate-500 text-xs leading-relaxed text-center md:text-left">
              {classificationDesc} Com uma pontuação RCS de <strong className="font-semibold text-slate-700">{rcsScore} pontos</strong>, estimamos que a sua taxa de conversão potencial seria de <strong className="font-semibold text-slate-700">{potentialConversionRate}%</strong>, comparada à atual de {currentConversionRate}%. Confira os pontos críticos no seu plano de ação abaixo.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Raio-x por área (Individual Pilar Scores) */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-md text-white flex items-center justify-center text-xs font-bold font-mono shadow-sm bg-gradient-to-br from-[#F43725] to-[#070720]">
            2
          </div>
          <h3 className="font-display font-bold text-base md:text-lg text-slate-800 uppercase tracking-tight">
            Raio-x por Pilar de Conversão (RCS)
          </h3>
        </div>

        <div className="space-y-2.5">
          {pilarScores.map((pilar) => {
            // Description helper
            const pilarDescs: Record<number, string> = {
              1: 'Como a marca e a primeira dobra explicam seus diferenciais e ofertas.',
              2: 'Qualidade das fotos, descrições, provas sociais e simulador de frete.',
              3: 'Fluidez do menu, filtros rápidos, sacola lateral e checkout transparente.',
              4: 'Segurança institucional, CNPJ no rodapé, selos e presença social.',
              5: 'Iniciativas para aumentar valor do carrinho e recuperar abandono.'
            };

            return (
              <div 
                key={pilar.pilarId}
                className="bg-white rounded-lg border border-slate-200 p-3.5 md:p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3.5"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-display font-bold text-xs md:text-sm text-slate-800">
                      {pilar.name}
                    </h4>
                    <span className="font-mono text-xs font-bold" style={{ color: '#F43725' }}>
                      {pilar.percentage}%
                    </span>
                  </div>
                  
                  <p className="text-slate-400 text-[10px] md:text-[11px] mb-2 leading-relaxed">
                    {pilarDescs[pilar.pilarId]}
                  </p>

                  {/* Progress Line */}
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 bg-gradient-to-r from-[#F43725] to-[#070720]"
                      style={{ width: `${pilar.percentage}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex md:flex-col items-end shrink-0 text-right justify-between md:justify-center border-t md:border-t-0 md:border-l border-slate-200 pt-2.5 md:pt-0 md:pl-4.5">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Pontuação RCS</span>
                  <span className="font-mono font-bold text-base md:text-lg text-slate-800 mt-0.5">
                    {pilar.actualScore} <span className="text-slate-300 font-light text-xs">/ {pilar.maxScore}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Seu plano de ação (Top 3) */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-md text-white flex items-center justify-center text-xs font-bold font-mono shadow-sm bg-gradient-to-br from-[#F43725] to-[#070720]">
            3
          </div>
          <h3 className="font-display font-bold text-base md:text-lg text-slate-800 uppercase tracking-tight">
            Seu plano de ação personalizado (Top 3 Prioridades)
          </h3>
        </div>

        <div className="space-y-3.5">
          {actionItems.map((item, index) => {
            return (
              <div 
                key={item.id}
                className="bg-white rounded-lg border border-slate-200 p-4 md:p-5 shadow-sm relative overflow-hidden"
              >
                {/* Number bullet top right */}
                <div 
                  className="absolute top-0 right-0 h-8 w-8 flex items-center justify-center font-display font-black text-white rounded-bl-lg text-xs bg-gradient-to-br from-[#F43725] to-[#070720]"
                >
                  #{index + 1}
                </div>

                {/* Card Title & Recovery Potential */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-1.5 mb-3.5 pr-6">
                  <div>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400">
                      FALHA DETECTADA: {item.pilarName.toUpperCase()}
                    </span>
                    <h4 className="font-display font-bold text-sm md:text-base text-slate-800 leading-tight mt-0.5">
                      {item.title}
                    </h4>
                  </div>
                  
                  <div className="shrink-0 flex items-center gap-1 md:flex-col md:items-end">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider leading-none">Recuperação estimada</span>
                    <span className="font-mono text-xs md:text-sm font-bold" style={{ color: '#F43725' }}>
                      R$ {item.estimatedRecovery.toLocaleString('pt-BR')} /mês
                    </span>
                  </div>
                </div>

                {/* Problem Callout */}
                <div className="p-2.5 bg-slate-50 border-l-2 border-slate-400 text-slate-600 text-xs rounded-r-lg mb-3.5 leading-relaxed">
                  <strong className="text-slate-800 font-bold block mb-0.5">Diagnóstico Técnico:</strong>
                  {item.problem}
                </div>

                {/* What to do (Solution) */}
                <div>
                  <span 
                    className="inline-flex text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-1.5"
                    style={{ backgroundColor: '#FFF1F0', color: '#F43725' }}
                  >
                    O que fazer
                  </span>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

       {/* 5. Worst Pilar Focus Callout */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-md text-white flex items-center justify-center text-xs font-bold font-mono shadow-sm bg-gradient-to-br from-[#F43725] to-[#070720]">
            4
          </div>
          <h3 className="font-display font-bold text-base md:text-lg text-slate-800 uppercase tracking-tight">
            Onde você precisa focar primeiro
          </h3>
        </div>

        <div className="bg-slate-900 text-white rounded-xl p-5 md:p-6 relative overflow-hidden">
          <div className="absolute top-1/2 right-10 -translate-y-1/2 opacity-5 pointer-events-none">
            <AlertTriangle className="w-48 h-48" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2">
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
              FOCO PRIORITÁRIO: {worstPilar.name.toUpperCase()}
            </div>
            
            <h4 className="font-display font-extrabold text-base md:text-xl mb-2.5">
              Sua base de clientes não está convertendo por falhas em: {worstPilar.name}
            </h4>
            
            <p className="text-slate-300 text-xs leading-relaxed mb-5">
              Sua maior fraqueza no diagnóstico está em <strong className="text-white font-semibold">{worstPilar.name}</strong>, onde você alcançou apenas <strong className="text-white font-bold">{worstPilar.percentage}% de conformidade</strong>. Isso significa que mesmo se você duplicar o orçamento em anúncios de Facebook ou Instagram, as pessoas entrarão e fugirão por esses gargalos antes de finalizar a compra. Consertar este pilar é o seu menor custo de aquisição.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 text-white font-bold bg-gradient-to-r from-[#F43725] to-[#070720] hover:scale-[1.01] px-5 py-3 rounded-lg shadow-sm transition-all cursor-pointer text-xs sm:text-sm uppercase tracking-wider text-center"
            >
              <span>Quero corrigir este pilar</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>
          </div>
        </div>
      </div>

      {/* 6. Paid Traffic Forecast (Google / Meta Ads) */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-md text-white flex items-center justify-center text-xs font-bold font-mono shadow-sm bg-gradient-to-br from-[#F43725] to-[#070720]">
            5
          </div>
          <h3 className="font-display font-bold text-base md:text-lg text-slate-800 uppercase tracking-tight">
            Oportunidade extra: gerar demanda com tráfego pago
          </h3>
        </div>

        <div className="bg-white rounded-xl p-5 md:p-6 border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs leading-relaxed mb-5">
            Mesmo com a casa em ordem, há um limite de vendas que apenas as indicações ou tráfego orgânico entregam. Para escalar com segurança, você precisa de canais de captação previsíveis. Veja a simulação das nossas campanhas de tráfego (Facebook Ads / Instagram Ads / Google Ads) calibradas para a sua loja:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-5">
            {/* Box 1 */}
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 relative">
              <span className="absolute top-3 right-3 text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 font-mono uppercase tracking-wider">
                Início
              </span>
              <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase">COMEÇANDO COM</span>
              <span className="font-display font-extrabold text-sm md:text-base text-slate-700 block mt-0.5">
                R$ 1.500 <span className="text-slate-400 font-light text-xs">/mês</span>
              </span>
              <div className="h-px bg-slate-200 my-2.5"></div>
              <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase">PREVISÃO DE FATURAMENTO EM ANÚNCIOS</span>
              <span className="font-display font-black text-lg md:text-xl mt-0.5 block" style={{ color: '#F43725' }}>
                R$ {sales1.toLocaleString('pt-BR')}
              </span>
              <span className="text-[10px] text-slate-400 font-semibold block mt-1">
                ~ {orders1} pedidos vendidos por mês
              </span>
            </div>

            {/* Box 2 */}
            <div className="p-4 rounded-lg bg-[#FFF1F0] border border-red-100 relative">
              <span className="absolute top-3 right-3 text-[9px] font-bold px-1.5 py-0.5 rounded text-white font-mono uppercase tracking-wider" style={{ backgroundColor: '#F43725' }}>
                Escala
              </span>
              <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase">EM RITMO DE OPERAÇÃO</span>
              <span className="font-display font-extrabold text-sm md:text-base text-slate-700 block mt-0.5">
                R$ 4.500 <span className="text-slate-400 font-light text-xs">/mês</span>
              </span>
              <div className="h-px bg-red-200/40 my-2.5"></div>
              <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase">PREVISÃO DE FATURAMENTO EM ANÚNCIOS</span>
              <span className="font-display font-black text-lg md:text-xl mt-0.5 block animate-pulse" style={{ color: '#F43725' }}>
                R$ {sales2.toLocaleString('pt-BR')}
              </span>
              <span className="text-[10px] text-slate-400 font-semibold block mt-1">
                ~ {orders2} pedidos vendidos por mês
              </span>
            </div>
          </div>

          {/* Quick Stats bar */}
          <div className="grid grid-cols-3 gap-2.5 text-center border-t border-slate-200 pt-5">
            <div>
              <span className="font-display font-bold text-base md:text-xl block" style={{ color: '#F43725' }}>
                {roas1}x
              </span>
              <span className="text-[8px] md:text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold mt-0.5 block">
                Retorno Estimado (ROAS)
              </span>
            </div>
            
            <div>
              <span className="font-display font-bold text-base md:text-xl text-slate-700 block">
                R$ {averageTicket}
              </span>
              <span className="text-[8px] md:text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold mt-0.5 block">
                Ticket Médio da loja
              </span>
            </div>

            <div>
              <span className="font-display font-bold text-base md:text-xl text-slate-700 block">
                R$ {cpa}
              </span>
              <span className="text-[8px] md:text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold mt-0.5 block">
                Custo Médio / Pedido (CPA)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 7. Where the consultancy enters (Metodologia) */}
      <div className="bg-white rounded-xl p-5 md:p-6 border border-slate-200 shadow-sm mb-10">
        <div className="flex items-center gap-2 mb-3.5 border-b border-slate-100 pb-3">
          <Sparkles className="w-4 h-4" style={{ color: '#F43725' }} />
          <h4 className="font-display font-bold text-xs md:text-sm text-slate-800 uppercase tracking-wider">
            A Fórmula RETRIEVE RCS ataca seu gargalo atual em duas frentes:
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5.5">
          <div className="space-y-2.5">
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400 block border-b border-slate-200 pb-1">
              — COMERCIAL & CRO
            </span>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" style={{ color: '#F43725' }} />
                <span><strong>Otimização de páginas de produtos:</strong> Melhoria de fotos, tabelas de medidas e CTAs para o celular.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" style={{ color: '#F43725' }} />
                <span><strong>Script de vendas no WhatsApp:</strong> Treinamento comercial para fechar compras de boletos/PIX esquecidos.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" style={{ color: '#F43725' }} />
                <span><strong>Fechamento de sacolas vazadas:</strong> Automatização para recuperar carrinhos com base em estoque.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400 block border-b border-slate-200 pb-1">
              — TRÁFEGO PAGO & DEMANDA
            </span>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" style={{ color: '#F43725' }} />
                <span><strong>Funil de Atração focado em Moda:</strong> Campanhas inteligentes de Meta Ads e Google Shopping por coleções.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" style={{ color: '#F43725' }} />
                <span><strong>Remarketing Perfeito:</strong> Anúncios dinâmicos exibindo exatamente o look visualizado no site.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" style={{ color: '#F43725' }} />
                <span><strong>Estratégia de Lançamento de Coleção:</strong> Pico de tráfego usando gatilhos éticos de escassez.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 8. Bottom CTA Block (Matches Image 3 Footer) */}
      <div className="bg-slate-900 text-white rounded-xl p-5 md:p-6 text-center shadow-sm relative overflow-hidden flex flex-col items-center">
        <h4 className="font-display font-bold text-lg md:text-xl tracking-tight mb-1.5 max-w-lg leading-tight">
          {leadData.name}, deseja otimizar seu e-commerce de moda?
        </h4>
        
        <p className="text-slate-400 text-xs max-w-md mb-5 leading-relaxed">
          Fale com um consultor especialista agora mesmo para receber uma auditoria gratuita e desenhar o plano de recuperação do seu faturamento!
        </p>

        {/* Action Button: Falar com Consultor linking to WhatsApp */}
        <div className="flex flex-col sm:flex-row gap-2.5 w-full max-w-sm mb-5 no-print shrink-0 justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 text-white font-bold py-2.5 px-4 rounded-lg shadow-xs hover:scale-[1.01] bg-gradient-to-r from-[#F43725] to-[#070720] transition-all cursor-pointer text-xs uppercase tracking-wider text-center"
          >
            <Phone className="w-4 h-4" />
            <span>Falar com Consultor</span>
          </a>
        </div>

        <button
          onClick={onReset}
          className="text-xs text-slate-500 hover:text-slate-400 transition-all font-mono tracking-wider mt-3 flex items-center gap-1.5 cursor-pointer no-print"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Refazer diagnóstico</span>
        </button>
      </div>

      {/* Email delivery simulated popup (toast) */}
      {showEmailModal && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-slide-in">
          <CheckCircle2 className="w-5 h-5 text-green-400" />
          <div className="text-xs">
            <span className="font-semibold block">Relatório enviado!</span>
            Uma cópia em PDF foi enviada para {leadData.email}.
          </div>
        </div>
      )}

      {/* Disclaimer bottom note */}
      <p className="text-[10px] text-slate-400 text-center mt-10 leading-relaxed max-w-md mx-auto">
        Este diagnóstico é uma estimativa baseada nos seus dados informados e benchmarks de e-commerce de moda brasileiros. Os resultados variam conforme seu estoque, usabilidade e investimento de tráfego real.
      </p>

    </div>
  );
}

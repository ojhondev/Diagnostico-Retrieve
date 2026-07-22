import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(5);

  const steps = [
    'Validando dados cadastrais do lead...',
    'Iniciando algoritmo Retrieve CRO Score (RCS)...',
    'Avaliando Pilar 1: Clareza da Oferta e Posicionamento...',
    'Analisando Pilar 2: Fotos, Descrições e Página de Produto...',
    'Avaliando Pilar 3: Experiência de Compra, Checkout e Mobile...',
    'Avaliando Pilar 4: Transparência e Níveis de Confiança...',
    'Avaliando Pilar 5: Estratégias de Aumento de Ticket e Recuperação...',
    'Estruturando o plano de ação com os Top 3 pontos críticos...',
    'Calculando Projeção Financeira de Perda de Faturamento...',
    'Finalizando e enviando cópia por e-mail...'
  ];

  useEffect(() => {
    // Progress incrementer
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 35);

    // Step cycler
    const stepInterval = setInterval(() => {
      setStepIndex(prev => {
        if (prev >= steps.length - 1) {
          return steps.length - 1;
        }
        return prev + 1;
      });
    }, 350);

    // Total timeout to finish
    const timeout = setTimeout(() => {
      onComplete();
    }, 3800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="max-w-md mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[50vh]">
      {/* Loading wheel */}
      <div className="relative mb-8 flex items-center justify-center">
        <Loader2 className="w-16 h-16 animate-spin stroke-[2]" style={{ color: '#F43725' }} />
        <span className="absolute text-xs font-mono font-bold text-slate-500">{progress}%</span>
      </div>

      <h3 className="font-display font-bold text-xl text-slate-800 text-center mb-2">
        Calculando seu diagnóstico...
      </h3>
      
      <div className="h-6 overflow-hidden w-full flex items-center justify-center">
        <p className="text-xs font-medium text-slate-400 text-center transition-all duration-300 animate-pulse">
          {steps[stepIndex]}
        </p>
      </div>

      {/* Mini loading bar */}
      <div className="w-48 h-1 bg-slate-100 rounded-full mt-6 overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-100 bg-gradient-to-r from-[#F43725] to-[#070720]"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}

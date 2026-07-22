import React from 'react';
import { RichQuestion } from '../questions';
import { ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';

interface QuestionnaireScreenProps {
  questions: RichQuestion[];
  currentIndex: number;
  answers: Record<string, number>;
  onSelectAnswer: (questionId: string, value: number) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function QuestionnaireScreen({
  questions,
  currentIndex,
  answers,
  onSelectAnswer,
  onNext,
  onPrev
}: QuestionnaireScreenProps) {
  const currentQuestion = questions[currentIndex];
  const selectedValue = answers[currentQuestion.id];
  const progressPercent = Math.round(((currentIndex) / questions.length) * 100);

  // Determine current pilar label
  const pilarLabels: Record<number, string> = {
    1: 'CLAREZA DA OFERTA',
    2: 'PÁGINA DE PRODUTO',
    3: 'EXPERIÊNCIA DE COMPRA',
    4: 'CONFIANÇA',
    5: 'POTENCIAL COMERCIAL'
  };

  const currentPilarLabel = pilarLabels[currentQuestion.pilarId] || currentQuestion.pilarName.toUpperCase();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 md:py-12">
      {/* Top Header info (Matches screenshot 4 & 5) */}
      <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-400 mb-2">
        <span>Pergunta {currentIndex + 1} de {questions.length}</span>
        <span style={{ color: '#F43725' }}>{progressPercent}%</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-100 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-300 bg-gradient-to-r from-[#F43725] to-[#070720]"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>

      {/* Pilar breadcrumb */}
      <div className="flex items-center gap-2 mb-3">
        <span className="w-4 h-[2px] bg-gradient-to-r from-[#F43725] to-[#070720]"></span>
        <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest uppercase" style={{ color: '#F43725' }}>
          {currentPilarLabel}
        </span>
      </div>

      {/* Question Text */}
      <h2 className="font-display font-bold text-xl md:text-3xl text-slate-800 leading-tight mb-3">
        {currentQuestion.questionText}
      </h2>
      
      {/* Help Tip */}
      <div className="flex items-start gap-2 bg-slate-50 border border-slate-200 p-3 rounded-lg text-slate-500 text-xs mb-6">
        <HelpCircle className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
        <p className="leading-relaxed">
          {currentQuestion.text}. Esta resposta pesa <strong className="text-slate-700 font-semibold">{currentQuestion.weight} pontos</strong> na sua nota final de conversão.
        </p>
      </div>

      {/* Options Cards */}
      <div className="space-y-2.5 mb-8">
        {currentQuestion.options.map((option, idx) => {
          const isSelected = selectedValue === option.value;
          
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectAnswer(currentQuestion.id, option.value)}
              className={`w-full text-left p-4 rounded-lg border bg-white transition-all duration-150 flex items-center justify-between group cursor-pointer ${
                isSelected 
                  ? 'shadow-xs border-primary bg-slate-50/30' 
                  : 'border-slate-200 hover:border-slate-400 hover:bg-slate-50/50 shadow-xs'
              }`}
              style={isSelected ? { borderColor: '#F43725', borderWidth: '1.5px' } : undefined}
            >
              <div className="flex items-center gap-3">
                {/* Radio indicator */}
                <div 
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                    isSelected ? 'border-primary' : 'border-slate-300 group-hover:border-slate-400'
                  }`}
                  style={isSelected ? { borderColor: '#F43725' } : undefined}
                >
                  {isSelected && (
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: '#F43725' }}
                    ></div>
                  )}
                </div>
                <span className={`text-xs md:text-sm font-medium transition-colors ${
                  isSelected ? 'text-slate-900 font-semibold' : 'text-slate-600'
                }`}>
                  {option.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Navigation Buttons */}
      <div className="flex items-center justify-between border-t border-slate-200 pt-5">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold border transition-all ${
            currentIndex === 0
              ? 'opacity-0 pointer-events-none'
              : 'text-slate-500 bg-white border-slate-200 hover:bg-slate-50 active:scale-95 cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          <span>Voltar</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={selectedValue === undefined}
          className={`flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-bold transition-all transform active:scale-95 uppercase tracking-wider ${
            selectedValue === undefined
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-100'
              : 'text-white shadow-xs cursor-pointer bg-gradient-to-r from-[#F43725] to-[#070720] hover:scale-[1.01]'
          }`}
        >
          <span>Avançar</span>
          <ChevronRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Check, ArrowRight, ShieldCheck, Mail, Phone, ShoppingCart, Globe, User } from 'lucide-react';

interface LandingScreenProps {
  onStart: (leadData: {
    name: string;
    email: string;
    whatsapp: string;
    storeName: string;
    storeUrl: string;
  }) => void;
  initialData: {
    name: string;
    email: string;
    whatsapp: string;
    storeName: string;
    storeUrl: string;
  };
}

export default function LandingScreen({ onStart, initialData }: LandingScreenProps) {
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    email: initialData.email || '',
    whatsapp: initialData.whatsapp || '',
    storeName: initialData.storeName || '',
    storeUrl: initialData.storeUrl || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Por favor, informe seu nome.';
    
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'Por favor, informe seu WhatsApp.';
    } else {
      const numbers = formData.whatsapp.replace(/\D/g, '');
      if (numbers.length < 10) {
        newErrors.whatsapp = 'Por favor, informe um WhatsApp válido.';
      }
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Por favor, informe seu e-mail.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido.';
    }

    if (!formData.storeName.trim()) newErrors.storeName = 'Por favor, informe o nome da sua empresa.';
    
    if (!formData.storeUrl.trim()) {
      newErrors.storeUrl = 'Por favor, informe o link do site da sua loja.';
    } else {
      const urlPattern = /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/;
      if (!urlPattern.test(formData.storeUrl.trim())) {
        newErrors.storeUrl = 'URL inválida. Por favor, insira um link válido (ex: www.sualoja.com.br).';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let finalValue = value;
    if (name === 'whatsapp') {
      const numbers = value.replace(/\D/g, '');
      if (numbers.length <= 2) {
        finalValue = numbers;
      } else if (numbers.length <= 6) {
        finalValue = `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
      } else if (numbers.length <= 10) {
        finalValue = `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
      } else {
        finalValue = `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
      }
    }
    setFormData(prev => ({ ...prev, [name]: finalValue }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onStart(formData);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-16 flex flex-col items-center">
      {/* Badge */}
      <div 
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 shadow-sm"
        style={{ backgroundColor: '#FFF1F0', color: '#F43725' }}
      >
        <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: '#F43725' }}></span>
        GRATUITO • 3 MINUTOS
      </div>

      {/* Main Headline */}
      <h1 className="font-display font-bold text-3xl md:text-5xl text-center leading-tight max-w-3xl mb-6 text-slate-900 tracking-tight">
        Sua loja de moda{' '}
        <span className="relative inline-block">
          <span className="relative z-10 font-extrabold" style={{ color: '#F43725' }}>
            pode estar perdendo
          </span>
          <span className="absolute left-0 bottom-1 w-full h-3 -rotate-1 opacity-20" style={{ backgroundColor: '#F43725' }}></span>
        </span>{' '}
        milhares de reais por mês
      </h1>

      {/* Subheading */}
      <p className="text-slate-600 text-center text-sm md:text-lg max-w-2xl mb-10 leading-relaxed">
        Em menos de 5 minutos, descubra exatamente quanto sua loja deixa de faturar por falhas de conversão e receba um plano de prioridades para reverter isso.
      </p>

      {/* Floaters (Check badges) */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
        <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-lg shadow-xs border border-slate-200 text-xs font-semibold text-slate-700">
          <div className="w-4.5 h-4.5 rounded-md flex items-center justify-center text-white bg-gradient-to-br from-[#F43725] to-[#070720]">
            <Check className="w-3 h-3 stroke-[3]" />
          </div>
          <span>Resultado imediato</span>
        </div>

        <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-lg shadow-xs border border-slate-200 text-xs font-semibold text-slate-700">
          <div className="w-4.5 h-4.5 rounded-md flex items-center justify-center text-white bg-gradient-to-br from-[#F43725] to-[#070720]">
            <Check className="w-3 h-3 stroke-[3]" />
          </div>
          <span>Dados reais do mercado de moda</span>
        </div>

        <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-lg shadow-xs border border-slate-200 text-xs font-semibold text-slate-700">
          <div className="w-4.5 h-4.5 rounded-md flex items-center justify-center text-white bg-gradient-to-br from-[#F43725] to-[#070720]">
            <Check className="w-3 h-3 stroke-[3]" />
          </div>
          <span>Sem compromisso</span>
        </div>
      </div>

      {/* Form Card (Matches image 1 container style) */}
      <div className="w-full max-w-lg bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8 relative overflow-hidden">
        {/* Subtle top primary line border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F43725] to-[#070720]"></div>

        <div className="mb-6 text-center md:text-left border-b border-slate-100 pb-4 bg-slate-50/50 -mx-6 md:-mx-8 px-6 md:px-8 -mt-6 md:-mt-8 pt-6">
          <h2 className="font-display font-bold text-lg text-slate-800 flex items-center justify-center md:justify-start gap-2">
            Pra começar, seus dados
          </h2>
          <p className="text-slate-400 text-[11px] mt-0.5">
            É pra liberar seu diagnóstico e te enviar uma cópia.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Seu nome
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ex: Jhonatan Alves"
                className={`w-full pl-9 pr-4 py-2 rounded-lg border bg-white text-slate-800 text-xs font-semibold focus:outline-none focus:ring-1 focus:bg-white transition-all ${
                  errors.name ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:ring-red-100'
                }`}
                style={!errors.name ? { '--tw-ring-color': '#F43725' } as React.CSSProperties : undefined}
              />
            </div>
            {errors.name && <span className="text-[11px] text-red-500 mt-0.5 block font-medium">{errors.name}</span>}
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Seu WhatsApp
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Phone className="w-4 h-4" />
              </span>
              <input
                type="text"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="Ex: (11) 99999-9999"
                className={`w-full pl-9 pr-4 py-2 rounded-lg border bg-white text-slate-800 text-xs font-semibold focus:outline-none focus:ring-1 focus:bg-white transition-all ${
                  errors.whatsapp ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:ring-red-100'
                }`}
                style={!errors.whatsapp ? { '--tw-ring-color': '#F43725' } as React.CSSProperties : undefined}
              />
            </div>
            {errors.whatsapp && <span className="text-[11px] text-red-500 mt-0.5 block font-medium">{errors.whatsapp}</span>}
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Seu melhor e-mail
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Ex: seuemail@loja.com"
                className={`w-full pl-9 pr-4 py-2 rounded-lg border bg-white text-slate-800 text-xs font-semibold focus:outline-none focus:ring-1 focus:bg-white transition-all ${
                  errors.email ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:ring-red-100'
                }`}
                style={!errors.email ? { '--tw-ring-color': '#F43725' } as React.CSSProperties : undefined}
              />
            </div>
            {errors.email && <span className="text-[11px] text-red-500 mt-0.5 block font-medium">{errors.email}</span>}
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Link do site (Obrigatório)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Globe className="w-4 h-4" />
              </span>
              <input
                type="text"
                name="storeUrl"
                value={formData.storeUrl}
                onChange={handleChange}
                placeholder="Ex: www.voguecloset.com.br"
                className={`w-full pl-9 pr-4 py-2 rounded-lg border bg-white text-slate-800 text-xs font-semibold focus:outline-none focus:ring-1 focus:bg-white transition-all ${
                  errors.storeUrl ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:ring-red-100'
                }`}
                style={!errors.storeUrl ? { '--tw-ring-color': '#F43725' } as React.CSSProperties : undefined}
              />
            </div>
            {errors.storeUrl && <span className="text-[11px] text-red-500 mt-0.5 block font-medium">{errors.storeUrl}</span>}
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Nome da empresa
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <ShoppingCart className="w-4 h-4" />
              </span>
              <input
                type="text"
                name="storeName"
                value={formData.storeName}
                onChange={handleChange}
                placeholder="Ex: Vogue Closet"
                className={`w-full pl-9 pr-4 py-2 rounded-lg border bg-white text-slate-800 text-xs font-semibold focus:outline-none focus:ring-1 focus:bg-white transition-all ${
                  errors.storeName ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:ring-red-100'
                }`}
                style={!errors.storeName ? { '--tw-ring-color': '#F43725' } as React.CSSProperties : undefined}
              />
            </div>
            {errors.storeName && <span className="text-[11px] text-red-500 mt-0.5 block font-medium">{errors.storeName}</span>}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 text-white font-bold py-3 px-4 rounded-lg shadow-sm bg-gradient-to-r from-[#F43725] to-[#070720] hover:scale-[1.01] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-xs md:text-sm mt-4 uppercase tracking-wider"
          >
            <span>Começar diagnóstico</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>

          <p className="text-[10px] text-slate-400 text-center mt-4 leading-relaxed flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" style={{ color: '#F43725' }} />
            <span>Seus dados estão seguros. Ao continuar, você concorda com o envio do diagnóstico.</span>
          </p>
        </form>
      </div>
    </div>
  );
}

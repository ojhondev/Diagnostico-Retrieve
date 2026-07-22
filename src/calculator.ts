import { RichQuestion } from './questions';
import { PilarScore, ActionItem } from './types';

export function calculateDiagnostic({
  scoreAnswers,
  monthlyRevenueInput,
  monthlyTrafficInput,
  averageTicketInput,
  currentConversionRateInput,
  questions,
}: {
  scoreAnswers: Record<string, number>;
  monthlyRevenueInput: number | null;
  monthlyTrafficInput: number | null;
  averageTicketInput: number | null;
  currentConversionRateInput: number | null;
  questions: RichQuestion[];
}) {
  // 1. Calculate Score RCS
  let totalScore = 0;
  questions.forEach(q => {
    const val = scoreAnswers[q.id] ?? 0; // selected option's proportion (0 to 1)
    totalScore += val * q.weight;
  });

  // Since sum of weights = 100, totalScore is directly from 0 to 100
  const rcsScore = Math.min(100, Math.max(0, Math.round(totalScore)));

  // 2. Classify (Table in Section 4.6 and Section 6.3)
  let classification = '';
  let efficiencyFactor = 0.35;
  let classificationDesc = '';
  let classificationColor = '';

  if (rcsScore >= 90) {
    classification = 'Altamente otimizada';
    efficiencyFactor = 0.95;
    classificationDesc = 'Sua loja já opera muito perto do seu potencial máximo de conversão. Pequenos detalhes podem trazer o ajuste perfeito.';
    classificationColor = '#10B981'; // Emerald for highly optimized
  } else if (rcsScore >= 80) {
    classification = 'Excelente';
    efficiencyFactor = 0.82;
    classificationDesc = 'Pequeno gap entre o faturamento real e o potencial. Alguns ajustes finos na experiência de compra trarão ótimos lucros.';
    classificationColor = '#3B82F6'; // Blue
  } else if (rcsScore >= 70) {
    classification = 'Boa estrutura';
    efficiencyFactor = 0.68;
    classificationDesc = 'Estrutura sólida, mas com vazamento de faturamento relevante em páginas de produtos ou na clareza da oferta.';
    classificationColor = '#F59E0B'; // Amber
  } else if (rcsScore >= 60) {
    classification = 'Conversão comprometida';
    efficiencyFactor = 0.52;
    classificationDesc = 'Conversão comprometida em múltiplos pontos. Os visitantes entram no seu site, mas desistem por barreiras facilmente corrigíveis.';
    classificationColor = '#EF4444'; // Red
  } else {
    classification = 'Prioridade máxima';
    efficiencyFactor = 0.35;
    classificationDesc = 'Gargalo crítico! Grande parte do seu potencial de vendas e do tráfego pago investido está sendo perdida por falhas de experiência, confiança ou clareza.';
    classificationColor = '#F43725'; // Primary brand Red
  }

  // 3. Determine fallbacks and inputs
  const defaultConversionRate = 1.2; // 1.2% Brazilian fashion benchmark
  const defaultTicket = 180; // R$ 180 fashion ticket benchmark
  
  let averageTicket = averageTicketInput && averageTicketInput > 0 ? averageTicketInput : defaultTicket;
  let isConversionEstimated = false;
  let currentConversionRate = defaultConversionRate;

  if (currentConversionRateInput && currentConversionRateInput > 0) {
    currentConversionRate = currentConversionRateInput;
  } else {
    isConversionEstimated = true;
    // Try to estimate conversion rate from traffic and revenue if both exist
    if (monthlyRevenueInput && monthlyRevenueInput > 0 && monthlyTrafficInput && monthlyTrafficInput > 0) {
      currentConversionRate = (monthlyRevenueInput / (monthlyTrafficInput * averageTicket)) * 100;
    } else {
      currentConversionRate = defaultConversionRate;
    }
  }

  // Clean values for calculation
  let monthlyRevenue = monthlyRevenueInput ?? 0;
  let monthlyTraffic = monthlyTrafficInput ?? 0;
  let isTrafficEstimated = false;

  if (monthlyRevenue > 0) {
    if (monthlyTraffic <= 0) {
      isTrafficEstimated = true;
      // Estimate traffic from revenue, conversion rate and ticket
      // Traffic = Revenue / ((ConvRate / 100) * Ticket)
      monthlyTraffic = Math.round(monthlyRevenue / ((currentConversionRate / 100) * averageTicket));
    }
  } else {
    // If no revenue was input, but traffic and ticket were input:
    if (monthlyTraffic > 0) {
      monthlyRevenue = Math.round(monthlyTraffic * (currentConversionRate / 100) * averageTicket);
    } else {
      // Complete fallback (Section 10 - fallback benchmark)
      monthlyRevenue = 30000; // default monthly revenue
      monthlyTraffic = Math.round(monthlyRevenue / ((currentConversionRate / 100) * averageTicket));
      isTrafficEstimated = true;
    }
  }

  // Ensure reasonable bounds
  if (currentConversionRate <= 0) currentConversionRate = 1.2;
  if (averageTicket <= 0) averageTicket = 180;
  if (monthlyTraffic <= 0) monthlyTraffic = 2000;
  if (monthlyRevenue <= 0) {
    monthlyRevenue = Math.round(monthlyTraffic * (currentConversionRate / 100) * averageTicket);
  }

  // Calibrate averageTicket to align with monthlyRevenue and currentConversionRate
  // mathematically: Revenue = Traffic * (ConversionRate / 100) * Ticket
  // so: Ticket = Revenue / (Traffic * (ConversionRate / 100))
  if (monthlyRevenue > 0 && monthlyTraffic > 0 && currentConversionRate > 0) {
    const impliedPurchases = monthlyTraffic * (currentConversionRate / 100);
    if (impliedPurchases > 0) {
      averageTicket = monthlyRevenue / impliedPurchases;
      // Clamp ticket to reasonable minimum and maximum
      if (averageTicket < 10) averageTicket = 10;
      if (averageTicket > 20000) averageTicket = 20000;
    }
  }

  // Round values
  monthlyRevenue = Math.round(monthlyRevenue);
  monthlyTraffic = Math.round(monthlyTraffic);
  averageTicket = Math.round(averageTicket);
  currentConversionRate = Math.round(currentConversionRate * 100) / 100;

  // 4. Calculate projections (Section 6.2)
  // Taxa de conversão potencial = Taxa de conversão atual ÷ FE.
  const potentialConversionRate = Math.round((currentConversionRate / efficiencyFactor) * 100) / 100;
  
  // Faturamento potencial mensal = Faturamento atual / FE.
  // This is mathematically identical to: Tráfego × Taxa de conversão potencial × Ticket médio
  // when inputs are consistent, but extremely robust against user input discrepancies!
  const potentialRevenue = Math.round(monthlyRevenue / efficiencyFactor);
  
  // Perda mensal estimada = Faturamento potencial mensal − Faturamento atual mensal.
  const monthlyLoss = Math.max(0, potentialRevenue - monthlyRevenue);
  
  // Perda anual estimada = Perda mensal estimada × 12.
  const yearlyLoss = monthlyLoss * 12;

  // 5. Calculate scores by pilar (Section 4)
  const pilarScores: PilarScore[] = [1, 2, 3, 4, 5].map(pId => {
    const pQuestions = questions.filter(q => q.pilarId === pId);
    let maxPScore = 0;
    let actualPScore = 0;
    pQuestions.forEach(q => {
      maxPScore += q.weight;
      const ansVal = scoreAnswers[q.id] ?? 0;
      actualPScore += ansVal * q.weight;
    });
    const percentage = maxPScore > 0 ? Math.round((actualPScore / maxPScore) * 100) : 0;
    const pName = pQuestions[0]?.pilarName || `Pilar ${pId}`;
    return {
      pilarId: pId,
      name: pName,
      maxScore: maxPScore,
      actualScore: Math.round(actualPScore * 10) / 10,
      percentage
    };
  });

  // 6. Generate action items (sorted by score lost)
  // Loss = weight * (1 - responseValue)
  const lostList = questions.map(q => {
    const ansVal = scoreAnswers[q.id] ?? 0;
    const lostScore = q.weight * (1 - ansVal);
    return {
      question: q,
      lostScore
    };
  }).sort((a, b) => b.lostScore - a.lostScore);

  // Pick top 3 lost questions
  const top3Questions = lostList.slice(0, 3);
  const actionItems: ActionItem[] = top3Questions.map((item, index) => {
    // Distribute recovery amount proportionally or using pre-set percentage factors
    const denominator = (100 - rcsScore) || 1;
    const proportion = item.lostScore / denominator;
    let itemLoss = Math.round(proportion * monthlyLoss);

    // If item loss is zero or calculated too low, give a proportional floor
    const factors = [0.45, 0.35, 0.20]; // 45%, 35%, 20%
    if (itemLoss <= 0) {
      itemLoss = Math.round(monthlyLoss * factors[index]);
    }

    return {
      id: item.question.id,
      title: item.question.shortTitle,
      pilarName: item.question.pilarName,
      impactScore: Math.round(item.lostScore * 10) / 10,
      problem: item.question.problem,
      solution: item.question.solution,
      // Custom typed property for display
      estimatedRecovery: itemLoss
    } as any;
  });

  return {
    rcsScore,
    classification,
    classificationDesc,
    classificationColor,
    efficiencyFactor,
    monthlyRevenue,
    monthlyTraffic,
    averageTicket,
    currentConversionRate,
    isConversionEstimated,
    isTrafficEstimated,
    potentialConversionRate,
    potentialRevenue,
    monthlyLoss,
    yearlyLoss,
    pilarScores,
    actionItems
  };
}

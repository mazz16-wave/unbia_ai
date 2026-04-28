// Simulate a basic ML model rule that predicts "Approved" or "Rejected"
// The rule might have disparate impact if it relies on features that correlate with sensitive attributes.
export function simulateModelDecisions(data) {
  return data.map(item => {
    // A simple threshold: Needs decent credit score and income
    // Let's add a bit of randomness to simulate a complex model
    let score = (item.credit_score * 0.5) + (item.income / 1000) * 2;
    const isApproved = score > 450; 
    
    return {
      ...item,
      decision: isApproved ? 'Approved' : 'Rejected'
    };
  });
}

// Calculate Disparate Impact Ratio (DIR)
// DIR = (Selection Rate for Unprivileged Group) / (Selection Rate for Privileged Group)
// A DIR < 0.8 is generally considered indicative of bias (the 80% rule)
export function calculateMetrics(decisions, sensitiveAttribute) {
  // Determine unique groups for the sensitive attribute
  const groups = [...new Set(decisions.map(d => d[sensitiveAttribute]))];
  
  // For simplicity, let's assume groups[0] is Group A (Privileged) and groups[1] is Group B (Unprivileged)
  // In a real app, the user might select which is which, or we just compare all pairs.
  // We'll just compare the largest group vs the smallest group, or just the first two.
  
  if (groups.length < 2) return { disparateImpactRatio: 1, selectionRates: {} };

  const groupA = groups[0]; // e.g., Male
  const groupB = groups[1]; // e.g., Female

  const totalA = decisions.filter(d => d[sensitiveAttribute] === groupA).length;
  const approvedA = decisions.filter(d => d[sensitiveAttribute] === groupA && d.decision === 'Approved').length;
  const selectionRateA = totalA === 0 ? 0 : approvedA / totalA;

  const totalB = decisions.filter(d => d[sensitiveAttribute] === groupB).length;
  const approvedB = decisions.filter(d => d[sensitiveAttribute] === groupB && d.decision === 'Approved').length;
  const selectionRateB = totalB === 0 ? 0 : approvedB / totalB;

  let dir = 1;
  if (selectionRateA > 0) {
    dir = selectionRateB / selectionRateA;
  }

  return {
    groupA,
    groupB,
    selectionRateA,
    selectionRateB,
    disparateImpactRatio: parseFloat(dir.toFixed(2))
  };
}

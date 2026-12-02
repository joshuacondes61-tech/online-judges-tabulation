export function validateCriteria(criteria) {
 if (!criteria.length) return 'Add at least one criterion.';
 if (criteria.some(c => !c.name.trim() || !Number.isFinite(Number(c.weight)) || Number(c.weight) < 0)) return 'Criteria need names and non-negative weights.';
 const total=criteria.reduce((sum,c)=>sum+Number(c.weight),0);
 return Math.abs(total-100)<0.001?null:`Criteria weights must total 100%. Current total: ${total}%.`;
}
export function weightedScore(scores,criteria) {
 const error=validateCriteria(criteria); if(error) throw new Error(error);
 return criteria.reduce((sum,c)=>sum+(Number(scores[c.id]??0)*Number(c.weight)/100),0);
}
export function rankContestants(contestants,submissions,criteria) {
 return contestants.map(person=>{
  const entries=submissions.filter(s=>s.contestantId===person.id&&s.status==='submitted');
  const totals=entries.map(s=>weightedScore(s.scores,criteria));
  return {...person,average:totals.length?totals.reduce((a,b)=>a+b,0)/totals.length:null,judgesSubmitted:entries.length};
 }).sort((a,b)=>(b.average??-1)-(a.average??-1));
}

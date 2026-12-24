/* Daily calorie need. Same method as the Kalorimetre app (src/utils/nutrition.ts).
   Resting energy: Mifflin MD, St Jeor ST et al., Am J Clin Nutr 1990;51(2):241-7.
   Nothing here stores or sends what the visitor types. */
(function (root) {
  var FACTORS = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9 };
  var LIMITS = { age: [18, 100], kg: [30, 300], cm: [120, 230] };
  function lbToKg(lb) { return lb * 0.45359237; }
  function ftInToCm(ft, inch) { return (ft * 12 + inch) * 2.54; }
  function check(p) {
    var bad = [];
    Object.keys(LIMITS).forEach(function (k) {
      if (typeof p[k] !== 'number' || !isFinite(p[k]) || p[k] < LIMITS[k][0] || p[k] > LIMITS[k][1]) bad.push(k);
    });
    if (p.sex !== 'male' && p.sex !== 'female') bad.push('sex');
    if (!Object.prototype.hasOwnProperty.call(FACTORS, p.activity)) bad.push('activity');
    return bad;
  }
  function calculate(p) {
    var bad = check(p);
    if (bad.length) return { errors: bad };
    var bmr = 10 * p.kg + 6.25 * p.cm - 5 * p.age + (p.sex === 'male' ? 5 : -161);
    return { errors: [], resting: Math.round(bmr), daily: Math.round(bmr * FACTORS[p.activity]) };
  }
  var api = { calculate: calculate, lbToKg: lbToKg, ftInToCm: ftInToCm, FACTORS: FACTORS, LIMITS: LIMITS };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.CalorieNeed = api;
})(typeof window === 'undefined' ? globalThis : window);

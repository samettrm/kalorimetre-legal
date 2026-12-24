// node --test test/   — uygulamanın kendi hesabıyla (src/utils/nutrition.ts) birebir kıyaslar.
import test from 'node:test'; import assert from 'node:assert/strict'; import { createRequire } from 'node:module';
const C = createRequire(import.meta.url)('../assets/calorie.js');
const app = await import(process.env.HOME + '/kalorimetre/src/utils/nutrition.ts');
test('elle hesaplanmış örnekler', () => {
  assert.deepEqual(C.calculate({ sex: 'male', age: 30, kg: 80, cm: 180, activity: 'moderate' }), { errors: [], resting: 1780, daily: 2759 });
  assert.deepEqual(C.calculate({ sex: 'female', age: 40, kg: 70, cm: 165, activity: 'sedentary' }), { errors: [], resting: 1370, daily: 1644 });
});
test('uygulamayla aynı sonuç', () => {
  let n = 0;
  for (const sex of ['male', 'female']) for (const activity of Object.keys(C.FACTORS)) for (let age = 18; age <= 100; age += 7)
    for (let kg = 30; kg <= 300; kg += 13.5) for (let cm = 120; cm <= 230; cm += 11) {
      assert.equal(C.calculate({ sex, age, kg, cm, activity }).daily, app.calculateTDEE({ sex, age, weight: kg, height: cm, activityLevel: activity })); n++; }
  assert.ok(n > 10000);
});
test('birim çevirme', () => { assert.ok(Math.abs(C.lbToKg(154) - 69.853) < .001); assert.ok(Math.abs(C.ftInToCm(5, 7) - 170.18) < 1e-9); });
test('geçersiz girdi sayı üretmez', () => {
  for (const p of [{ age: 17 }, { age: NaN }, { kg: 0 }, { cm: 300 }, { sex: 'x' }, { activity: 'toString' }])
    assert.ok(C.calculate({ sex: 'male', age: 30, kg: 80, cm: 180, activity: 'light', ...p }).errors.length);
});

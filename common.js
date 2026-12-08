// مخزن «استبيان يوم الطالب | نابغة» v02 (2026-12-08، بلا اسم، 37 سؤالًا) في حساب alsmiri.123 (الجدول 1h3EDWhDMNYOySRptDcYYn1V6iiLRBeZILvR_T3uZ6NU)
const BACKEND = {"yawm":{"action":"https://docs.google.com/forms/d/e/1FAIpQLSf4RgeCckSNppFgf6TjCpGIQtToUZDww79VXgoizdK83bMJ_w/formResponse","fields":{"grade":"entry.1550623734","filler":"entry.1929499761","i_worship":"entry.1656177680","i_sleep":"entry.1973548523","i_after":"entry.759465468","i_family":"entry.1979117013","i_screens":"entry.808665837","flags":"entry.1748803532","q1":"entry.664714142","q2":"entry.1141678768","q3":"entry.1663622583","q4":"entry.215859319","q5":"entry.1515299997","arrive":"entry.854877333","q6":"entry.1460826276","q7":"entry.1787569401","diary_d":"entry.1310433470","q8":"entry.857322434","q9":"entry.293148331","q10":"entry.1301315206","q11":"entry.472433010","q12":"entry.820013724","q13":"entry.1750632858","q14":"entry.1505583007","q15":"entry.2102875602","q16":"entry.797805125","wk_place":"entry.323084359","wk_with":"entry.1066676685","diary_f":"entry.1178718515","q17":"entry.319897628","q18":"entry.772127508","q19":"entry.1396175253","commit":"entry.84365161","chores":"entry.742270204","friends":"entry.670124358","barriers":"entry.838265341","wants":"entry.780052918","q20":"entry.1213053145","q21":"entry.2090732501","q22":"entry.351369844","q23":"entry.931605620","q24":"entry.497391850","q25":"entry.101637278","q26":"entry.1706415581","q27":"entry.1290444904"}}};

const toLatin = s => String(s || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).trim();
const RX = {
  id: /^[12]\d{9}$/,
  mobile: /^(?:\+?966|00966|0)?5\d{8}$/
};
const normMobile = v => { const m = toLatin(v).replace(/[\s-]/g, ''); return RX.mobile.test(m) ? '0' + m.slice(-9) : m; };
const sar = n => n.toLocaleString('en-US') + ' ريال';
const words = s => s.split(/\s+/).filter(Boolean).length;

// يعلّم الحقل بخطأ أو يزيله، ويعيد صحّته
function mark(el, ok) {
  const f = el.closest('.field');
  if (f) f.classList.toggle('bad', !ok);
  return ok;
}
function radioVal(form, name) {
  const r = form.querySelector('input[name="' + name + '"]:checked');
  return r ? r.value : '';
}

// يرسل إلى Google Forms. الاستجابة مُعتمة (no-cors) فلا نقرأها؛ فشل الشبكة وحده يُعدّ خطأ
async function send(kind, data) {
  const b = BACKEND[kind];
  if (!b.action) throw new Error('not-configured');
  const missing = Object.keys(data).filter(k => !b.fields[k]);
  if (missing.length) console.warn('حقول بلا مخزن:', missing);
  const body = new URLSearchParams();
  Object.keys(data).forEach(k => { if (b.fields[k]) body.append(b.fields[k], data[k]); });
  await fetch(b.action, { method: 'POST', mode: 'no-cors', body });
}

function store(key, val) { try { sessionStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
function recall(key) { try { return JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (e) { return null; } }

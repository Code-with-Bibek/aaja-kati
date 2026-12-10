/* Aaja Kati? — standalone static site logic.
   No network needed: rates are embedded below (verified snapshot, 9 Dec 2026)
   and rates.json is fetched only when served over HTTP, to override them.
   BS<->AD conversion uses the standard BS month-length table, BS 2000-2090,
   from the published nepali-date-converter dataset. Epoch: BS 2000-01-01 = AD 1943-04-14.
   Verified: BS 2083-08-24 = 2026-12-10 AD; BS 2080-01-01 = 2023-04-14 AD. */
"use strict";

/* ---- Verified snapshot (9 Dec 2026) ---- */
const RATES = {
  usdSell: 148.36, goldTola: 255300, goldPrevTola: 254600,
  silverTola: 3325, silverPrevTola: 3335,
  petrol: 200, diesel: 200, lpg: 2060,
  nepse: 2600.93, nepseChange: 2.84, nepseDate: "9 Dec 2026"
};

/* ---- BS calendar table (BS 2000-2090) ---- */
const BS_MONTH_DAYS = [
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [30, 32, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30],
  [30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30],
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30]
];
const BS_MONTHS_EN = ["Baisakh","Jestha","Ashadh","Shrawan","Bhadra","Ashwin","Kartik","Mangsir","Poush","Magh","Falgun","Chaitra"];
const BS_MONTHS_NE = ["बैशाख","जेठ","असार","साउन","भदौ","असोज","कात्तिक","मङ्सिर","पुस","माघ","फागुन","चैत"];
const EPOCH_AD_UTC = Date.UTC(1943, 3, 13); // + daysPassed = AD date (BS 2000-01-01 -> 1943-04-14)
const DAY_MS = 86400000;

function daysPassedBs(y, m, d) {
  let days = d;
  for (let yy = 2000; yy < y; yy++) days += BS_MONTH_DAYS[yy - 2000].reduce((a, b) => a + b, 0);
  for (let mm = 0; mm < m - 1; mm++) days += BS_MONTH_DAYS[y - 2000][mm];
  return days;
}
function bsToAd(y, m, d) {
  if (y < 2000 || y > 2090 || m < 1 || m > 12 || d < 1 || d > BS_MONTH_DAYS[y - 2000][m - 1]) return null;
  return new Date(EPOCH_AD_UTC + daysPassedBs(y, m, d) * DAY_MS);
}
function adToBs(ad) {
  const utc = Date.UTC(ad.getUTCFullYear(), ad.getUTCMonth(), ad.getUTCDate());
  let rem = Math.round((utc - EPOCH_AD_UTC) / DAY_MS);
  if (rem < 1) return null;
  let y = 2000;
  for (;;) {
    const row = BS_MONTH_DAYS[y - 2000];
    if (!row) return null;
    const yd = row.reduce((a, b) => a + b, 0);
    if (rem <= yd) {
      for (let mm = 0; mm < 12; mm++) {
        if (rem <= row[mm]) return { year: y, month: mm + 1, day: rem };
        rem -= row[mm];
      }
      return { year: y, month: 12, day: rem };
    }
    rem -= yd; y++;
  }
}
function parseBs(s) {
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec((s || "").trim());
  return m ? { year: +m[1], month: +m[2], day: +m[3] } : null;
}
function fmtAd(d) {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
function fmtBs(b) { return b.day + " " + BS_MONTHS_EN[b.month - 1] + " " + b.year + " BS"; }
function todayKathmandu() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const g = t => parts.find(p => p.type === t).value;
  return g("year") + "-" + g("month") + "-" + g("day");
}
const $ = id => document.getElementById(id);
const npr = n => "NPR " + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
const num = n => Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

/* ---- Board ---- */
function renderBoard() {
  const tiles = [
    { label: "USD / NPR · डलर", value: num(RATES.usdSell), unit: "sell per USD 1", note: "NRB · 9 Dec 2026", link: "https://www.nrb.org.np" },
    { label: "Hallmark gold · सुन", value: num(RATES.goldTola), unit: "per tola", chg: RATES.goldTola - RATES.goldPrevTola, note: "FENEGOSIDA · 9 Dec 2026", link: "https://www.fenegosida.org/" },
    { label: "Silver · चाँदी", value: num(RATES.silverTola), unit: "per tola", chg: RATES.silverTola - RATES.silverPrevTola, note: "FENEGOSIDA · 9 Dec 2026", link: "https://www.fenegosida.org/" },
    { label: "Petrol · पेट्रोल", value: num(RATES.petrol), unit: "per litre", note: "NOC · since 3 Aug 2026", link: "https://www.noc.org.np/" },
    { label: "Diesel · डिजेल", value: num(RATES.diesel), unit: "per litre", note: "NOC · since 3 Aug 2026", link: "https://www.noc.org.np/" },
    { label: "LPG · ग्यास", value: num(RATES.lpg), unit: "per cylinder", note: "NOC · since 3 Aug 2026", link: "https://www.noc.org.np/" },
    { label: "NEPSE · नेप्से", value: num(RATES.nepse), unit: "close", chg: RATES.nepseChange, note: "NEPSE · " + RATES.nepseDate, link: "https://www.nepalstock.com.np/" }
  ];
  $("board-tiles").innerHTML = tiles.map(t => {
    const chg = (t.chg === undefined) ? "" :
      `<div class="chg ${t.chg >= 0 ? "up" : "down"}">${t.chg >= 0 ? "▲" : "▼"} ${t.chg >= 0 ? "+" : ""}${num(t.chg)} vs yesterday</div>`;
    return `<div class="tile"><div class="label">${t.label}</div><div class="value num">${t.value} <span class="unit">${t.unit}</span></div>${chg}<div class="small">Source: <a href="${t.link}">${t.note}</a></div></div>`;
  }).join("");
  const adKey = todayKathmandu();
  const bs = adToBs(new Date(adKey + "T00:00:00Z"));
  $("today-ad").textContent = fmtAd(new Date(adKey + "T00:00:00Z"));
  $("today-bs").textContent = bs ? fmtBs(bs) + " (" + BS_MONTHS_NE[bs.month - 1] + " " + bs.day + ", " + bs.year + ")" : "—";
}

/* ---- Optional override from data/rates.json when served over HTTP ---- */
fetch("data/rates.json").then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => {
  if (j.usd_npr_sell) RATES.usdSell = j.usd_npr_sell;
  if (j.gold_hallmark_per_tola_npr) RATES.goldTola = j.gold_hallmark_per_tola_npr;
  if (j.silver_per_tola_npr) RATES.silverTola = j.silver_per_tola_npr;
  if (j.petrol_per_litre_npr) RATES.petrol = j.petrol_per_litre_npr;
  if (j.diesel_per_litre_npr) RATES.diesel = j.diesel_per_litre_npr;
  if (j.lpg_per_cylinder_npr) RATES.lpg = j.lpg_per_cylinder_npr;
  if (j.nepse_close) RATES.nepse = j.nepse_close;
  if (j.nepse_change !== undefined) RATES.nepseChange = j.nepse_change;
  renderBoard();
}).catch(() => { /* file:// or offline: embedded snapshot stands */ });

/* ---- Gold & currency calculators ---- */
$("gold-go").addEventListener("click", () => {
  const w = parseFloat($("gold-weight").value);
  if (!(w >= 0)) { $("gold-result").textContent = "Enter a valid weight."; return; }
  const tola = $("gold-unit").value === "tola" ? w : w / 11.66;
  $("gold-result").innerHTML = "<b>" + npr(tola * RATES.goldTola) + "</b> for " + num(w) + " " + $("gold-unit").value +
    " of hallmark gold (" + num(tola) + " tola × " + npr(RATES.goldTola) + "). Making charges and tax are extra — ask the jeweller.";
});
$("fx-go").addEventListener("click", () => {
  const a = parseFloat($("fx-amount").value);
  if (!(a >= 0)) { $("fx-result").textContent = "Enter a valid amount."; return; }
  if ($("fx-dir").value === "usd-npr")
    $("fx-result").innerHTML = "<b>" + npr(a * RATES.usdSell) + "</b> — USD " + num(a) + " × NPR " + RATES.usdSell + " (sell rate, 9 Dec 2026).";
  else
    $("fx-result").innerHTML = "<b>USD " + num(a / RATES.usdSell) + "</b> — NPR " + num(a) + " ÷ NPR " + RATES.usdSell + " (sell rate, 9 Dec 2026). Banks add their own margin.";
});

/* ---- Grocery list ---- */
const groceries = [];
function renderGroceries() {
  const tb = document.querySelector("#g-table tbody");
  tb.innerHTML = groceries.length ? groceries.map(g =>
    `<tr><td>${g.name}</td><td class="num">${npr(g.price)}</td><td class="num">${num(g.kg)}</td><td class="num">${npr(g.price * g.kg)}</td></tr>`).join("")
    : `<tr><td colspan="4" class="small">No items yet.</td></tr>`;
  $("g-total").innerHTML = "<b>Total: " + npr(groceries.reduce((s, g) => s + g.price * g.kg, 0)) + "</b>";
}
$("g-add").addEventListener("click", () => {
  const name = $("g-name").value.trim() || "Item";
  const price = parseFloat($("g-price").value), kg = parseFloat($("g-kg").value);
  if (!(price >= 0) || !(kg > 0)) { $("g-total").textContent = "Enter a price per kg and a quantity above 0."; return; }
  groceries.push({ name, price, kg }); renderGroceries();
  $("g-name").value = ""; $("g-price").value = ""; $("g-kg").value = ""; $("g-name").focus();
});
$("g-clear").addEventListener("click", () => { groceries.length = 0; renderGroceries(); });

/* ---- BS <-> AD converter ---- */
$("bs-go").addEventListener("click", () => {
  const b = parseBs($("bs-in").value);
  if (!b) { $("bs-out").textContent = "Write a valid BS date like 2083-08-24."; return; }
  const ad = bsToAd(b.year, b.month, b.day);
  $("bs-out").textContent = ad ? `${b.year}-${String(b.month).padStart(2, "0")}-${String(b.day).padStart(2, "0")} BS = ${fmtAd(ad)} AD`
    : "That BS date is out of range (BS 2000–2090) or invalid for that month.";
});
$("ad-go").addEventListener("click", () => {
  const v = $("ad-in").value;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) { $("ad-out").textContent = "Pick a valid AD date."; return; }
  const bs = adToBs(new Date(v + "T00:00:00Z"));
  $("ad-out").textContent = bs ? `${v} AD = ${bs.year}-${String(bs.month).padStart(2, "0")}-${String(bs.day).padStart(2, "0")} BS (${fmtBs(bs)})`
    : "That AD date is outside the BS table range (BS 2000–2090).";
});

/* ---- Checklist ticking ---- */
document.querySelectorAll(".checklist li").forEach(li => {
  li.style.cursor = "pointer";
  li.addEventListener("click", () => li.classList.toggle("done"));
});

/* ---- Health checkers ---- */
$("bmi-go").addEventListener("click", () => {
  const h = parseFloat($("bmi-h").value) / 100, w = parseFloat($("bmi-w").value);
  if (!(h > 0) || !(w > 0)) { $("bmi-result").textContent = "Enter a valid height and weight."; return; }
  const bmi = w / (h * h);
  const cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy weight" : bmi < 30 ? "Overweight" : "Obese";
  $("bmi-result").innerHTML = "<b>BMI " + bmi.toFixed(1) + " — " + cat + "</b> (WHO bands). Information only, not a diagnosis.";
});
$("bp-go").addEventListener("click", () => {
  const s = +$("bp-sys").value, d = +$("bp-dia").value;
  if (!(s > 0) || !(d > 0)) { $("bp-result").textContent = "Enter both numbers."; return; }
  let cat;
  if (s >= 180 || d >= 120) cat = "Hypertensive crisis — seek urgent care";
  else if (s >= 140 || d >= 90) cat = "Stage 2 hypertension";
  else if (s >= 130 || d >= 80) cat = "Stage 1 hypertension";
  else if (s >= 120) cat = "Elevated";
  else cat = "Normal";
  $("bp-result").innerHTML = "<b>" + s + "/" + d + " — " + cat + "</b> (ACC/AHA bands). One reading is not a diagnosis.";
});
$("fr-go").addEventListener("click", () => {
  const score = [...document.querySelectorAll(".fr:checked")].reduce((s, c) => s + (+c.value), 0);
  const band = score <= 6 ? "Low risk" : score <= 11 ? "Slightly raised risk" : score <= 14 ? "Moderate risk" : "High risk — talk to a health worker about a blood-sugar test";
  $("fr-result").innerHTML = "<b>Score " + score + " — " + band + ".</b> Screening aid only, not a diagnosis.";
});

/* ---- Padhai calculator ---- */
const COURSES = {
  plus2: { sem: 4, years: 2, note: "2 years (Class 11–12) under NEB. Bridge-course rank after SEE decides the best colleges' scholarships." },
  be: { sem: 8, years: 4, note: "4 years / 8 semesters. IOE (TU) entrance is the most competitive; PU, KU and others run their own entrances." },
  bba: { sem: 8, years: 4, note: "4 years / 8 semesters under TU, PU, KU and foreign-affiliated colleges. Costs vary widely by affiliation." },
  mbbs: { sem: 11, years: 5.5, note: "5.5 years including internship. Entry through the Medical Education Commission (MEC) common entrance — one exam decides merit seats across colleges." },
  bds: { sem: 11, years: 5.5, note: "5.5 years including internship, also through the MEC common entrance exam." }
};
function courseNote() { $("course-note").textContent = COURSES[$("course").value].note; }
$("course").addEventListener("change", () => { $("pad-sem").value = COURSES[$("course").value].sem; courseNote(); });
$("pad-go").addEventListener("click", () => {
  const c = COURSES[$("course").value];
  const tuition = parseFloat($("pad-tuition").value) || 0, sem = parseFloat($("pad-sem").value) || 0;
  const adm = parseFloat($("pad-admission").value) || 0;
  const monthly = (parseFloat($("pad-hostel").value) || 0) + (parseFloat($("pad-other").value) || 0);
  const months = Math.round(c.years * 12);
  const total = tuition * sem + adm + monthly * months;
  $("pad-result").innerHTML = "<b>Estimated total: " + npr(total) + "</b><br>Tuition " + npr(tuition * sem) + " (" + sem + " semesters) + one-time " + npr(adm) +
    " + living " + npr(monthly * months) + " (" + npr(monthly) + "/month × " + months + " months). " +
    "Compare this with the college's written fee structure — and ask what a scholarship would actually cover.";
});
courseNote();

/* ---- Nepali tools ---- */
$("land-go").addEventListener("click", () => {
  const r = parseFloat($("land-r").value) || 0, a = parseFloat($("land-a").value) || 0;
  const p = parseFloat($("land-p").value) || 0, d = parseFloat($("land-d").value) || 0;
  const sqft = r * 5476 + a * 342.25 + p * 85.56 + d * 21.39;
  $("land-result").innerHTML = "<b>" + num(sqft) + " sq ft</b> (" + num(sqft / 5476) + " ropani).";
});
$("land-back").addEventListener("click", () => {
  const sqft = parseFloat($("land-sqft").value);
  if (!(sqft >= 0)) { $("land-result2").textContent = "Enter square feet."; return; }
  const rop = Math.floor(sqft / 5476); let rem = sqft - rop * 5476;
  const aana = Math.floor(rem / 342.25); rem -= aana * 342.25;
  const paisa = Math.floor(rem / 85.56); rem -= paisa * 85.56;
  const daam = rem / 21.39;
  $("land-result2").innerHTML = "<b>" + rop + " ropani, " + aana + " aana, " + paisa + " paisa, " + daam.toFixed(1) + " daam</b>";
});
$("emi-go").addEventListener("click", () => {
  const P = parseFloat($("emi-p").value), annual = parseFloat($("emi-r").value), yrs = parseFloat($("emi-y").value);
  if (!(P > 0) || !(annual >= 0) || !(yrs > 0)) { $("emi-result").textContent = "Enter a loan amount, rate and years."; return; }
  const r = annual / 1200, n = Math.round(yrs * 12);
  const emi = r === 0 ? P / n : P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  $("emi-result").innerHTML = "<b>EMI: " + npr(emi) + " / month</b><br>Total paid " + npr(emi * n) + " · interest " + npr(emi * n - P) + " over " + n + " months.";
});
function vatCalc(add) {
  const a = parseFloat($("vat-amt").value);
  if (!(a >= 0)) { $("vat-result").textContent = "Enter an amount."; return; }
  if (add) $("vat-result").innerHTML = "<b>" + npr(a * 1.13) + "</b> — " + npr(a) + " + 13% VAT (" + npr(a * 0.13) + ").";
  else $("vat-result").innerHTML = "<b>" + npr(a / 1.13) + "</b> — " + npr(a) + " includes 13% VAT; VAT part is " + npr(a - a / 1.13) + ".";
}
$("vat-add").addEventListener("click", () => vatCalc(true));
$("vat-remove").addEventListener("click", () => vatCalc(false));
const TAX_SINGLE = [[500000, 0.01], [700000, 0.10], [1000000, 0.20], [2000000, 0.30], [5000000, 0.36], [Infinity, 0.39]];
const TAX_COUPLE = [[600000, 0.01], [800000, 0.10], [1100000, 0.20], [2000000, 0.30], [5000000, 0.36], [Infinity, 0.39]];
$("tax-go").addEventListener("click", () => {
  const income = parseFloat($("tax-income").value);
  if (!(income >= 0)) { $("tax-result").textContent = "Enter an annual income."; return; }
  const slabs = $("tax-status").value === "couple" ? TAX_COUPLE : TAX_SINGLE;
  let tax = 0, prev = 0;
  for (const [upTo, rate] of slabs) {
    if (income <= prev) break;
    tax += (Math.min(income, upTo) - prev) * rate; prev = upTo;
  }
  $("tax-result").innerHTML = "<b>Estimated tax: " + npr(tax) + " / year</b> (" + (income ? (tax / income * 100).toFixed(1) : "0") +
    "% effective, FY 2082/83, " + $("tax-status").value + "). Estimate only — deductions and rebates change the real figure; confirm with the Inland Revenue Department.";
});
$("gw-go").addEventListener("click", () => {
  const v = parseFloat($("gw-val").value);
  if (!(v >= 0)) { $("gw-result").textContent = "Enter a weight."; return; }
  if ($("gw-unit").value === "tola")
    $("gw-result").innerHTML = "<b>" + num(v * 11.66) + " g</b> — " + num(v) + " tola. Value at today's hallmark rate: " + npr(v * RATES.goldTola) + ".";
  else
    $("gw-result").innerHTML = "<b>" + num(v / 11.66) + " tola</b> — " + num(v) + " g. Value at today's hallmark rate: " + npr(v / 11.66 * RATES.goldTola) + ".";
});

/* ---- Holidays: fixed BS-date public holidays, AD computed by the converter ---- */
const HOLIDAYS = [
  { name: "Nepali New Year · नयाँ वर्ष", bs: [2083, 1, 1] },
  { name: "Republic Day · गणतन्त्र दिवस", bs: [2083, 2, 15] },
  { name: "Prithvi Jayanti · पृथ्वी जयन्ती", bs: [2083, 9, 27] },
  { name: "Maghe Sankranti · माघे सङ्क्रान्ति", bs: [2083, 10, 1] },
  { name: "Martyrs' Day · सहिद दिवस", bs: [2083, 10, 16] },
  { name: "Democracy Day · प्रजातन्त्र दिवस", bs: [2083, 11, 7] },
  { name: "Nepali New Year · नयाँ वर्ष", bs: [2084, 1, 1] },
  { name: "Republic Day · गणतन्त्र दिवस", bs: [2084, 2, 15] },
  { name: "Prithvi Jayanti · पृथ्वी जयन्ती", bs: [2084, 9, 27] },
  { name: "Maghe Sankranti · माघे सङ्क्रान्ति", bs: [2084, 10, 1] },
  { name: "Martyrs' Day · सहिद दिवस", bs: [2084, 10, 16] },
  { name: "Democracy Day · प्रजातन्त्र दिवस", bs: [2084, 11, 7] }
];
$("holiday-list").innerHTML = HOLIDAYS.map(h => {
  const ad = bsToAd(h.bs[0], h.bs[1], h.bs[2]);
  const bsStr = h.bs[0] + "-" + String(h.bs[1]).padStart(2, "0") + "-" + String(h.bs[2]).padStart(2, "0") +
    " (" + h.bs[2] + " " + BS_MONTHS_EN[h.bs[1] - 1] + " " + h.bs[0] + ")";
  return `<tr><td><strong>${h.name}</strong></td><td class="num">${bsStr}</td><td class="num">${ad ? fmtAd(ad) : "—"}</td></tr>`;
}).join("");

renderBoard();
renderGroceries();

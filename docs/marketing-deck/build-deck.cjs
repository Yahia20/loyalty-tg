/**
 * Builds "برنامج نقاط ترفل جيت — عرض تعريفي لفريق التسويق" (Arabic, RTL).
 *
 * Every business rule quoted in the deck comes from the app itself:
 *   src/config.ts        earn rate, minimum redemption, per-booking cap
 *   src/components/Terms.tsx  the published Arabic program terms
 *
 * Run:  node docs/marketing-deck/build-deck.cjs
 * Out:  docs/marketing-deck/travel-gate-loyalty-marketing.pptx
 */
const path = require('path')
const fs = require('fs')
const PptxGenJS = require('pptxgenjs')

// ── Palette: taken from the app's design tokens (src/index.css) ──────────
const C = {
  navy: '152530',
  ink: '1A2B33',
  teal: '2FB89E',
  tealDeep: '1E7A69',
  tealSoft: 'E7F7F3',
  tealSoft2: 'F2FBF9',
  orange: 'E8825C',
  orangeDeep: 'B85B33',
  orangeSoft: 'FCEFE8',
  page: 'EEF3F1',
  card: 'FFFFFF',
  border: 'DCE5E1',
  borderTeal: 'BFE8DE',
  borderOrange: 'F2CDBB',
  muted: '5B6E75',
  white: 'FFFFFF',
}

const F = 'Arial'
const W = 13.3
const H = 7.5
const M = 0.6 // page margin
const CW = W - M * 2 // content width

const pptx = new PptxGenJS()
pptx.layout = 'LAYOUT_WIDE'
pptx.rtlMode = true
pptx.author = 'Travel Gate'
pptx.company = 'ترفل جيت للسفر والسياحة'
pptx.title = 'برنامج نقاط ترفل جيت — عرض تعريفي لفريق التسويق'

/** Fresh text options every call (pptxgenjs mutates option objects in place). */
const txt = (o = {}) => Object.assign({ fontFace: F, rtlMode: true, align: 'right', color: C.ink }, o)

/** Light content slide with a title. */
function slide(title, kicker) {
  const s = pptx.addSlide()
  s.background = { color: C.page }
  if (kicker) {
    s.addText(kicker, txt({
      x: M, y: 0.42, w: CW, h: 0.3,
      fontSize: 13, bold: true, color: C.tealDeep, charSpacing: 1, margin: 0,
    }))
    s.addText(title, txt({ x: M, y: 0.72, w: CW, h: 0.72, fontSize: 34, bold: true, margin: 0 }))
  } else {
    s.addText(title, txt({ x: M, y: 0.55, w: CW, h: 0.8, fontSize: 34, bold: true, margin: 0 }))
  }
  return s
}

/** Rounded card. Returns nothing — draw text on top yourself. */
function card(s, x, y, w, h, opts = {}) {
  s.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    rectRadius: 0.12,
    fill: { color: opts.fill || C.card },
    line: { color: opts.line || C.border, width: 1 },
    shadow: opts.flat ? undefined : { type: 'outer', angle: 90, blur: 6, offset: 1, opacity: 0.06, color: '152530' },
  })
}

/** Number/glyph badge in a filled circle. */
function badge(s, x, y, d, label, opts = {}) {
  s.addShape(pptx.ShapeType.ellipse, {
    x, y, w: d, h: d,
    fill: { color: opts.fill || C.teal },
    line: { color: opts.fill || C.teal, width: 1 },
  })
  s.addText(label, txt({
    x, y, w: d, h: d,
    align: 'center', valign: 'middle', margin: 0,
    fontSize: opts.fontSize || 16, bold: true, color: opts.color || C.white, rtlMode: false,
  }))
}

// ═════════════════════════════════════════════════════════════════════════
// 1 — Title
// ═════════════════════════════════════════════════════════════════════════
{
  const s = pptx.addSlide()
  s.background = { color: C.navy }

  s.addShape(pptx.ShapeType.ellipse, {
    x: -1.6, y: -2.2, w: 6.2, h: 6.2, fill: { color: C.tealDeep, transparency: 72 }, line: { color: C.tealDeep, transparency: 100 },
  })
  s.addShape(pptx.ShapeType.ellipse, {
    x: -0.5, y: 3.9, w: 3.4, h: 3.4, fill: { color: C.teal, transparency: 86 }, line: { color: C.teal, transparency: 100 },
  })

  const logo = path.join(__dirname, '..', '..', 'public', 'logo.png')
  if (fs.existsSync(logo)) s.addImage({ path: logo, x: W - M - 1.5, y: 0.55, w: 1.5, h: 1.5 })

  s.addText('برنامج نقاط ترفل جيت', txt({
    x: 4.6, y: 2.35, w: W - 4.6 - M, h: 0.95, fontSize: 46, bold: true, color: C.white, margin: 0,
  }))
  s.addText('عرض تعريفي لفريق التسويق', txt({
    x: 4.6, y: 3.35, w: W - 4.6 - M, h: 0.55, fontSize: 22, color: C.teal, margin: 0,
  }))
  s.addText('برنامج ولاء العملاء — ترفل جيت للسفر والسياحة', txt({
    x: 4.6, y: 4.0, w: W - 4.6 - M, h: 0.4, fontSize: 14, color: 'A9BDC2', margin: 0,
  }))

  const facts = ['3 نقاط لكل 100 ريال', '1 نقطة = 1 ريال', 'صلاحية 24 شهراً']
  facts.forEach((f, i) => {
    const w = 2.55
    const x = W - M - w - i * (w + 0.22)
    s.addShape(pptx.ShapeType.roundRect, {
      x, y: 5.55, w, h: 0.62, rectRadius: 0.31,
      fill: { color: C.white, transparency: 88 }, line: { color: C.teal, width: 1 },
    })
    s.addText(f, txt({ x, y: 5.55, w, h: 0.62, align: 'center', valign: 'middle', fontSize: 13, bold: true, color: C.white, margin: 0 }))
  })

  s.addNotes('مقدمة: البرنامج اتبنى كأداة داخلية لفريق المبيعات، والهدف من العرض ده إن التسويق يفهم القواعد بدقة قبل ما يكتب أي رسالة للعميل.')
}

// ═════════════════════════════════════════════════════════════════════════
// 2 — Why a loyalty program
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('ليه عملنا برنامج ولاء؟', 'الهدف')
  const items = [
    ['↻', 'يزوّد تكرار الحجز', 'العميل عنده رصيد حقيقي مستنيه عندنا، فالرحلة الجاية بيرجع لنا مش للمنافس.'],
    ['↓', 'يخفّض تكلفة الاكتساب', 'مكافأة 3% لعميل عندنا أرخص بكتير من إعلان يجيب عميل جديد من الصفر.'],
    ['☰', 'يبني قاعدة بيانات', 'كل عميل مسجّل بالاسم والجوال والإيميل — قناة تسويق مباشرة نملكها.'],
    ['↑', 'يرفع قيمة الحجز', 'كل ما قيمة الباقة تزيد، النقاط تزيد — حافز طبيعي للترقية والإضافات.'],
  ]
  const cw = (CW - 0.35) / 2
  const ch = 2.3
  items.forEach((it, i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = W - M - cw - col * (cw + 0.35)
    const y = 1.85 + row * (ch + 0.35)
    card(s, x, y, cw, ch)
    badge(s, x + cw - 0.35 - 0.62, y + 0.38, 0.62, it[0], { fontSize: 22 })
    s.addText(it[1], txt({ x: x + 0.35, y: y + 0.42, w: cw - 1.55, h: 0.45, fontSize: 19, bold: true, margin: 0 }))
    s.addText(it[2], txt({ x: x + 0.35, y: y + 1.05, w: cw - 0.7, h: 1.05, fontSize: 14, color: C.muted, margin: 0, lineSpacingMultiple: 1.25 }))
  })
  s.addNotes('النقطة الرابعة مهمة للتسويق: النقاط بتتحسب على قيمة الحجز، فأي ترقية للباقة بتزود المكافأة.')
}

// ═════════════════════════════════════════════════════════════════════════
// 3 — The program in four numbers
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('البرنامج في أربعة أرقام', 'الخلاصة')
  const stats = [
    ['3%', 'نسبة الكسب', '3 نقاط لكل 100 ريال من قيمة الحجز'],
    ['1 : 1', 'قيمة النقطة', 'كل نقطة = 1 ريال سعودي عند الاستبدال'],
    ['100', 'الحد الأدنى', 'أقل عدد نقاط يقدر العميل يستبدله'],
    ['24', 'شهراً صلاحية', 'من آخر نشاط — وأي عملية بتجدّدها'],
  ]
  const cw = (CW - 3 * 0.28) / 4
  stats.forEach((st, i) => {
    const x = W - M - cw - i * (cw + 0.28)
    card(s, x, 1.95, cw, 3.95, { fill: i === 0 ? C.tealSoft : C.card, line: i === 0 ? C.borderTeal : C.border })
    s.addText(st[0], txt({
      x, y: 2.6, w: cw, h: 1.1, align: 'center', fontSize: 54, bold: true,
      color: i === 0 ? C.tealDeep : C.teal, margin: 0, rtlMode: false,
    }))
    s.addText(st[1], txt({ x, y: 3.8, w: cw, h: 0.4, align: 'center', fontSize: 17, bold: true, margin: 0 }))
    s.addText(st[2], txt({ x: x + 0.25, y: 4.35, w: cw - 0.5, h: 1.2, align: 'center', fontSize: 13, color: C.muted, margin: 0, lineSpacingMultiple: 1.25 }))
  })
  s.addText('عملياً: البرنامج كاش باك 3% على الباقات والفنادق والبرامج السياحية، يُصرف على حجز قادم.', txt({
    x: M, y: 6.2, w: CW, h: 0.5, fontSize: 15, bold: true, color: C.tealDeep, align: 'center', margin: 0,
  }))
  s.addNotes('لو الرسالة الإعلانية محتاجة جملة واحدة، الجملة دي هي الأقرب — بس لازم تتقال مع استثناء الطيران.')
}

// ═════════════════════════════════════════════════════════════════════════
// 4 — Eligible products
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('إيه اللي يكسب نقاط؟', 'المنتجات المؤهلة')
  const yes = [['الباقات السياحية', 'باقة كاملة (طيران + إقامة + برنامج)'], ['حجوزات الفنادق', 'الإقامة المحجوزة عبر ترفل جيت'], ['البرامج السياحية', 'الجولات والبرامج الأرضية']]
  const cw = (CW - 2 * 0.3) / 3
  yes.forEach((it, i) => {
    const x = W - M - cw - i * (cw + 0.3)
    card(s, x, 1.85, cw, 2.15, { fill: C.tealSoft2, line: C.borderTeal })
    badge(s, x + cw - 0.3 - 0.5, 2.12, 0.5, '✓', { fontSize: 18 })
    s.addText(it[0], txt({ x: x + 0.3, y: 2.15, w: cw - 1.35, h: 0.45, fontSize: 18, bold: true, color: C.tealDeep, margin: 0 }))
    s.addText(it[1], txt({ x: x + 0.3, y: 2.8, w: cw - 0.6, h: 0.9, fontSize: 13, color: C.muted, margin: 0, lineSpacingMultiple: 1.2 }))
  })

  card(s, M, 4.35, CW, 1.6, { fill: C.orangeSoft, line: C.borderOrange })
  badge(s, W - M - 0.35 - 0.55, 4.87, 0.55, '✕', { fill: C.orange, fontSize: 20 })
  s.addText('رحلات الطيران لا تكسب أي نقاط', txt({ x: M + 0.35, y: 4.66, w: CW - 1.55, h: 0.45, fontSize: 20, bold: true, color: C.orangeDeep, margin: 0 }))
  s.addText('تذكرة الطيران المستقلة خارج البرنامج تماماً — لازم يتقال بوضوح في أي إعلان أو رد على عميل.', txt({
    x: M + 0.35, y: 5.22, w: CW - 1.55, h: 0.45, fontSize: 14, color: C.orangeDeep, margin: 0,
  }))

  s.addText('النقاط تُحتسب على قيمة الحجز قبل الضرائب والرسوم، وباستثناء الإضافات وضريبة المدينة وضريبة القيمة المضافة.', txt({
    x: M, y: 6.2, w: CW, h: 0.5, fontSize: 14, color: C.muted, align: 'center', margin: 0,
  }))
  s.addNotes('السؤال المتكرر: باقة فيها طيران — تكسب؟ نعم، الباقة ككل منتج مؤهل. اللي مايكسبش هو حجز الطيران المستقل.')
}

// ═════════════════════════════════════════════════════════════════════════
// 5 — Worked examples
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('كيف تُحتسب النقاط؟', 'أمثلة')
  s.addText('كل 100 ريال من قيمة الحجز تساوي 3 نقاط', txt({
    x: M, y: 1.8, w: CW, h: 0.45, fontSize: 18, bold: true, color: C.tealDeep, align: 'center', margin: 0,
  }))

  // Columns are listed left-to-right; reversed so the RTL reader meets
  // "قيمة الحجز" first on the right.
  const head = ['قيمتها عند الاستبدال', 'النقاط المكتسبة', 'قيمة الحجز (ر.س)']
  const rows = [
    ['90 ر.س', '90 نقطة', '3,000'],
    ['240 ر.س', '240 نقطة', '8,000'],
    ['450 ر.س', '450 نقطة', '15,000'],
    ['1,200 ر.س', '1,200 نقطة', '40,000'],
  ]
  const tbl = [
    head.map((h) => ({ text: h, options: { bold: true, color: C.white, fill: { color: C.tealDeep }, align: 'center', fontFace: F, rtlMode: true } })),
    ...rows.map((r, i) =>
      r.map((cell, j) => ({
        text: cell,
        options: {
          align: 'center', fontFace: F, rtlMode: true,
          bold: j === 1,
          color: j === 1 ? C.tealDeep : C.ink,
          fill: { color: i % 2 ? C.tealSoft2 : C.white },
        },
      })),
    ),
  ]
  s.addTable(tbl, {
    x: M + 0.15, y: 2.45, w: CW - 0.3, colW: [(CW - 0.3) / 3, (CW - 0.3) / 3, (CW - 0.3) / 3],
    rowH: 0.5, fontSize: 15, valign: 'middle',
    border: { type: 'solid', color: C.border, pt: 1 },
  })

  card(s, M + 0.15, 5.3, CW - 0.3, 1.3, { fill: C.orangeSoft, line: C.borderOrange })
  s.addText('الحد الأقصى 10,000 نقطة لكل حجز', txt({ x: M + 0.5, y: 5.48, w: CW - 1.0, h: 0.4, fontSize: 17, bold: true, color: C.orangeDeep, margin: 0 }))
  s.addText('يعني أي حجز تتخطى قيمته 333,333 ريال بيقف عند 10,000 نقطة — حالة نادرة لكن لازم الفريق يعرفها.', txt({
    x: M + 0.5, y: 5.95, w: CW - 1.0, h: 0.45, fontSize: 14, color: C.orangeDeep, margin: 0,
  }))
  s.addNotes('الأمثلة دي جاهزة للاستخدام في الإعلانات والسوشيال — كلها متوافقة مع القاعدة المطبقة في النظام.')
}

// ═════════════════════════════════════════════════════════════════════════
// 6 — Customer journey
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('رحلة العميل من التسجيل للاستبدال', 'الرحلة')
  const steps = [
    ['التسجيل', 'المبيعات تسجّل العميل بالاسم ورقم الجوال — ويستلم رمز دخول خاص به.'],
    ['الحجز', 'العميل يحجز باقة أو فندق أو برنامج سياحي.'],
    ['إضافة النقاط', 'المبيعات تسجّل العملية بمرجع الحجز وقيمته فتُضاف النقاط فوراً.'],
    ['الرصيد', 'الرصيد وتاريخ انتهائه يظهران في ملف العميل بشكل واضح.'],
    ['الاستبدال', 'العميل يخصم نقاطه من قيمة حجز جديد، ابتداءً من 100 نقطة.'],
  ]
  const cw = (CW - 4 * 0.22) / 5
  steps.forEach((st, i) => {
    const x = W - M - cw - i * (cw + 0.22)
    card(s, x, 2.25, cw, 3.5, { fill: i === 4 ? C.tealSoft : C.card, line: i === 4 ? C.borderTeal : C.border })
    badge(s, x + cw / 2 - 0.29, 1.97, 0.58, String(i + 1), { fill: i === 4 ? C.tealDeep : C.teal, fontSize: 18 })
    s.addText(st[0], txt({ x, y: 2.78, w: cw, h: 0.4, align: 'center', fontSize: 17, bold: true, margin: 0 }))
    s.addText(st[1], txt({ x: x + 0.22, y: 3.3, w: cw - 0.44, h: 2.25, fontSize: 13, color: C.muted, margin: 0, valign: 'middle', lineSpacingMultiple: 1.25 }))
  })
  s.addText('كل عملية كسب أو استبدال تتم داخل النظام وتظهر مباشرة في سجل العميل وفي لوحة التحكم.', txt({
    x: M, y: 6.1, w: CW, h: 0.45, fontSize: 14, color: C.muted, align: 'center', margin: 0,
  }))
  s.addNotes('التسجيل مسؤولية فريق المبيعات — التسويق دوره يوصّل للعميل إنه لازم يطلب التسجيل عند الحجز.')
}

// ═════════════════════════════════════════════════════════════════════════
// 7 — Redemption rules
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('قواعد الاستبدال', 'الاستبدال')
  const rules = [
    ['1', 'نقطة = ريال', 'النقاط تُخصم من قيمة الحجز الجديد بقيمة ريال لكل نقطة.'],
    ['2', 'الحد الأدنى 100 نقطة', 'أقل من كده مايقدرش يستبدل — يعني حجز بـ 3,400 ريال تقريباً.'],
    ['3', 'الحجز المدفوع بالنقاط لا يكسب نقاطاً', 'مافيش كسب مزدوج على نفس العملية.'],
    ['4', 'عرض واحد فقط', 'النقاط لا تُدمج مع أي عرض آخر أو كود خصم.'],
    ['5', 'الدفع المباشر فقط', 'لا تشمل الدفع في مكان الإقامة، ولا خيار الدفع لاحقاً، ولا باقات العطلات.'],
  ]
  const rh = 0.82
  rules.forEach((r, i) => {
    const y = 1.85 + i * (rh + 0.17)
    card(s, M, y, CW, rh, { flat: true, fill: i % 2 ? C.card : C.tealSoft2 })
    badge(s, W - M - 0.28 - 0.46, y + (rh - 0.46) / 2, 0.46, r[0], { fontSize: 15 })
    s.addText(r[1], txt({ x: W - M - 5.4, y: y + 0.14, w: 4.5, h: 0.5, fontSize: 16, bold: true, margin: 0, valign: 'middle' }))
    s.addText(r[2], txt({ x: M + 0.3, y: y + 0.14, w: CW - 6.0, h: 0.5, fontSize: 14, color: C.muted, margin: 0, valign: 'middle' }))
  })
  s.addNotes('القاعدة رقم 4 و 5 مصدرها الشروط والأحكام المنشورة — ممنوع أي إعلان يوحي بجمع النقاط مع كود خصم.')
}

// ═════════════════════════════════════════════════════════════════════════
// 8 — Expiry
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('صلاحية النقاط — فرصة تسويقية', 'الصلاحية')

  card(s, M, 1.8, CW, 2.0, { fill: C.tealSoft, line: C.borderTeal })
  s.addText('24 شهراً من آخر نشاط', txt({ x: M + 0.4, y: 2.15, w: CW - 0.8, h: 0.55, fontSize: 26, bold: true, color: C.tealDeep, margin: 0 }))
  s.addText('وأي عملية كسب أو استبدال تُجدّد صلاحية كامل الرصيد 24 شهراً جديدة — مش النقاط الجديدة بس.', txt({
    x: M + 0.4, y: 2.85, w: CW - 0.8, h: 0.75, fontSize: 15, color: C.tealDeep, margin: 0, lineSpacingMultiple: 1.25,
  }))

  const line = [
    ['حجز في يناير 2026', 'الرصيد صالح حتى يناير 2028'],
    ['استبدال في يونيو 2027', 'الصلاحية تتجدّد حتى يونيو 2029'],
    ['بدون أي نشاط', 'الرصيد ينتهي بالكامل'],
  ]
  const cw = (CW - 2 * 0.3) / 3
  line.forEach((l, i) => {
    const x = W - M - cw - i * (cw + 0.3)
    card(s, x, 4.2, cw, 1.75, { fill: i === 2 ? C.orangeSoft : C.card, line: i === 2 ? C.borderOrange : C.border })
    s.addText(l[0], txt({ x: x + 0.28, y: 4.5, w: cw - 0.56, h: 0.4, fontSize: 15, bold: true, color: i === 2 ? C.orangeDeep : C.ink, margin: 0 }))
    s.addText(l[1], txt({ x: x + 0.28, y: 5.0, w: cw - 0.56, h: 0.6, fontSize: 13, color: i === 2 ? C.orangeDeep : C.muted, margin: 0 }))
  })

  s.addText('الفرصة: حملة تذكير دورية بالأرصدة القريبة من الانتهاء — سبب طبيعي للتواصل، ومحفّز مباشر لحجز جديد.', txt({
    x: M, y: 6.25, w: CW, h: 0.5, fontSize: 15, bold: true, color: C.tealDeep, align: 'center', margin: 0,
  }))
  s.addNotes('الأرصدة وتواريخ الانتهاء متاحة في صفحة العملاء داخل النظام — منها نطلع قائمة الحملة.')
}

// ═════════════════════════════════════════════════════════════════════════
// 9 — All rules in one table
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('كل القواعد في جدول واحد', 'مرجع سريع')
  const rows = [
    ['قيمة النقطة', '1 نقطة = 1 ريال سعودي عند الاستبدال'],
    ['نسبة الكسب', '3 نقاط لكل 100 ريال (3%)'],
    ['المنتجات المؤهلة', 'الباقات والفنادق والبرامج السياحية فقط'],
    ['غير مؤهل', 'رحلات الطيران لا تكسب أي نقاط'],
    ['أساس الاحتساب', 'قيمة الحجز قبل الضرائب والرسوم والإضافات'],
    ['الحد الأدنى للاستبدال', '100 نقطة'],
    ['الحد الأقصى للكسب', '10,000 نقطة لكل حجز'],
    ['الصلاحية', '24 شهراً من آخر نشاط، وأي عملية تجدّد كامل الرصيد'],
    ['التوثيق', 'كل عملية تُسجَّل برقمَي Bitrix ID و Trax ID — إلزامي'],
  ]
  // Rule column first (leftmost) so the label column lands on the right,
  // where an RTL reader starts.
  const tbl = [
    [
      { text: 'القاعدة', options: { bold: true, color: C.white, fill: { color: C.navy }, fontFace: F, rtlMode: true, align: 'right' } },
      { text: 'البند', options: { bold: true, color: C.white, fill: { color: C.navy }, fontFace: F, rtlMode: true, align: 'right' } },
    ],
    ...rows.map((r, i) => [
      { text: r[1], options: { fontFace: F, rtlMode: true, align: 'right', color: C.ink, fill: { color: i % 2 ? C.tealSoft2 : C.white } } },
      { text: r[0], options: { bold: true, fontFace: F, rtlMode: true, align: 'right', color: C.tealDeep, fill: { color: i % 2 ? C.tealSoft2 : C.white } } },
    ]),
  ]
  s.addTable(tbl, {
    x: M, y: 1.8, w: CW, colW: [CW - 3.4, 3.4],
    rowH: 0.47, fontSize: 14, valign: 'middle',
    border: { type: 'solid', color: C.border, pt: 1 },
    margin: [0.05, 0.14, 0.05, 0.14],
  })
  s.addNotes('الشريحة دي هي المرجع اللي يترد بيه على أي سؤال داخلي — مطابقة لصفحة الشروط والأحكام في النظام.')
}

// ═════════════════════════════════════════════════════════════════════════
// 10 — The internal tool
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('الأداة الداخلية اللي بتشغّل البرنامج', 'النظام')
  const screens = [
    ['لوحة التحكم', 'مؤشرات البرنامج وأحدث العمليات في مكان واحد'],
    ['العملاء', 'جدول بحث وترتيب بكل العملاء وأرصدتهم'],
    ['ملف العميل', 'الرصيد والقيمة وتاريخ الانتهاء وسجل العمليات كامل'],
    ['تسجيل عميل', 'الاسم + جوال سعودي مُتحقق منه + إيميل اختياري'],
    ['إضافة نقاط', 'مرجع الحجز وقيمته ونوع المنتج مع معاينة فورية للنقاط'],
    ['استبدال نقاط', 'خصم النقاط مع التحقق من الرصيد والحد الأدنى'],
  ]
  const cw = (CW - 2 * 0.3) / 3
  const ch = 1.95
  screens.forEach((sc, i) => {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = W - M - cw - col * (cw + 0.3)
    const y = 1.85 + row * (ch + 0.3)
    card(s, x, y, cw, ch)
    s.addText(sc[0], txt({ x: x + 0.28, y: y + 0.3, w: cw - 0.56, h: 0.4, fontSize: 17, bold: true, color: C.tealDeep, margin: 0 }))
    s.addText(sc[1], txt({ x: x + 0.28, y: y + 0.85, w: cw - 0.56, h: 0.85, fontSize: 13, color: C.muted, margin: 0, lineSpacingMultiple: 1.2 }))
  })
  s.addText('الواجهة عربية بالكامل مع تبديل للإنجليزية بضغطة واحدة، وكل عملية تُسجَّل بتاريخها ورصيد العميل بعدها.', txt({
    x: M, y: 6.35, w: CW, h: 0.5, fontSize: 14, color: C.muted, align: 'center', margin: 0,
  }))
  s.addNotes('التسويق مايستخدمش الأداة يومياً، لكن منها تطلع أرقام التقارير والقوائم المستهدفة.')
}

// ═════════════════════════════════════════════════════════════════════════
// 11 — KPIs
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('الأرقام اللي بنقيس بيها النجاح', 'المؤشرات')
  const kpis = [
    ['العملاء المسجّلون', 'حجم قاعدة البرنامج', 'مؤشر نجاح حملة التسجيل ونشاط فريق المبيعات في العرض.'],
    ['النقاط الممنوحة', 'حجم المكافآت الصادرة', 'يعكس حجم المبيعات المؤهلة — كل 3 نقاط = 100 ريال مبيعات.'],
    ['النقاط المستبدلة', 'نسبة التفعيل', 'استبدال منخفض = العميل مش فاهم أو مش فاكر — مهمة تسويقية.'],
    ['الرصيد القائم', 'الالتزام المفتوح', 'نقاط لسه في جيب العملاء — وهي في نفس الوقت سبب لرجوعهم.'],
  ]
  const cw = (CW - 3 * 0.28) / 4
  kpis.forEach((k, i) => {
    const x = W - M - cw - i * (cw + 0.28)
    card(s, x, 1.9, cw, 4.05)
    s.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.28, y: 2.2, w: cw - 0.56, h: 0.85, rectRadius: 0.1,
      fill: { color: i % 2 ? C.orangeSoft : C.tealSoft }, line: { color: i % 2 ? C.borderOrange : C.borderTeal, width: 1 },
    })
    s.addText(k[0], txt({
      x: x + 0.28, y: 2.2, w: cw - 0.56, h: 0.85, align: 'center', valign: 'middle',
      fontSize: 16, bold: true, color: i % 2 ? C.orangeDeep : C.tealDeep, margin: 0,
    }))
    s.addText(k[1], txt({ x: x + 0.28, y: 3.25, w: cw - 0.56, h: 0.4, fontSize: 14, bold: true, margin: 0 }))
    s.addText(k[2], txt({ x: x + 0.28, y: 3.75, w: cw - 0.56, h: 1.9, fontSize: 13, color: C.muted, margin: 0, valign: 'middle', lineSpacingMultiple: 1.25 }))
  })
  s.addText('المؤشرات الأربعة دي ظاهرة مباشرة في لوحة التحكم — نراجعها شهرياً مع فريق المبيعات.', txt({
    x: M, y: 6.3, w: CW, h: 0.45, fontSize: 14, color: C.muted, align: 'center', margin: 0,
  }))
  s.addNotes('نسبة الاستبدال هي المؤشر الأهم للتسويق: برنامج نقاطه ماتُستبدلش هو برنامج مش شغّال.')
}

// ═════════════════════════════════════════════════════════════════════════
// 12 — Bitrix / Trax discipline
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('كل نقطة مربوطة بصفقة حقيقية', 'الانضباط')
  const cw = (CW - 0.35) / 2
  const ids = [
    ['Bitrix ID', 'رقم الصفقة في نظام إدارة العملاء — إلزامي لكل عملية كسب أو استبدال.'],
    ['Trax ID', 'رقم العملية في نظام الحجوزات — إلزامي كذلك، ولا تُقبل أي عملية بدونه.'],
  ]
  ids.forEach((it, i) => {
    const x = W - M - cw - i * (cw + 0.35)
    card(s, x, 1.85, cw, 1.95, { fill: C.tealSoft2, line: C.borderTeal })
    s.addText(it[0], txt({ x: x + 0.35, y: 2.1, w: cw - 0.7, h: 0.45, fontSize: 22, bold: true, color: C.tealDeep, margin: 0, rtlMode: false, align: 'right' }))
    s.addText(it[1], txt({ x: x + 0.35, y: 2.7, w: cw - 0.7, h: 0.85, fontSize: 14, color: C.muted, margin: 0, lineSpacingMultiple: 1.25 }))
  })

  card(s, M, 4.15, CW, 2.35)
  s.addText('ليه ده يهم التسويق؟', txt({ x: M + 0.45, y: 4.4, w: CW - 0.9, h: 0.4, fontSize: 19, bold: true, margin: 0 }))
  const why = [
    'نقدر نربط كل ريال مكافأة بحجز حقيقي — فالعائد على البرنامج قابل للقياس.',
    'تقارير النقاط والمبيعات تتطابق، فما فيش أرقام متضاربة بين الفريقين.',
    'أي شكوى عميل تتراجع بالرقم في دقيقة، وده بيحمي سمعة العرض.',
  ]
  why.forEach((w, i) => {
    const y = 4.95 + i * 0.42
    s.addShape(pptx.ShapeType.ellipse, {
      x: W - M - 0.45 - 0.13, y: y + 0.12, w: 0.13, h: 0.13,
      fill: { color: C.teal }, line: { color: C.teal, width: 1 },
    })
    s.addText(w, txt({ x: M + 0.45, y, w: CW - 1.2, h: 0.38, fontSize: 14, color: C.muted, margin: 0, valign: 'middle' }))
  })
  s.addNotes('الرسالة للمبيعات: عملية بدون Bitrix أو Trax مش بتتسجّل أصلاً — النظام بيرفضها.')
}

// ═════════════════════════════════════════════════════════════════════════
// 13 — Messaging angles
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('زوايا الرسالة التسويقية', 'الرسائل')
  const angles = [
    ['كاش باك واضح', '«احجز باقتك واكسب 3% ترجعلك نقاط»', 'الأقوى للحملات الجديدة — رقم بسيط ومفهوم.'],
    ['قيمة ملموسة', '«نقطتك بريال — 1,000 نقطة = 1,000 ريال»', 'يشيل الغموض اللي بيقتل برامج الولاء.'],
    ['سهولة البداية', '«ابدأ الاستبدال من 100 نقطة بس»', 'يقلل الإحساس إن المكافأة بعيدة.'],
    ['تنشيط الرصيد', '«عندك رصيد… استخدمه قبل ما ينتهي»', 'للعملاء الخاملين قبل انتهاء الـ 24 شهر.'],
  ]
  const cw = (CW - 0.35) / 2
  const ch = 2.25
  angles.forEach((a, i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = W - M - cw - col * (cw + 0.35)
    const y = 1.85 + row * (ch + 0.3)
    card(s, x, y, cw, ch)
    badge(s, x + cw - 0.32 - 0.5, y + 0.3, 0.5, String(i + 1), { fill: i % 2 ? C.orange : C.teal, fontSize: 16 })
    s.addText(a[0], txt({ x: x + 0.32, y: y + 0.32, w: cw - 1.4, h: 0.4, fontSize: 17, bold: true, margin: 0 }))
    s.addText(a[1], txt({
      x: x + 0.32, y: y + 0.95, w: cw - 0.64, h: 0.55, fontSize: 16, italic: true,
      color: i % 2 ? C.orangeDeep : C.tealDeep, margin: 0,
    }))
    s.addText(a[2], txt({ x: x + 0.32, y: y + 1.6, w: cw - 0.64, h: 0.5, fontSize: 13, color: C.muted, margin: 0 }))
  })
  s.addNotes('الرسائل دي مسودات للنقاش — أي نسخة نهائية لازم تتراجع مع شريحة المحاذير.')
}

// ═════════════════════════════════════════════════════════════════════════
// 14 — Compliance
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('محاذير لازم تظهر في أي إعلان', 'الالتزام')
  const items = [
    'رحلات الطيران لا تكسب نقاطاً.',
    'النقاط تُحتسب على القيمة قبل الضرائب والرسوم والإضافات.',
    'العرض لا يُدمج مع أي عرض آخر أو كود خصم — عرض واحد فقط.',
    'الحد الأقصى 10,000 نقطة لكل حجز، والحد الأدنى للاستبدال 100 نقطة.',
    'العرض غير صالح لوكلاء ووكالات السفر، وأي إساءة استخدام تُلغى معها الحجوزات دون إشعار.',
    'الشركة تحتفظ بحق تعديل أو إلغاء العرض وفقاً لتقديرها المطلق.',
  ]
  const rh = 0.68
  items.forEach((it, i) => {
    const y = 1.8 + i * (rh + 0.14)
    card(s, M, y, CW, rh, { flat: true, fill: C.card })
    badge(s, W - M - 0.26 - 0.38, y + (rh - 0.38) / 2, 0.38, '!', { fill: C.orange, fontSize: 14 })
    s.addText(it, txt({ x: M + 0.3, y, w: CW - 1.1, h: rh, fontSize: 14.5, valign: 'middle', margin: 0 }))
  })
  s.addText('المرجع الكامل: صفحة «الشروط والأحكام» داخل النظام — أي نص إعلاني يترد إليها قبل النشر.', txt({
    x: M, y: 6.75, w: CW, h: 0.4, fontSize: 13, color: C.muted, align: 'center', margin: 0,
  }))
  s.addNotes('الشريحة دي هي اللي بتحمينا من وعد إعلاني ما نقدرش ننفذه.')
}

// ═════════════════════════════════════════════════════════════════════════
// 15 — Customer FAQ
// ═════════════════════════════════════════════════════════════════════════
{
  const s = slide('أسئلة العميل المتوقعة', 'جاهز للرد')
  const qa = [
    ['حجزت تذكرة طيران — فين نقاطي؟', 'الطيران المستقل خارج البرنامج. الباقة اللي فيها طيران مؤهلة بالكامل.'],
    ['ليه النقاط أقل من المتوقع؟', 'الاحتساب على القيمة قبل الضرائب والرسوم، مش على الإجمالي المدفوع.'],
    ['عندي 80 نقطة، أقدر أستبدلها؟', 'لأ — الحد الأدنى 100 نقطة. حجز صغير كمان وتوصل.'],
    ['نقاطي هتنتهي إمتى؟', 'بعد 24 شهراً من آخر عملية، وأي حجز أو استبدال بيجدّد الرصيد كله.'],
  ]
  const cw = (CW - 0.35) / 2
  const ch = 2.15
  qa.forEach((it, i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = W - M - cw - col * (cw + 0.35)
    const y = 1.85 + row * (ch + 0.35)
    card(s, x, y, cw, ch, { fill: C.card })
    badge(s, x + cw - 0.32 - 0.5, y + 0.3, 0.5, '؟', { fill: C.tealDeep, fontSize: 18 })
    s.addText(it[0], txt({ x: x + 0.32, y: y + 0.32, w: cw - 1.4, h: 0.55, fontSize: 16, bold: true, margin: 0 }))
    s.addText(it[1], txt({ x: x + 0.32, y: y + 1.05, w: cw - 0.64, h: 0.9, fontSize: 14, color: C.muted, margin: 0, lineSpacingMultiple: 1.25 }))
  })
  s.addNotes('نفس الردود دي تتحوّل لسكربت موحّد للمبيعات وخدمة العملاء.')
}

// ═════════════════════════════════════════════════════════════════════════
// 16 — Next steps
// ═════════════════════════════════════════════════════════════════════════
{
  const s = pptx.addSlide()
  s.background = { color: C.navy }
  s.addShape(pptx.ShapeType.ellipse, {
    x: -1.9, y: 3.2, w: 5.6, h: 5.6, fill: { color: C.tealDeep, transparency: 78 }, line: { color: C.tealDeep, transparency: 100 },
  })

  s.addText('المطلوب من التسويق', txt({ x: M, y: 0.65, w: CW, h: 0.8, fontSize: 36, bold: true, color: C.white, margin: 0 }))
  s.addText('خطوات الإطلاق المقترحة', txt({ x: M, y: 1.4, w: CW, h: 0.4, fontSize: 16, color: C.teal, margin: 0 }))

  const steps = [
    ['رسائل الإطلاق', 'نسخ جاهزة للسوشيال والواتساب والإيميل، مراجَعة على شريحة المحاذير.'],
    ['صفحة هبوط', 'شرح مبسّط للبرنامج + الشروط والأحكام كاملة كمرجع للعميل.'],
    ['سكربت موحّد', 'كيف يعرض فريق المبيعات البرنامج عند الحجز، وكيف يرد على الاعتراضات.'],
    ['حملة تنشيط شهرية', 'استهداف الأرصدة القريبة من الانتهاء برسالة تذكير.'],
    ['تقرير شهري', 'عملاء جدد، نقاط ممنوحة، نقاط مستبدلة، ونسبة الاستبدال.'],
  ]
  const rh = 0.78
  steps.forEach((st, i) => {
    const y = 1.95 + i * (rh + 0.14)
    s.addShape(pptx.ShapeType.roundRect, {
      x: M, y, w: CW, h: rh, rectRadius: 0.1,
      fill: { color: C.white, transparency: 92 }, line: { color: '31454F', width: 1 },
    })
    badge(s, W - M - 0.3 - 0.5, y + (rh - 0.5) / 2, 0.5, String(i + 1), { fill: C.teal, fontSize: 16 })
    s.addText(st[0], txt({ x: W - M - 4.6, y: y + 0.16, w: 3.7, h: 0.5, fontSize: 16, bold: true, color: C.white, margin: 0, valign: 'middle' }))
    s.addText(st[1], txt({ x: M + 0.3, y: y + 0.16, w: CW - 5.2, h: 0.5, fontSize: 14, color: 'C3D2D6', margin: 0, valign: 'middle' }))
  })

  s.addText('برنامج نقاط ترفل جيت — 3% على كل باقة وفندق وبرنامج سياحي.', txt({
    x: M, y: 6.65, w: CW, h: 0.4, fontSize: 14, bold: true, color: C.teal, align: 'center', margin: 0,
  }))
  s.addNotes('اقفل بالاتفاق على المسؤول والتاريخ لكل بند من الخمسة.')
}

const out = path.join(__dirname, 'travel-gate-loyalty-marketing.pptx')
pptx.writeFile({ fileName: out }).then(() => console.log('wrote ' + out))

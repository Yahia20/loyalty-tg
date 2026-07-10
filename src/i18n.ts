import type { BusinessRules, Lang } from './types'
import { fmtNum } from './lib/format'

/** Shape of a single language's string table. */
export interface Strings {
  appSub: string
  footerNote: string
  langToggle: string
  nav_dashboard: string
  nav_customers: string
  nav_register: string
  nav_earn: string
  nav_redeem: string
  nav_terms: string
  title_dashboard: string
  title_customers: string
  title_register: string
  title_earn: string
  title_redeem: string
  title_terms: string
  title_profile: string
  kCustomers: string
  kIssued: string
  kRedeemed: string
  kLiability: string
  quick: string
  recent: string
  qRegDesc: string
  qEarnDesc: string
  qRedeemDesc: string
  noTx: string
  searchPh: string
  registerBtn: string
  addBtn: string
  redeemBtn: string
  hName: string
  hMobile: string
  hBalance: string
  hLast: string
  hExpiry: string
  hDate: string
  hType: string
  hRef: string
  hValue: string
  hProduct: string
  hPoints: string
  hRunning: string
  hCustomer: string
  earn: string
  redeem: string
  emptyCustomers: string
  noResults: string
  noMatch: string
  noCustomersYet: string
  fullName: string
  mobileLbl: string
  emailLbl: string
  errName: string
  errMobile: string
  errDup: string
  errEmail: string
  errRef: string
  errValue: string
  errBitrix: string
  errTrax: string
  errPoints: string
  errMin: string
  errBalance: string
  selectCustomer: string
  change: string
  registeredLbl: string
  codeLbl: string
  balancePts: string
  balanceSar: string
  lastLbl: string
  expiryLbl: string
  history: string
  noHistory: string
  notFound: string
  backToCustomers: string
  bookingRef: string
  bookingValueLbl: string
  productType: string
  prod_package: string
  prod_hotel: string
  prod_program: string
  noFlightsNote: string
  bitrixHelp: string
  traxHelp: string
  previewTitle: string
  earnRuleNote: string
  currentBalance: string
  pointsToRedeem: string
  minNote: string
  redeemNote: string
  confirmEarnTitle: string
  confirmRedeemTitle: string
  confirmHint: string
  confirm: string
  cancel: string
  ptsToAdd: string
  ptsToRemove: string
  newBalance: string
  toastRegistered: string
  toastEarned: string
  toastRedeemed: string
  pts: string
  sar: string
}

/**
 * Build the ar/en string tables. Notes that quote the business rules
 * (earn rate, minimum redemption, per-booking cap) are interpolated here so
 * they stay in sync with the configured rules.
 */
export function buildStrings(rules: BusinessRules): Record<Lang, Strings> {
  const min = fmtNum(rules.minRedeem)
  const rate = fmtNum(rules.earnRate)
  const cap = fmtNum(rules.maxEarnPerBooking)

  return {
    ar: {
      appSub: 'برنامج نقاط الولاء — أداة داخلية لفريق المبيعات',
      footerNote: 'ترفل جيت للسفر والسياحة',
      langToggle: 'English',
      nav_dashboard: 'لوحة التحكم',
      nav_customers: 'العملاء',
      nav_register: 'تسجيل عميل',
      nav_earn: 'إضافة نقاط',
      nav_redeem: 'استبدال نقاط',
      nav_terms: 'الشروط والأحكام',
      title_dashboard: 'لوحة التحكم',
      title_customers: 'العملاء',
      title_register: 'تسجيل عميل جديد',
      title_earn: 'إضافة نقاط',
      title_redeem: 'استبدال نقاط',
      title_terms: 'الشروط والأحكام',
      title_profile: 'ملف العميل',
      kCustomers: 'العملاء المسجّلون',
      kIssued: 'النقاط الممنوحة',
      kRedeemed: 'النقاط المستبدلة',
      kLiability: 'الرصيد القائم',
      quick: 'إجراءات سريعة',
      recent: 'أحدث العمليات',
      qRegDesc: 'إضافة عميل جديد إلى البرنامج',
      qEarnDesc: 'تسجيل نقاط حجز جديد',
      qRedeemDesc: 'خصم نقاط من رصيد عميل',
      noTx: 'لا توجد عمليات بعد — ستظهر هنا آخر عمليات الكسب والاستبدال. ابدأ بإضافة نقاط لأول حجز.',
      searchPh: 'ابحث بالاسم أو رقم الجوال',
      registerBtn: 'تسجيل العميل',
      addBtn: 'إضافة النقاط',
      redeemBtn: 'استبدال النقاط',
      hName: 'الاسم',
      hMobile: 'الجوال',
      hBalance: 'الرصيد',
      hLast: 'آخر نشاط',
      hExpiry: 'تاريخ الانتهاء',
      hDate: 'التاريخ',
      hType: 'النوع',
      hRef: 'مرجع الحجز',
      hValue: 'قيمة الحجز',
      hProduct: 'نوع المنتج',
      hPoints: 'النقاط',
      hRunning: 'الرصيد بعد العملية',
      hCustomer: 'العميل',
      earn: 'كسب',
      redeem: 'استبدال',
      emptyCustomers: 'لا يوجد عملاء بعد. سجّل أول عميل لبدء برنامج النقاط.',
      noResults: 'لا توجد نتائج مطابقة — جرّب اسماً آخر أو رقم جوال مختلفاً.',
      noMatch: 'لا يوجد عميل مطابق — تأكد من الاسم أو الرقم، أو سجّل عميلاً جديداً.',
      noCustomersYet: 'لا يوجد عملاء بعد — سجّل عميلاً أولاً لتتمكن من تسجيل العمليات.',
      fullName: 'الاسم الكامل',
      mobileLbl: 'رقم الجوال',
      emailLbl: 'البريد الإلكتروني (اختياري)',
      errName: 'أدخل اسم العميل.',
      errMobile: 'أدخل رقم جوال سعودي صحيح (مثال: 0512345678 أو ‎+9665xxxxxxxx).',
      errDup: 'هذا الرقم مسجّل لعميل آخر — ابحث عنه في صفحة العملاء بدلاً من تسجيله مرة أخرى.',
      errEmail: 'أدخل بريداً إلكترونياً صحيحاً أو اترك الحقل فارغاً.',
      errRef: 'أدخل مرجع الحجز.',
      errValue: 'أدخل قيمة حجز أكبر من صفر (قبل الضرائب والرسوم).',
      errBitrix: 'أدخل Bitrix ID — لا تُسجَّل أي عملية بدونه.',
      errTrax: 'أدخل Trax ID — لا تُسجَّل أي عملية بدونه.',
      errPoints: 'أدخل عدد نقاط صحيحاً.',
      errMin: 'الحد الأدنى للاستبدال {n} نقطة — أدخل قيمة أعلى.',
      errBalance: 'الرصيد غير كافٍ — رصيد العميل الحالي {n} نقطة.',
      selectCustomer: 'اختر العميل',
      change: 'تغيير',
      registeredLbl: 'تاريخ التسجيل',
      codeLbl: 'رمز الدخول للعميل',
      balancePts: 'الرصيد (نقاط)',
      balanceSar: 'القيمة (ر.س)',
      lastLbl: 'آخر نشاط',
      expiryLbl: 'تاريخ الانتهاء',
      history: 'سجل العمليات',
      noHistory: 'لا توجد عمليات لهذا العميل بعد — أضف نقاطاً لأول حجز له.',
      notFound: 'العميل غير موجود.',
      backToCustomers: 'عودة إلى العملاء',
      bookingRef: 'مرجع الحجز',
      bookingValueLbl: 'قيمة الحجز بالريال (قبل الضرائب والرسوم)',
      productType: 'نوع المنتج',
      prod_package: 'باقة',
      prod_hotel: 'فندق',
      prod_program: 'برنامج سياحي',
      noFlightsNote: 'رحلات الطيران لا تكسب نقاطاً ولذلك لا تظهر هنا.',
      bitrixHelp: 'رقم العملية في Bitrix — إلزامي',
      traxHelp: 'رقم العملية في Trax — إلزامي',
      previewTitle: 'النقاط المحتسبة',
      earnRuleNote:
        'تُحتسب ' +
        rate +
        ' نقاط لكل 100 ر.س على قيمة الحجز قبل الضرائب والرسوم، بحد أقصى ' +
        cap +
        ' نقطة لكل حجز. الحجز المدفوع بالنقاط لا يكسب نقاطاً جديدة.',
      currentBalance: 'الرصيد الحالي',
      pointsToRedeem: 'النقاط المطلوب استبدالها',
      minNote: 'الحد الأدنى للاستبدال ' + min + ' نقطة.',
      redeemNote:
        '1 نقطة = 1 ر.س. أي عملية استبدال تجدّد صلاحية كامل الرصيد لمدة 24 شهراً.',
      confirmEarnTitle: 'تأكيد إضافة النقاط',
      confirmRedeemTitle: 'تأكيد الاستبدال',
      confirmHint: 'راجع التفاصيل قبل التأكيد — سيتم تحديث رصيد العميل مباشرة.',
      confirm: 'تأكيد',
      cancel: 'إلغاء',
      ptsToAdd: 'النقاط المضافة',
      ptsToRemove: 'النقاط المستبدلة',
      newBalance: 'الرصيد بعد العملية',
      toastRegistered: 'تم تسجيل العميل.',
      toastEarned: 'تمت إضافة النقاط وتحديث الرصيد.',
      toastRedeemed: 'تم الاستبدال وتحديث الرصيد.',
      pts: 'نقطة',
      sar: 'ر.س',
    },
    en: {
      appSub: 'Loyalty points program — internal sales tool',
      footerNote: 'Travel Gate for Travel & Tourism',
      langToggle: 'العربية',
      nav_dashboard: 'Dashboard',
      nav_customers: 'Customers',
      nav_register: 'Register customer',
      nav_earn: 'Add points',
      nav_redeem: 'Redeem points',
      nav_terms: 'Terms & conditions',
      title_dashboard: 'Dashboard',
      title_customers: 'Customers',
      title_register: 'Register a new customer',
      title_earn: 'Add points',
      title_redeem: 'Redeem points',
      title_terms: 'Terms & conditions',
      title_profile: 'Customer profile',
      kCustomers: 'Registered customers',
      kIssued: 'Points issued',
      kRedeemed: 'Points redeemed',
      kLiability: 'Outstanding liability',
      quick: 'Quick actions',
      recent: 'Recent transactions',
      qRegDesc: 'Add a new customer to the program',
      qEarnDesc: 'Record points for a new booking',
      qRedeemDesc: 'Deduct points from a balance',
      noTx: 'No transactions yet — the latest earns and redemptions will appear here. Start by adding points for a booking.',
      searchPh: 'Search by name or mobile',
      registerBtn: 'Register customer',
      addBtn: 'Add points',
      redeemBtn: 'Redeem points',
      hName: 'Name',
      hMobile: 'Mobile',
      hBalance: 'Balance',
      hLast: 'Last activity',
      hExpiry: 'Expiry date',
      hDate: 'Date',
      hType: 'Type',
      hRef: 'Booking ref',
      hValue: 'Booking value',
      hProduct: 'Product',
      hPoints: 'Points',
      hRunning: 'Running balance',
      hCustomer: 'Customer',
      earn: 'Earn',
      redeem: 'Redeem',
      emptyCustomers: 'No customers yet. Register the first customer to start the points program.',
      noResults: 'No matching results — try another name or a different mobile number.',
      noMatch: 'No matching customer — check the name or number, or register a new customer.',
      noCustomersYet: 'No customers yet — register a customer first to record transactions.',
      fullName: 'Full name',
      mobileLbl: 'Mobile number',
      emailLbl: 'Email (optional)',
      errName: 'Enter the customer’s name.',
      errMobile: 'Enter a valid Saudi mobile number (e.g. 0512345678 or +9665xxxxxxxx).',
      errDup: 'This number is already registered to another customer — find them on the Customers page instead.',
      errEmail: 'Enter a valid email address or leave the field empty.',
      errRef: 'Enter the booking reference.',
      errValue: 'Enter a booking value greater than zero (before taxes and fees).',
      errBitrix: 'Enter the Bitrix ID — no transaction is recorded without it.',
      errTrax: 'Enter the Trax ID — no transaction is recorded without it.',
      errPoints: 'Enter a valid whole number of points.',
      errMin: 'Minimum redemption is {n} points — enter a higher amount.',
      errBalance: 'Insufficient balance — the customer’s current balance is {n} points.',
      selectCustomer: 'Select customer',
      change: 'Change',
      registeredLbl: 'Registered',
      codeLbl: 'Customer access code',
      balancePts: 'Balance (points)',
      balanceSar: 'Value (SAR)',
      lastLbl: 'Last activity',
      expiryLbl: 'Expiry date',
      history: 'Transaction history',
      noHistory: 'No transactions for this customer yet — add points for their first booking.',
      notFound: 'Customer not found.',
      backToCustomers: 'Back to customers',
      bookingRef: 'Booking reference',
      bookingValueLbl: 'Booking value in SAR (before taxes and fees)',
      productType: 'Product type',
      prod_package: 'Package',
      prod_hotel: 'Hotel',
      prod_program: 'Tour program',
      noFlightsNote: 'Flights earn no points, so they are not offered here.',
      bitrixHelp: 'Deal number in Bitrix — required',
      traxHelp: 'Transaction number in Trax — required',
      previewTitle: 'Points to be added',
      earnRuleNote:
        rate +
        ' points per 100 SAR on the booking value before taxes and fees, capped at ' +
        cap +
        ' points per booking. Bookings paid with points earn no new points.',
      currentBalance: 'Current balance',
      pointsToRedeem: 'Points to redeem',
      minNote: 'Minimum redemption is ' + min + ' points.',
      redeemNote: '1 point = 1 SAR. Any redemption renews the 24-month expiry on the entire balance.',
      confirmEarnTitle: 'Confirm adding points',
      confirmRedeemTitle: 'Confirm redemption',
      confirmHint: 'Review the details before confirming — the customer’s balance will be updated immediately.',
      confirm: 'Confirm',
      cancel: 'Cancel',
      ptsToAdd: 'Points to add',
      ptsToRemove: 'Points to redeem',
      newBalance: 'Balance after',
      toastRegistered: 'Customer registered.',
      toastEarned: 'Points added and balance updated.',
      toastRedeemed: 'Points redeemed and balance updated.',
      pts: 'points',
      sar: 'SAR',
    },
  }
}

/** Product-type translation key helper. */
export function productKey(p: 'package' | 'hotel' | 'program'): keyof Strings {
  return ('prod_' + p) as keyof Strings
}

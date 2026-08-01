/**
 * Compound Parking Management System
 * Full Front-end with LocalStorage backend simulation
 */

// ============================================================
// STATE
// ============================================================
var currentLang;
var isAdminSession;
var currentUser;

// ============================================================
// TRANSLATIONS
// ============================================================
const translations = {
  ar: {
    enterAccount: 'دخول لحسابك', viewPackages: 'عرض الباقات', heroBadge: 'نظام متكامل لإدارة المواقف',
    heroTitle: 'أفضل حل لإدارة مواقف الكومباوند', heroSubtitle: 'نظام احترافي لإدارة الاشتراكات، متابعة العملاء، وتحصيل الإيرادات اليومية بكل سهولة وأمان',
    clientsCount: '+50', clientsTrust: 'عميل يثق بنا', support247: 'رضا العملاء', secureSystem: 'نظام آمن',
    ourPackages: 'باقاتنا', choosePackage: 'اختر الباقة المناسبة لك', packagesDesc: 'باقات مرنة تناسب احتياجاتك',
    howItWorks: 'كيف تعمل', howItWorksTitle: 'ثلاث خطوات للبدء', howItWorksDesc: 'عملية بسيطة وسريعة',
    step1Title: 'اشترك معنا', step1Desc: 'تواصل مع خدمة العملاء واختر باقتك',
    step2Title: 'استلم بيانات الدخول', step2Desc: 'سيتم تزويدك برقم مستخدم وكلمة سر',
    step3Title: 'ادر موقفك بكل سهولة', step3Desc: 'سجل دخولك وتابع اشتراكك وبياناتك',
    systemName: 'نظام إدارة مواقف الكومباوند', noAccount: 'ليس لديك حساب؟',
    contactToSubscribe: 'تواصل معنا للاشتراك', footerText: '© 2026 جميع الحقوق محفوظة',
    signIn: 'تسجيل الدخول', signOut: 'تسجيل الخروج', userId: 'رقم المستخدم', password: 'كلمة السر',
    confirmPassword: 'تأكيد كلمة السر', home: 'الرئيسية', addNewClient: 'إضافة عميل', clients: 'العملاء',
    cashier: 'الكاشير', welcomeTitle: 'مرحباً بك في نظام إدارة المواقف', welcomeSubtitle: 'إدارة المواقف بكفاءة', startNow: 'ابدأ الآن', welcomeFeat1: 'إدارة الاشتراكات والعملاء بسهولة', welcomeFeat2: 'باقات مرنة تناسب احتياجاتك', welcomeFeat3: 'دعم فني 24 ساعة', welcomeFeat4: 'نظام آمن وموثوق لإدارة الإيرادات',
    totalClients: 'إجمالي العملاء', activeClients: 'نشط', expiredClients: 'منتهي', todayRevenue: 'وارد اليوم',
    monthly: 'شهري', monthlyDesc: '30 يوم موقف', threeMonths: '3 أشهر', threeMonthsDesc: '90 يوم موقف',
    sixMonths: '6 أشهر', sixMonthsDesc: '180 يوم موقف', yearly: 'سنوي', yearlyDesc: '365 يوم موقف',
    bestValue: 'الأفضل قيمة', oneVehicle: 'مركبة واحدة', '247Access': 'دخول للموقف', security: 'حراسة أمنية',
    save: 'وفر 100 ج.م', save2: 'وفر 300 ج.م', save3: 'وفر 800 ج.م', monthlyBadge: 'خطة مرنة',
    servicesLabel: 'خدماتنا', servicesTitle: 'ماذا نقدم لك', servicesDesc: 'حلول ذكية ومتكاملة لإدارة مواقف الكومباوند باحترافية',
    service1Title: 'تخصيص وإدارة المواقف', service1Desc: 'تنظيم أماكن الانتظار المخصصة للسكان بشفافية ودقة',
    service2Title: 'تصاريح الزوار الرقمية', service2Desc: 'إصدار تصاريح دخول سريعة ومؤقتة للضيوف والزوار',
    service3Title: 'أمان ومراقبة على مدار الساعة', service3Desc: 'ربط مع بوابات الكومباوند والكاميرات لضمان حماية السيارات',
    service4Title: 'لوحة تحكم للمشتركين', service4Desc: 'متابعة الاشتراكات وتجديدها بسهولة',
    contactTitle: 'خدمة العملاء', contactDesc: 'للاشتراك أو التجديد أو أي استفسار، يرجى التواصل معنا:',
    addNewClientTitle: 'إضافة عميل جديد', addNewClientSubtitle: 'تسجيل اشتراك موقف جديد',
    fullName: 'الاسم الكامل *', carDetails: 'نوع السيارة (الموديل) *', licensePlate: 'رقم اللوحة *',
    primaryPhone: 'رقم الهاتف الأساسي *', secondaryPhone: 'هاتف آخر (للطوارئ)',
    subscriptionPackage: 'باقة الاشتراك *', selectPackage: '-- اختر الباقة --',
    monthlyOpt: 'شهري - 300 ج.م', threeMonthsOpt: '3 أشهر - 800 ج.م', sixMonthsOpt: '6 أشهر - 1500 ج.م',
    yearlyOpt: 'سنوي - 2800 ج.م', userIdGen: 'رقم المستخدم', generateId: 'توليد رقم',
    autoExpiry: 'تاريخ الانتهاء (تلقائي)', amountPaid: 'المبلغ المدفوع', saveClient: 'حفظ العميل',
    reset: 'إعادة تعيين', passwordMismatch: 'كلمة السر غير متطابقة!',
    clientsTitle: 'إدارة العملاء', clientsSubtitle: 'عرض وإدارة جميع العملاء المسجلين',
    refreshStatus: 'تحديث الحالة', no: '#', name: 'الاسم', car: 'السيارة', license: 'اللوحة',
    phone: 'الهاتف', userIdCol: 'رقم المستخدم', package: 'الباقة', amount: 'المبلغ',
    expiry: 'تاريخ الانتهاء', status: 'الحالة', actions: 'الإجراءات',
    active: 'نشط', expired: 'منتهي', noClients: 'لا يوجد عملاء مسجلين بعد.',
    cashierTitle: 'الكاشير والإيرادات', cashierSubtitle: 'تتبع الإيرادات اليومية',
    todayDate: 'اليوم', totalRevenue: 'إجمالي الإيرادات اليوم', transactions: 'المعاملات',
    clientName: 'اسم العميل', date: 'التاريخ', type: 'النوع', newSubscription: 'اشتراك جديد',
    renewal: 'تجديد', noRevenue: 'لا يوجد معاملات اليوم.',
    expiredSubMessage: 'نظام اشتراكك انتهى، يرجى التواصل مع خدمة العملاء على الرقم 01551096854 لتجديد الاشتراك',
    signInError: 'رقم المستخدم أو كلمة السر غير صحيحة',
    clientSaved: 'تم حفظ العميل بنجاح', clientDeleted: 'تم حذف العميل', clientUpdated: 'تم تحديث بيانات العميل',
    idGenerated: 'تم توليد رقم المستخدم', userIdRequired: 'يرجى توليد رقم المستخدم أولاً',
    fillAllFields: 'يرجى ملء جميع الحقول المطلوبة', confirmDelete: 'هل أنت متأكد من حذف هذا العميل؟',
    cancel: 'إلغاء', delete: 'حذف', renew: 'تجديد', renewSub: 'تجديد الاشتراك',
    renewConfirm: 'هل تريد تجديد اشتراك هذا العميل؟', renewSuccess: 'تم تجديد الاشتراك بنجاح',
    adminWelcome: 'لوحة تحكم الإدارة', adminSubtitle: 'إدارة النظام والعملاء والإيرادات',
    expiredSubs: 'منتهية', settings: 'الإعدادات',
    expiredSubsTitle: 'الاشتراكات المنتهية', expiredSubsSubtitle: 'عرض وإدارة الاشتراكات التي انتهت مدتها',
    noExpired: 'لا يوجد اشتراكات منتهية. كل العملاء نشطون!',
    settingsTitle: 'إعدادات النظام', settingsSubtitle: 'تخصيص إعدادات النظام العامة',
    generalSettings: 'الإعدادات العامة', contactPhone: 'رقم خدمة العملاء',
    parkingName: 'اسم الكومباوند', monthlyPrice: 'سعر الاشتراك الشهري (EGP)',
    threeMonthPrice: 'سعر 3 أشهر (EGP)', sixMonthPrice: 'سعر 6 أشهر (EGP)',
    yearlyPrice: 'سعر السنة (EGP)', saveSettings: 'حفظ الإعدادات', systemInfo: 'معلومات النظام',
    settingsSaved: 'تم حفظ الإعدادات بنجاح', editClient: 'تعديل بيانات العميل',
    saveChanges: 'حفظ التغييرات', chooseRenewPackage: 'اختر مدة التجديد',
    newExpiryDate: 'تاريخ الانتهاء الجديد', amountToPay: 'المبلغ المطلوب',
    confirmRenew: 'تأكيد التجديد', renewSubscription: 'تجديد الاشتراك',
    welcomeBack: 'مرحباً بعودتك', clientDashboardDesc: 'هذه هي تفاصيل اشتراكك الحالي',
    subDetails: 'تفاصيل الاشتراك', startDate: 'تاريخ البدء',
    contactForRenew: 'للتجديد أو أي استفسار، يرجى التواصل مع خدمة العملاء:',
    adminPanel: 'لوحة التحكم', adminLoginDesc: 'يرجى إدخال كلمة سر الإدارة للدخول إلى لوحة التحكم',
    adminPassword: 'كلمة سر الإدارة', adminLoginError: 'كلمة السر غير صحيحة!',
    enterPanel: 'دخول إلى لوحة التحكم',
    visitorRequest: 'طلب زائر', visitorRequestDesc: 'أرسل طلب زيارة بمعلومات الزائر وسيتم التواصل معك بعد موافقة المدير',
    visitorRequestBtn: 'طلب زيارة', sendVisitRequest: 'إرسال الطلب',
    visitVisitorName: 'اسم الزائر', visitCarModel: 'موديل العربية',
    visitStayDuration: 'مدة الإقامة', visitDate: 'يوم الزيارة',
    requestSent: 'تم إرسال الطلب بنجاح',
    visitRequests: 'طلبات الزوار', visitRequestsTitle: 'طلبات الزوار',
    visitRequestsSubtitle: 'عرض وإدارة طلبات الزوار من العملاء',
    noVisitRequests: 'لا توجد طلبات زوار.',
    visits: 'زيارات اليوم', visitsTitle: 'زيارات اليوم', visitsSubtitle: 'الزيارات الموافق عليها اليوم',
    searchVisits: 'ابحث بكود الزائر أو اسم الزائر أو اسم العميل...',
    noVisitsToday: 'لا توجد زيارات موافق عليها اليوم.',
    visitorCode: 'كود الزائر',
    unlockVisitTitle: 'استلام كود الزائر', enterApprovalCode: 'أدخل كود الموافقة الذي أرسله لك المدير',
    unlockVisit: 'فتح كود الزائر', showAtGate: 'أريه الكود أو الرمز للحارس عند الدخول',
    receiveCode: 'استلام كود', visitCodeUnlocked: 'تم فتح كود الزائر',
    statusPending: 'قيد الانتظار', statusApproved: 'تمت الموافقة',
    statusRejected: 'مرفوض', requestApproved: 'تمت الموافقة على الطلب', requestRejected: 'تم رفض الطلب',
    requestDeleted: 'تم حذف الطلب',
    callNow: 'اتصل بنا الآن', whatsappUs: 'واتساب',
    pendingRenewal: 'قريب الانتهاء',
    approvalCode: 'كود الموافقة',
    approvalCodeHint: 'كود الموافقة يُرسل لك عند موافقة المدير على طلب الزائر',
    wrongApprovalCode: 'كود الموافقة غير صحيح',
    myRequests: 'طلباتي',
    noRequestsYou: 'لا توجد طلبات لك بعد.',
  },
  en: {
    enterAccount: 'Enter Your Account', viewPackages: 'View Packages', heroBadge: 'Integrated Parking Management System',
    heroTitle: 'The Best Solution for Compound Parking Management', heroSubtitle: 'A professional system for managing subscriptions, tracking clients, and collecting daily revenue with ease and security',
    clientsCount: '+50', clientsTrust: 'Clients Trust Us', support247: 'Client Satisfaction', secureSystem: 'Secure System',
    ourPackages: 'Our Packages', choosePackage: 'Choose Your Package', packagesDesc: 'Flexible packages that suit your needs',
    howItWorks: 'How It Works', howItWorksTitle: 'Three Steps to Start', howItWorksDesc: 'Simple and quick process',
    step1Title: 'Subscribe', step1Desc: 'Contact customer service and choose your package',
    step2Title: 'Get Credentials', step2Desc: 'You will receive a User ID and Password',
    step3Title: 'Manage Easily', step3Desc: 'Login and manage your subscription and data',
    systemName: 'Compound Parking Management', noAccount: "Don't have an account?",
    contactToSubscribe: 'Contact us to subscribe', footerText: '© 2026 All Rights Reserved.',
    signIn: 'Sign In', signOut: 'Sign Out', userId: 'User ID', password: 'Password',
    confirmPassword: 'Confirm Password', home: 'Home', addNewClient: 'Add Client', clients: 'Clients',
    cashier: 'Cashier', welcomeTitle: 'Welcome to Parking Management', welcomeSubtitle: 'Manage your parking efficiently', startNow: 'Start Now', welcomeFeat1: 'Easily manage subscriptions and clients', welcomeFeat2: 'Flexible packages to suit your needs', welcomeFeat3: '24-Hour Support', welcomeFeat4: 'Secure and reliable revenue management',
    totalClients: 'Total Clients', activeClients: 'Active', expiredClients: 'Expired', todayRevenue: "Today's Revenue",
    monthly: 'Monthly', monthlyDesc: '30 days parking', threeMonths: '3 Months', threeMonthsDesc: '90 days parking',
    sixMonths: '6 Months', sixMonthsDesc: '180 days parking', yearly: 'Yearly', yearlyDesc: '365 days parking',
    bestValue: 'Best Value', oneVehicle: '1 Vehicle', '247Access': 'Parking Access', security: 'Security Guarded',
    save: 'Save 100 EGP', save2: 'Save 300 EGP', save3: 'Save 800 EGP', monthlyBadge: 'Flexible Plan',
    servicesLabel: 'What We Offer', servicesTitle: 'Our Services', servicesDesc: 'Smart and integrated parking solutions for your compound',
    service1Title: 'Parking Allocation & Management', service1Desc: 'Organize dedicated parking spaces for residents with transparency and accuracy',
    service2Title: 'Digital Visitor Permits', service2Desc: 'Issue quick temporary entry permits for guests and visitors',
    service3Title: '24-Hour Security & Monitoring', service3Desc: 'Integrated with compound gates and cameras to protect vehicles',
    service4Title: 'Subscriber Dashboard', service4Desc: 'Easily track and renew subscriptions',
    contactTitle: 'Customer Service', contactDesc: 'For subscription, renewal, or any inquiries, please contact us:',
    addNewClientTitle: 'Add New Client', addNewClientSubtitle: 'Register a new parking subscription',
    fullName: 'Full Name *', carDetails: 'Car Details (Make & Model) *', licensePlate: 'License Plate *',
    primaryPhone: 'Primary Phone *', secondaryPhone: 'Secondary Phone (Emergency)',
    subscriptionPackage: 'Subscription Package *', selectPackage: '-- Select Package --',
    monthlyOpt: 'Monthly - 300 EGP', threeMonthsOpt: '3 Months - 800 EGP', sixMonthsOpt: '6 Months - 1500 EGP',
    yearlyOpt: 'Yearly - 2800 EGP', userIdGen: 'User ID', generateId: 'Generate ID',
    autoExpiry: 'Expiration Date (auto)', amountPaid: 'Amount Paid', saveClient: 'Save Client',
    reset: 'Reset', passwordMismatch: 'Passwords do not match!',
    clientsTitle: 'Clients Management', clientsSubtitle: 'View and manage all registered clients',
    refreshStatus: 'Refresh Status', no: '#', name: 'Name', car: 'Car', license: 'Plate',
    phone: 'Phone', userIdCol: 'User ID', package: 'Package', amount: 'Amount',
    expiry: 'Expiry', status: 'Status', actions: 'Actions',
    active: 'Active', expired: 'Expired', noClients: 'No clients registered yet.',
    cashierTitle: 'Cashier & Revenue', cashierSubtitle: 'Track daily revenue',
    todayDate: 'Today', totalRevenue: 'Total Revenue Today', transactions: 'Transactions',
    clientName: 'Client Name', date: 'Date', type: 'Type', newSubscription: 'New Subscription',
    renewal: 'Renewal', noRevenue: 'No transactions today.',
    expiredSubMessage: 'Your subscription has expired. Please renew via 01551096854',
    signInError: 'Invalid User ID or Password',
    clientSaved: 'Client saved successfully', clientDeleted: 'Client deleted', clientUpdated: 'Client data updated',
    idGenerated: 'User ID generated', userIdRequired: 'Please generate a User ID first',
    fillAllFields: 'Please fill all required fields', confirmDelete: 'Are you sure you want to delete this client?',
    cancel: 'Cancel', delete: 'Delete', renew: 'Renew', renewSub: 'Renew Subscription',
    renewConfirm: "Do you want to renew this client's subscription?", renewSuccess: 'Subscription renewed successfully',
    adminWelcome: 'Admin Dashboard', adminSubtitle: 'Manage system, clients, and revenue',
    expiredSubs: 'Expired', settings: 'Settings',
    expiredSubsTitle: 'Expired Subscriptions', expiredSubsSubtitle: 'View and manage expired subscriptions',
    noExpired: 'No expired subscriptions. All clients are active!',
    settingsTitle: 'System Settings', settingsSubtitle: 'Customize general system settings',
    generalSettings: 'General Settings', contactPhone: 'Customer Service Phone',
    parkingName: 'Compound Name', monthlyPrice: 'Monthly Price (EGP)',
    threeMonthPrice: '3 Months Price (EGP)', sixMonthPrice: '6 Months Price (EGP)',
    yearlyPrice: 'Yearly Price (EGP)', saveSettings: 'Save Settings', systemInfo: 'System Info',
    settingsSaved: 'Settings saved successfully', editClient: 'Edit Client Data',
    saveChanges: 'Save Changes', chooseRenewPackage: 'Choose Renewal Duration',
    newExpiryDate: 'New Expiry Date', amountToPay: 'Amount Due',
    confirmRenew: 'Confirm Renewal', renewSubscription: 'Renew Subscription',
    welcomeBack: 'Welcome Back', clientDashboardDesc: 'Here are your current subscription details',
    subDetails: 'Subscription Details', startDate: 'Start Date',
    contactForRenew: 'For renewal or inquiries, please contact customer service:',
    adminPanel: 'Control Panel', adminLoginDesc: 'Please enter the admin password to access the control panel',
    adminPassword: 'Admin Password', adminLoginError: 'Incorrect password!',
    enterPanel: 'Enter Control Panel',
    visitorRequest: 'Visitor Visit Request', visitorRequestDesc: 'Send a visit request with the visitor\'s details and we will contact you once the manager approves',
    visitorRequestBtn: 'Request a Visit', sendVisitRequest: 'Send Request',
    visitVisitorName: 'Visitor Name', visitCarModel: 'Car Model',
    visitStayDuration: 'Stay Duration', visitDate: 'Visit Day',
    requestSent: 'Request sent successfully',
    visitRequests: 'Visit Requests', visitRequestsTitle: 'Visit Requests',
    visitRequestsSubtitle: 'View and manage clients visit requests',
    noVisitRequests: 'No visit requests yet.',
    visits: "Today's Visits", visitsTitle: "Today's Visits", visitsSubtitle: 'Approved visits for today',
    searchVisits: 'Search by visitor code, visitor name, or client name...',
    noVisitsToday: 'No approved visits for today.',
    visitorCode: 'Visitor Code',
    unlockVisitTitle: 'Get Visitor Code', enterApprovalCode: 'Enter the approval code sent by the manager',
    unlockVisit: 'Unlock Visitor Code', showAtGate: 'Show the code or QR to the guard at the gate',
    receiveCode: 'Get Code', visitCodeUnlocked: 'Visitor code unlocked',
    statusPending: 'Pending', statusApproved: 'Approved',
    statusRejected: 'Rejected', requestApproved: 'Request approved', requestRejected: 'Request rejected',
    requestDeleted: 'Request deleted',
    callNow: 'Call Us Now', whatsappUs: 'WhatsApp',
    pendingRenewal: 'Ending Soon',
    approvalCode: 'Approval Code',
    approvalCodeHint: 'The approval code is sent to you once the manager approves your visit request',
    wrongApprovalCode: 'Incorrect approval code',
    myRequests: 'My Requests',
    noRequestsYou: 'You have no requests yet.',
  },
};

// ============================================================
// STORAGE
// ============================================================
const Storage = {
  get(key, defaultValue) {
    try {
      const v = localStorage.getItem('parking_' + key);
      return v ? JSON.parse(v) : defaultValue;
    } catch (e) { return defaultValue; }
  },
  set(key, value) {
    localStorage.setItem('parking_' + key, JSON.stringify(value));
    if (window.__syncChanged) window.__syncChanged('parking_' + key);
  },
  getClients() { return this.get('clients', []); },
  setClients(c) { this.set('clients', c); },
  getRevenue() { return this.get('revenue', []); },
  setRevenue(r) { this.set('revenue', r); },
  getSettings() { return this.get('settings', { contactPhone: '01551096854', parkingName: 'Parking Compound', prices: { monthly: 300, '3months': 800, '6months': 1500, yearly: 2800 } }); },
  setSettings(s) { this.set('settings', s); },
  getVisits() { return this.get('visits', []); },
  setVisits(v) { this.set('visits', v); },
  getCurrentUser() { return this.get('currentUser', null); },
  setCurrentUser(u) { this.set('currentUser', u); },
  clearCurrentUser() {
    localStorage.removeItem('parking_currentUser');
    if (window.__syncRemoved) window.__syncRemoved('parking_currentUser');
  },
  getLanguage() { return this.get('language', 'ar'); },
  setLanguage(l) { this.set('language', l); },
};

// ============================================================
// PACKAGES
// ============================================================
const packages = {
  monthly: { label: { ar: 'شهري', en: 'Monthly' }, days: 30, price: 300 },
  '3months': { label: { ar: '3 أشهر', en: '3 Months' }, days: 90, price: 800 },
  '6months': { label: { ar: '6 أشهر', en: '6 Months' }, days: 180, price: 1500 },
  yearly: { label: { ar: 'سنوي', en: 'Yearly' }, days: 365, price: 2800 },
};

// ============================================================
// CONTENT MANAGEMENT SYSTEM
// ============================================================
const defaultContent = {
  hero: {
    badge: { ar: 'نظام متكامل لإدارة المواقف', en: 'Integrated Parking Management System' },
    title: { ar: 'أفضل حل لإدارة مواقف الكومباوند', en: 'The Best Solution for Compound Parking Management' },
    subtitle: { ar: 'نظام احترافي لإدارة الاشتراكات، متابعة العملاء، وتحصيل الإيرادات اليومية بكل سهولة وأمان', en: 'A professional system for managing subscriptions, tracking clients, and collecting daily revenue with ease and security' },
    cta: [
      { label: { ar: 'دخول لحسابك', en: 'Enter Your Account' }, action: 'showSignIn', icon: 'fa-sign-in-alt', type: 'primary' },
      { label: { ar: 'لوحة التحكم', en: 'Control Panel' }, action: 'showAdminLogin', icon: 'fa-shield-alt', type: 'outline' },
      { label: { ar: 'عرض الباقات', en: 'View Packages' }, action: 'scrollPackages', icon: 'fa-box', type: 'outline' },
    ],
    stats: [
      { number: '+50', label: { ar: 'عميل يثق بنا', en: 'Clients Trust Us' } },
      { number: '99%', label: { ar: 'رضا العملاء', en: 'Client Satisfaction' } },
      { number: '<i class=\'fas fa-shield-alt\'></i>', label: { ar: 'نظام آمن', en: 'Secure System' } },
    ],
  },
  packagesSection: {
    label: { ar: 'باقاتنا', en: 'Our Packages' },
    title: { ar: 'اختر الباقة المناسبة لك', en: 'Choose Your Package' },
    description: { ar: 'باقات مرنة تناسب احتياجاتك مع أفضل الأسعار', en: 'Flexible packages that suit your needs' },
  },
  stepsSection: {
    label: { ar: 'كيف تعمل', en: 'How It Works' },
    title: { ar: 'ثلاث خطوات للبدء', en: 'Three Steps to Start' },
    description: { ar: 'عملية بسيطة وسريعة لبدء استخدام النظام', en: 'Simple and quick process to get started' },
    steps: [
      { number: '1', icon: 'fa-phone-alt', title: { ar: 'اشترك معنا', en: 'Subscribe' }, desc: { ar: 'تواصل مع خدمة العملاء واختر باقتك', en: 'Contact customer service and choose your package' } },
      { number: '2', icon: 'fa-id-card', title: { ar: 'استلم بيانات الدخول', en: 'Get Credentials' }, desc: { ar: 'سيتم تزويدك برقم مستخدم وكلمة سر خاصة بك', en: 'You will receive a User ID and Password' } },
      { number: '3', icon: 'fa-laptop', title: { ar: 'ادر موقفك بكل سهولة', en: 'Manage Easily' }, desc: { ar: 'سجل دخولك وتابع اشتراكك وبياناتك', en: 'Login and manage your subscription and data' } },
    ],
  },
  contactSection: {
    title: { ar: 'خدمة العملاء', en: 'Customer Service' },
    description: { ar: 'للاشتراك أو التجديد أو أي استفسار، يرجى التواصل معنا:', en: 'For subscription, renewal, or any inquiries, please contact us:' },
    phone: '01551096854',
    icon: 'fa-headset',
  },
  footer: {
    text: { ar: '© 2026 جميع الحقوق محفوظة. Compound Parking Management System', en: '© 2026 All Rights Reserved. Compound Parking Management System' },
  },
  welcome: {
    title: { ar: 'مرحباً بك في نظام إدارة المواقف', en: 'Welcome to Parking Management System' },
    desc: { ar: 'نظام متكامل لإدارة مواقف السيارات في مجمعاتك السكنية بكل سهولة وأمان', en: 'A complete system for managing parking in your residential compound with ease and security' },
    features: [
      { ar: 'إدارة الاشتراكات والعملاء بسهولة', en: 'Easily manage subscriptions and clients' },
      { ar: 'باقات مرنة تناسب احتياجاتك', en: 'Flexible packages to suit your needs' },
      { ar: 'دعم فني 24 ساعة', en: '24-Hour Support' },
      { ar: 'نظام آمن وموثوق لإدارة الإيرادات', en: 'Secure and reliable revenue management' },
    ],
  },
};

var siteContent = {};

var CONTENT_FIXES = [
  ['دعم فني 24/7', 'دعم فني 24 ساعة'],
  ['دعم فني ٢٤/٧', 'دعم فني 24 ساعة'],
  ['دعم 24/7', 'دعم فني 24 ساعة'],
  ['دعم ٢٤/٧', 'دعم فني 24 ساعة'],
  ['دعم فني متواصل', 'دعم فني 24 ساعة'],
  ['دعم فني على مدار الساعة', 'دعم فني 24 ساعة'],
  ['24/7 Support', '24-Hour Support'],
];

function migrateContent(obj) {
  if (typeof obj === 'string') {
    var s = obj;
    CONTENT_FIXES.forEach(function(pair) { s = s.split(pair[0]).join(pair[1]); });
    return s;
  }
  if (Array.isArray(obj)) return obj.map(migrateContent);
  if (obj && typeof obj === 'object') {
    var out = {};
    for (var k in obj) out[k] = migrateContent(obj[k]);
    return out;
  }
  return obj;
}

function initContent() {
  var saved = Storage.get('content', null);
  if (saved) {
    var fixed = migrateContent(saved);
    siteContent = fixed;
    if (JSON.stringify(fixed) !== JSON.stringify(saved)) Storage.set('content', fixed);
  }
  else { siteContent = JSON.parse(JSON.stringify(defaultContent)); Storage.set('content', siteContent); }
}

function resetContent() {
  siteContent = JSON.parse(JSON.stringify(defaultContent));
  Storage.set('content', siteContent);
  renderContent();
}

function renderContent() {
  var c = siteContent;
  var l = currentLang;

  var el = function(id) { return document.getElementById(id); };
  var txt = function(id, obj) { var e = el(id); if (e) e.textContent = obj[l] || obj.ar; };

  txt('heroBadge', c.hero.badge);
  txt('heroTitle', c.hero.title);
  txt('heroSubtitle', c.hero.subtitle);

  var ctaEl = el('heroCta');
  if (ctaEl) {
    ctaEl.innerHTML = c.hero.cta.map(function(b) {
      var cls = 'btn btn-' + b.type + ' btn-lg' + (b.type === 'outline' ? ' btn-white' : '');
      var label = b.label[l] || b.label.ar;
      if (b.action === 'scrollPackages') {
        return '<a href="#packagesSection" class="' + cls + '"><i class="fas ' + b.icon + '"></i><span>' + label + '</span></a>';
      }
      return '<button class="' + cls + '" onclick="' + b.action + '()"><i class="fas ' + b.icon + '"></i><span>' + label + '</span></button>';
    }).join('');
  }

  var statsEl = el('heroStats');
  if (statsEl) {
    statsEl.innerHTML = c.hero.stats.map(function(s) {
      return '<div class="hero-stat"><span class="hero-stat-num">' + s.number + '</span><span class="hero-stat-label">' + (s.label[l] || s.label.ar) + '</span></div>';
    }).join('');
  }

  txt('packagesLabel', c.packagesSection.label);
  txt('packagesTitle', c.packagesSection.title);
  txt('packagesDesc', c.packagesSection.description);

  txt('stepsLabel', c.stepsSection.label);
  txt('stepsTitle', c.stepsSection.title);
  txt('stepsDesc', c.stepsSection.description);

  var stepsGrid = el('stepsGrid');
  if (stepsGrid) {
    var stepsHtml = [];
    c.stepsSection.steps.forEach(function(s, i) {
      if (i > 0) stepsHtml.push('<div class="step-connector"><i class="fas fa-arrow-left"></i></div>');
      stepsHtml.push('<div class="step-card"><div class="step-number">' + s.number + '</div><div class="step-icon"><i class="fas ' + s.icon + '"></i></div><h4>' + (s.title[l] || s.title.ar) + '</h4><p>' + (s.desc[l] || s.desc.ar) + '</p></div>');
    });
    stepsGrid.innerHTML = stepsHtml.join('');
  }

  txt('contactTitle', c.contactSection.title);
  txt('contactDesc', c.contactSection.description);
  var contactPhone = el('contactPhone');
  if (contactPhone) {
    contactPhone.innerHTML = '<i class="fas fa-phone-alt"></i><a href="tel:' + c.contactSection.phone + '">' + c.contactSection.phone + '</a>';
  }

  txt('footerText', c.footer.text);

  /* Welcome modal from CMS */
  var welcomeTitle = el('welcomeTitle');
  if (welcomeTitle && c.welcome) {
    welcomeTitle.textContent = c.welcome.title[l] || c.welcome.title.ar;
  }
  var welcomeDesc = el('welcomeDesc');
  if (welcomeDesc && c.welcome) {
    welcomeDesc.textContent = c.welcome.desc[l] || c.welcome.desc.ar;
  }
  var welcomeFeatures = el('welcomeFeatures');
  if (welcomeFeatures && c.welcome && c.welcome.features) {
    welcomeFeatures.innerHTML = c.welcome.features.map(function(f) {
      return '<li><i class="fas fa-check-circle"></i> ' + (f[l] || f.ar) + '</li>';
    }).join('');
  }
}

// ============================================================
// LANGUAGE
// ============================================================
function t(key) { return translations[currentLang]?.[key] || key; }

function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  Storage.setLanguage(currentLang);
  applyLanguage();
}

function applyLanguage() {
  const html = document.documentElement;
  html.lang = currentLang;
  html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });

  document.getElementById('landingLangLabel').textContent = currentLang === 'ar' ? 'English' : 'العربية';
  document.getElementById('headerLangLabel').textContent = currentLang === 'ar' ? 'English' : 'العربية';
  document.getElementById('clientLangLabel').textContent = currentLang === 'ar' ? 'English' : 'العربية';

  renderContent();

  renderClientsTable();
  renderRevenueTable();
  renderRequestsTable();
  renderVisitsTable();
  updateStats();
  updateSettingsInfo();
  document.querySelectorAll('.package-price .price').forEach((el, i) => {
    const prices = [300, 800, 1500, 2800];
    if (i < prices.length) el.textContent = prices[i];
  });
}

// ============================================================
// LANDING <-> SIGN IN
// ============================================================
function showSignIn() {
  document.getElementById('landingPage').classList.remove('active');
  document.getElementById('landingPage').classList.add('hidden');
  document.getElementById('signInPage').classList.remove('hidden');
  document.getElementById('signInPage').classList.add('active');
  document.getElementById('signinForm').reset();
  document.getElementById('signinError').classList.add('hidden');
}

function hideSignIn() {
  document.getElementById('signInPage').classList.remove('active');
  document.getElementById('signInPage').classList.add('hidden');
  document.getElementById('landingPage').classList.remove('hidden');
  document.getElementById('landingPage').classList.add('active');
  document.getElementById('signinForm').reset();
  document.getElementById('signinError').classList.add('hidden');
}

// ============================================================
// AUTHENTICATION
// ============================================================
function handleSignIn(e) {
  e.preventDefault();
  showSignInLoading();
  var errorEl = document.getElementById('signinError');
  var errorMsg = document.getElementById('signinErrorMsg');
  errorEl.classList.add('hidden');

  var userId = document.getElementById('signinUserId').value.trim();
  var password = document.getElementById('signinPassword').value.trim();

  setTimeout(function() {
    // Admin login via sign-in page (backup path)
    if (userId.toLowerCase() === 'admin' && password === 'admin123') {
      hideSignInLoading();
      isAdminSession = true;
      currentUser = { fullName: 'Admin', userId: 'admin' };
      Storage.setCurrentUser({ role: 'admin', fullName: 'Admin', userId: 'admin' });
      showAdminApp();
      return;
    }

    // Client login
    checkExpiredSubscriptions();
    var clients = Storage.getClients();
    var client = clients.find(function(c) { return c.userId === userId && c.password === password; });

    if (!client) {
      hideSignInLoading();
      errorEl.classList.remove('hidden');
      errorMsg.textContent = t('signInError');
      return;
    }

    var isExpired = client.status === 'expired' || new Date(client.expirationDate) < new Date();
    if (isExpired) {
      if (client.status !== 'expired') { client.status = 'expired'; Storage.setClients(clients); }
      hideSignInLoading();
      errorEl.classList.remove('hidden');
      errorMsg.textContent = t('expiredSubMessage');
      return;
    }

    hideSignInLoading();
    errorEl.classList.add('hidden');
    isAdminSession = false;
    currentUser = client;
    Storage.setCurrentUser({ role: 'client', ...client });
    showClientApp(client);
  }, 400);
}

// ============================================================
// ADMIN LOGIN (separate modal)
// ============================================================
function showAdminLogin() {
  var modal = document.getElementById('adminLoginModal');
  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  document.getElementById('adminPasswordInput').value = '';
  document.getElementById('adminLoginError').classList.add('hidden');
  setTimeout(function() { document.getElementById('adminPasswordInput').focus(); }, 100);
}

function closeAdminLogin() {
  var modal = document.getElementById('adminLoginModal');
  modal.classList.add('hidden');
  modal.style.display = '';
}

function handleAdminLogin(e) {
  e.preventDefault();
  var password = document.getElementById('adminPasswordInput').value.trim();
  if (password === 'admin123') {
    closeAdminLogin();
    localStorage.setItem('parking_adminSession', JSON.stringify({ loggedIn: true, time: Date.now() }));
    window.location.href = 'admin.html';
  } else {
    document.getElementById('adminLoginError').classList.remove('hidden');
    document.getElementById('adminPasswordInput').value = '';
    document.getElementById('adminPasswordInput').focus();
  }
}

// ============================================================
// ADMIN APP
// ============================================================
function showAdminApp() {
  hideAllApps();
  document.getElementById('appContainer').classList.remove('hidden');
  showPage('home');
  updateStats();
}

function adminSignOut() {
  isAdminSession = false;
  currentUser = null;
  Storage.clearCurrentUser();
  document.getElementById('appContainer').classList.add('hidden');
  document.getElementById('signInPage').classList.remove('hidden');
  document.getElementById('signInPage').classList.add('active');
  document.getElementById('landingPage').classList.remove('active');
  document.getElementById('landingPage').classList.add('hidden');
  document.getElementById('signinForm').reset();
  document.getElementById('signinError').classList.add('hidden');
}

// ============================================================
// CLIENT APP
// ============================================================
function showClientApp(client) {
  hideAllApps();
  document.getElementById('clientApp').classList.remove('hidden');

  document.getElementById('clientWelcomeName').textContent = client.fullName;

  const formatDate = (iso) => {
    const d = new Date(iso);
    const opts = { year: 'numeric', month: 'long', day: 'numeric' };
    return d.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', opts);
  };

  document.getElementById('clientDisplayUserId').textContent = client.userId;
  document.getElementById('clientDisplayName').textContent = client.fullName;
  document.getElementById('clientDisplayCar').textContent = client.carDetails;
  document.getElementById('clientDisplayPlate').textContent = client.licensePlate;
  document.getElementById('clientDisplayPhone1').textContent = client.primaryPhone;
  document.getElementById('clientDisplayPhone2').textContent = client.secondaryPhone || '---';
  document.getElementById('clientDisplayPackage').textContent = packages[client.package]?.label[currentLang] || client.package;
  document.getElementById('clientDisplayAmount').textContent = client.amount + ' EGP';
  document.getElementById('clientDisplayStart').textContent = formatDate(client.startDate);
  document.getElementById('clientDisplayExpiry').textContent = formatDate(client.expirationDate);

  const statusBadge = document.getElementById('clientStatusBadge');
  const st = getSubscriptionStatus(client);
  const stMap = {
    active: { label: t('active'), cls: 'status-active', icon: 'fa-check-circle' },
    expired: { label: t('expired'), cls: 'status-expired', icon: 'fa-exclamation-circle' },
    pending: { label: t('pendingRenewal'), cls: 'status-pending', icon: 'fa-hourglass-half' },
  }[st] || { label: t('expired'), cls: 'status-expired', icon: 'fa-exclamation-circle' };
  statusBadge.innerHTML = `<span class="status-badge ${stMap.cls}"><i class="fas ${stMap.icon}"></i> ${stMap.label}</span>`;

  renderMyRequests();
}

function renderMyRequests() {
  const list = document.getElementById('myRequestsList');
  if (!list || !currentUser) return;
  const mine = Storage.getVisits().filter(r => r.clientId === currentUser.userId).slice().reverse();

  if (mine.length === 0) {
    list.innerHTML = `<p class="my-requests-empty"><i class="fas fa-inbox"></i> ${t('noRequestsYou')}</p>`;
    return;
  }

  const fmt = (iso) => new Date(iso).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  const stMap = {
    pending: { label: t('statusPending'), cls: 'status-pending', icon: 'fa-clock' },
    approved: { label: t('statusApproved'), cls: 'status-active', icon: 'fa-check-circle' },
    rejected: { label: t('statusRejected'), cls: 'status-expired', icon: 'fa-times-circle' },
  };

  list.innerHTML = mine.map(r => `
    <div class="my-request-item">
      <div class="my-req-head">
        <strong><i class="fas fa-user-friends"></i> ${escHtml(r.visitorName)}</strong>
        <span class="status-badge ${stMap[r.status].cls}"><i class="fas ${stMap[r.status].icon}"></i> ${stMap[r.status].label}</span>
      </div>
      <div class="my-req-info">
        <span>${fmt(r.date)}</span>
        ${r.approvalCode && r.status === 'approved' ? `<span class="my-req-code"><i class="fas fa-key"></i> ${t('approvalCode')}: <code dir="ltr">${escHtml(r.approvalCode)}</code></span>` : ''}
      </div>
      ${r.status === 'approved' ? `<button class="btn btn-sm btn-success" onclick="openVisitCodeModal('${r.id}')"><i class="fas fa-unlock"></i> ${t('receiveCode')}</button>` : ''}
    </div>
  `).join('');
}

// ============================================================
// VISIT REQUESTS (Client)
// ============================================================
function openVisitorRequestModal() {
  if (!currentUser) return;
  const modal = document.getElementById('visitorRequestModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
    document.getElementById('visitorRequestForm').reset();
  }
}

function closeVisitorRequestModal() {
  const modal = document.getElementById('visitorRequestModal');
  if (modal) { modal.classList.add('hidden'); modal.style.display = ''; }
}

function handleVisitorRequest(e) {
  e.preventDefault();
  if (!currentUser) { showToast(t('signInError'), 'error'); return; }

  const visitorName = document.getElementById('visitVisitorName').value.trim();
  const carModel = document.getElementById('visitCarModel').value.trim();
  const stayDuration = document.getElementById('visitStayDuration').value.trim();
  const visitDate = document.getElementById('visitDate').value;

  if (!visitorName || !carModel || !stayDuration || !visitDate) {
    showToast(t('fillAllFields'), 'error'); return;
  }

  const visits = Storage.getVisits();
  visits.push({
    id: 'VISIT-' + Math.floor(100000 + Math.random() * 900000),
    clientId: currentUser.userId,
    clientName: currentUser.fullName,
    visitorName: visitorName,
    carModel: carModel,
    stayDuration: stayDuration,
    visitDate: visitDate,
    date: new Date().toISOString(),
    status: 'pending',
  });
  Storage.setVisits(visits);
  closeVisitorRequestModal();
  renderMyRequests();
  showToast(t('requestSent'), 'success');
}

function openVisitCodeModal(reqId) {
  const modal = document.getElementById('visitCodeModal');
  if (!modal) return;
  modal.setAttribute('data-req-id', reqId);
  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  const form = document.getElementById('visitCodeForm');
  if (form) form.reset();
}

function closeVisitCodeModal() {
  const modal = document.getElementById('visitCodeModal');
  if (modal) { modal.classList.add('hidden'); modal.style.display = ''; }
}

function handleVisitCodeUnlock(e) {
  e.preventDefault();
  if (!currentUser) { showToast(t('signInError'), 'error'); return; }

  const modal = document.getElementById('visitCodeModal');
  const reqId = modal ? modal.getAttribute('data-req-id') : '';
  const entered = document.getElementById('visitApprovalCodeInput').value.trim().toUpperCase();
  if (!entered) { showToast(t('fillAllFields'), 'error'); return; }

  const visits = Storage.getVisits();
  const visit = visits.find(v => v.id === reqId && v.clientId === currentUser.userId);
  if (!visit || visit.status !== 'approved' || visit.approvalCode !== entered) {
    showToast(t('wrongApprovalCode'), 'error'); return;
  }

  if (!visit.visitCode) {
    visit.visitCode = randomVisitCode();
    Storage.setVisits(visits);
  }
  closeVisitCodeModal();
  showVisitQr(visit);
  showToast(t('visitCodeUnlocked'), 'success');
}

function showVisitQr(visit) {
  const modal = document.getElementById('visitQrModal');
  document.getElementById('visitCodeValue').textContent = visit.visitCode;
  document.getElementById('visitQrVisitorName').textContent = visit.visitorName;
  document.getElementById('visitQrCarModel').textContent = visit.carModel;
  document.getElementById('visitQrDate').textContent = visit.visitDate;
  const qrContainer = document.getElementById('visitQrContainer');
  qrContainer.innerHTML = '';
  try {
    if (typeof QRCode !== 'undefined') {
      new QRCode(qrContainer, { text: visit.visitCode, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.M });
    } else {
      qrContainer.innerHTML = '<div class="pass-qr-fallback"><i class="fas fa-qrcode"></i><span>' + visit.visitCode + '</span></div>';
    }
  } catch (err) {
    qrContainer.innerHTML = '<div class="pass-qr-fallback"><i class="fas fa-qrcode"></i><span>' + visit.visitCode + '</span></div>';
  }
  modal.classList.remove('hidden');
  modal.style.display = 'flex';
}

function closeVisitQrModal() {
  const modal = document.getElementById('visitQrModal');
  if (modal) { modal.classList.add('hidden'); modal.style.display = ''; }
}

function clientSignOut() {
  currentUser = null;
  Storage.clearCurrentUser();
  document.getElementById('clientApp').classList.add('hidden');
  document.getElementById('signInPage').classList.remove('hidden');
  document.getElementById('signInPage').classList.add('active');
  document.getElementById('landingPage').classList.remove('active');
  document.getElementById('landingPage').classList.add('hidden');
  document.getElementById('signinForm').reset();
  document.getElementById('signinError').classList.add('hidden');
}

// ============================================================
// CHECK AUTH ON LOAD
// ============================================================
function checkAuth() {
  const saved = Storage.getCurrentUser();
  if (saved) {
    if (saved.role === 'admin') {
      isAdminSession = true;
      currentUser = saved;
      showAdminApp();
      return;
    }
    if (saved.role === 'client') {
      checkExpiredSubscriptions();
      const clients = Storage.getClients();
      const client = clients.find(c => c.userId === saved.userId);
      if (client && client.status === 'active' && new Date(client.expirationDate) >= new Date()) {
        currentUser = client;
        showClientApp(client);
        return;
      }
      Storage.clearCurrentUser();
    }
  }
  // Show landing
  document.getElementById('landingPage').classList.remove('hidden');
  document.getElementById('landingPage').classList.add('active');
}

function hideAllApps() {
  document.getElementById('appContainer').classList.add('hidden');
  document.getElementById('clientApp').classList.add('hidden');
  document.getElementById('signInPage').classList.add('hidden');
  document.getElementById('signInPage').classList.remove('active');
  document.getElementById('landingPage').classList.add('hidden');
  document.getElementById('landingPage').classList.remove('active');
}

// ============================================================
// PAGE NAVIGATION (Admin)
// ============================================================
function showPage(page) {
  document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const pageMap = { home: 'homePage', addClient: 'addClientPage', clients: 'clientsPage', expired: 'expiredPage', cashier: 'cashierPage', requests: 'requestsPage', visits: 'visitsPage', settings: 'settingsPage' };
  const el = document.getElementById(pageMap[page]);
  if (el) el.classList.add('active');

  const link = document.querySelector(`.nav-link[data-page="${page}"]`);
  if (link) link.classList.add('active');

  if (page === 'clients') { checkExpiredSubscriptions(); renderClientsTable(); }
  if (page === 'expired') { checkExpiredSubscriptions(); renderExpiredTable(); }
  if (page === 'cashier') renderRevenueTable();
  if (page === 'requests') renderRequestsTable();
  if (page === 'visits') renderVisitsTable();
  if (page === 'home') updateStats();
  if (page === 'settings') loadSettings();

  document.getElementById('appContainer').classList.remove('sidebar-open');
}

function toggleSidebar() {
  const app = document.getElementById('appContainer');
  if (window.innerWidth <= 768) app.classList.toggle('sidebar-open');
  else app.classList.toggle('sidebar-collapsed');
}

// ============================================================
// USER ID GENERATION
// ============================================================
function generateUserId() {
  const clients = Storage.getClients();
  let id;
  let attempts = 0;
  do {
    id = 'USR-' + Math.floor(10000 + Math.random() * 90000);
    attempts++;
    if (attempts > 1000) break;
  } while (clients.some(c => c.userId === id));
  document.getElementById('generatedUserId').value = id;
  showToast(t('idGenerated'), 'info');
  updatePackageDetails();
}

// ============================================================
// PACKAGE CALCULATIONS
// ============================================================
function updatePackageDetails() {
  const pkg = document.getElementById('clientPackage').value;
  const expiryInput = document.getElementById('expirationDate');
  const amountInput = document.getElementById('amountPaid');
  if (!pkg) { expiryInput.value = ''; amountInput.value = ''; return; }
  const pkgData = packages[pkg];
  if (!pkgData) return;
  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + pkgData.days);
  expiryInput.value = expiryDate.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  amountInput.value = pkgData.price + ' EGP';
}

// ============================================================
// ADD CLIENT
// ============================================================
function handleAddClient(e) {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const car = document.getElementById('carDetails').value.trim();
  const plate = document.getElementById('licensePlate').value.trim();
  const phone1 = document.getElementById('primaryPhone').value.trim();
  const phone2 = document.getElementById('secondaryPhone').value.trim();
  const pkg = document.getElementById('clientPackage').value;
  const userId = document.getElementById('generatedUserId').value.trim();
  const password = document.getElementById('password').value;
  const confirmPass = document.getElementById('confirmPassword').value;

  if (!name || !car || !plate || !phone1 || !pkg || !userId || !password || !confirmPass) {
    showToast(t('fillAllFields'), 'error'); return;
  }
  if (!userId.startsWith('USR-')) { generateUserId(); showToast(t('userIdRequired'), 'error'); return; }
  if (password !== confirmPass) { document.getElementById('passwordError').classList.remove('hidden'); return; }
  document.getElementById('passwordError').classList.add('hidden');

  const clients = Storage.getClients();
  if (clients.some(c => c.userId === userId)) { showToast('User ID already exists.', 'error'); return; }

  const pkgData = packages[pkg];
  const startDate = new Date();
  const expiryDate = new Date(startDate);
  expiryDate.setDate(expiryDate.getDate() + pkgData.days);

  const newClient = {
    id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
    fullName: name, carDetails: car, licensePlate: plate, primaryPhone: phone1, secondaryPhone: phone2,
    userId, password, package: pkg, amount: pkgData.price,
    startDate: startDate.toISOString(), expirationDate: expiryDate.toISOString(),
    status: 'active', createdAt: startDate.toISOString(),
  };

  clients.push(newClient);
  Storage.setClients(clients);

  const revenue = Storage.getRevenue();
  revenue.push({ id: newClient.id, clientName: name, userId, package: pkg, amount: pkgData.price, date: new Date().toISOString(), type: 'new' });
  Storage.setRevenue(revenue);

  showToast(t('clientSaved'), 'success');
  resetClientForm();
  updateStats();
}

function resetClientForm() {
  document.getElementById('addClientForm').reset();
  document.getElementById('generatedUserId').value = '';
  document.getElementById('expirationDate').value = '';
  document.getElementById('amountPaid').value = '';
  document.getElementById('passwordError').classList.add('hidden');
}

// ============================================================
// CLIENTS TABLE
// ============================================================
function getSubscriptionStatus(c) {
  if (!c) return 'expired';
  const now = new Date();
  const exp = new Date(c.expirationDate);
  if (c.status === 'expired' || exp < now) return 'expired';
  const daysLeft = (exp - now) / 86400000;
  if (daysLeft <= 7) return 'pending';
  return 'active';
}

function renderClientsTable() {
  let clients = Storage.getClients();
  const search = document.getElementById('clientsSearch').value.trim().toLowerCase();
  if (search) clients = clients.filter(c => c.fullName.toLowerCase().includes(search) || c.userId.toLowerCase().includes(search) || c.primaryPhone.includes(search));

  const tbody = document.getElementById('clientsTableBody');
  const noMsg = document.getElementById('noClientsMsg');
  if (clients.length === 0) { tbody.innerHTML = ''; noMsg.classList.remove('hidden'); return; }
  noMsg.classList.add('hidden');

  const fmt = (iso) => new Date(iso).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  const pkgLabel = (p) => packages[p]?.label[currentLang] || p;

  tbody.innerHTML = clients.map((c, i) => {
    if (c.status === 'active' && new Date(c.expirationDate) < new Date()) c.status = 'expired';
    const st = getSubscriptionStatus(c);
    const stMap = {
      active: { label: t('active'), cls: 'status-active', icon: 'fa-check-circle' },
      expired: { label: t('expired'), cls: 'status-expired', icon: 'fa-exclamation-circle' },
      pending: { label: t('pendingRenewal'), cls: 'status-pending', icon: 'fa-hourglass-half' },
    }[st] || { label: t('expired'), cls: 'status-expired', icon: 'fa-exclamation-circle' };
    return `<tr>
      <td>${i+1}</td>
      <td><strong>${escHtml(c.fullName)}</strong></td>
      <td>${escHtml(c.carDetails)}<br><small>${escHtml(c.licensePlate)}</small></td>
      <td>${escHtml(c.primaryPhone)}${c.secondaryPhone ? '<br><small>'+escHtml(c.secondaryPhone)+'</small>' : ''}</td>
      <td><code>${escHtml(c.userId)}</code></td>
      <td>${pkgLabel(c.package)}</td>
      <td>${c.amount} EGP</td>
      <td>${fmt(c.expirationDate)}</td>
      <td><span class="status-badge ${stMap.cls}"><i class="fas ${stMap.icon}"></i> ${stMap.label}</span></td>
      <td>
        <div style="display:flex;gap:4px;">
          <button class="action-btn" onclick="openEditModal('${c.id}')" title="Edit"><i class="fas fa-edit"></i></button>
          <button class="action-btn renew" onclick="renewClient('${c.id}')" title="${t('renew')}"><i class="fas fa-sync-alt"></i></button>
          <button class="action-btn danger" onclick="deleteClient('${c.id}')" title="${t('delete')}"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>`;
  }).join('');
  Storage.setClients(clients);
}

function escHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

// ============================================================
// CLIENT CRUD
// ============================================================
function deleteClient(id) {
  const client = Storage.getClients().find(c => c.id === id);
  if (!client || !confirm(t('confirmDelete')+' ('+client.fullName+')')) return;
  Storage.setClients(Storage.getClients().filter(c => c.id !== id));
  Storage.setRevenue(Storage.getRevenue().filter(r => r.id !== id));
  showToast(t('clientDeleted'), 'success');
  renderClientsTable();
  updateStats();
}

function renewClient(id) {
  const clients = Storage.getClients();
  const client = clients.find(c => c.id === id);
  if (!client || !confirm(t('renewConfirm')+' ('+client.fullName+')')) return;
  const pkgData = packages[client.package];
  if (!pkgData) return;
  const base = new Date(client.expirationDate) > new Date() ? new Date(client.expirationDate) : new Date();
  const ne = new Date(base);
  ne.setDate(ne.getDate() + pkgData.days);
  client.expirationDate = ne.toISOString();
  client.status = 'active';
  client.startDate = new Date().toISOString();
  Storage.setClients(clients);
  const rev = Storage.getRevenue();
  rev.push({ id: client.id, clientName: client.fullName, userId: client.userId, package: client.package, amount: pkgData.price, date: new Date().toISOString(), type: 'renewal' });
  Storage.setRevenue(rev);
  showToast(t('renewSuccess'), 'success');
  renderClientsTable();
  updateStats();
}

// ============================================================
// EDIT CLIENT MODAL
// ============================================================
function openEditModal(id) {
  const client = Storage.getClients().find(c => c.id === id);
  if (!client) return;
  document.getElementById('editClientId').value = id;
  document.getElementById('editName').value = client.fullName;
  document.getElementById('editCar').value = client.carDetails;
  document.getElementById('editPlate').value = client.licensePlate;
  document.getElementById('editPhone1').value = client.primaryPhone;
  document.getElementById('editPhone2').value = client.secondaryPhone || '';
  document.getElementById('editPassword').value = client.password;
  document.getElementById('editPackage').value = client.package;
  document.getElementById('editExpiry').value = new Date(client.expirationDate).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  document.getElementById('editModal').classList.remove('hidden');
}

function closeEditModal() {
  document.getElementById('editModal').classList.add('hidden');
}

function updateEditExpiry() {
  const pkg = document.getElementById('editPackage').value;
  const pkgData = packages[pkg];
  if (!pkgData) return;
  const ed = new Date();
  ed.setDate(ed.getDate() + pkgData.days);
  document.getElementById('editExpiry').value = ed.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function handleEditClient(e) {
  e.preventDefault();
  const id = document.getElementById('editClientId').value;
  const clients = Storage.getClients();
  const client = clients.find(c => c.id === id);
  if (!client) return;

  client.fullName = document.getElementById('editName').value.trim();
  client.carDetails = document.getElementById('editCar').value.trim();
  client.licensePlate = document.getElementById('editPlate').value.trim();
  client.primaryPhone = document.getElementById('editPhone1').value.trim();
  client.secondaryPhone = document.getElementById('editPhone2').value.trim();
  client.password = document.getElementById('editPassword').value.trim();
  const newPkg = document.getElementById('editPackage').value;
  if (newPkg !== client.package) {
    client.package = newPkg;
    client.amount = packages[newPkg].price;
    const ed = new Date();
    ed.setDate(ed.getDate() + packages[newPkg].days);
    client.expirationDate = ed.toISOString();
  }
  client.status = new Date(client.expirationDate) >= new Date() ? 'active' : 'expired';

  Storage.setClients(clients);
  closeEditModal();
  showToast(t('clientUpdated'), 'success');
  renderClientsTable();
  updateStats();
}

// ============================================================
// EXPIRED SUBSCRIPTIONS (Admin)
// ============================================================
function renderExpiredTable() {
  let clients = Storage.getClients().filter(c => c.status === 'expired' || new Date(c.expirationDate) < new Date());
  const search = document.getElementById('expiredSearch').value.trim().toLowerCase();
  if (search) clients = clients.filter(c => c.fullName.toLowerCase().includes(search) || c.userId.toLowerCase().includes(search));

  const tbody = document.getElementById('expiredTableBody');
  const noMsg = document.getElementById('noExpiredMsg');
  if (clients.length === 0) { tbody.innerHTML = ''; noMsg.classList.remove('hidden'); return; }
  noMsg.classList.add('hidden');

  const fmt = (iso) => new Date(iso).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  const pkgLabel = (p) => packages[p]?.label[currentLang] || p;

  tbody.innerHTML = clients.map((c, i) => `
    <tr>
      <td>${i+1}</td>
      <td><strong>${escHtml(c.fullName)}</strong></td>
      <td>${escHtml(c.carDetails)}<br><small>${escHtml(c.licensePlate)}</small></td>
      <td>${escHtml(c.primaryPhone)}</td>
      <td><code>${escHtml(c.userId)}</code></td>
      <td>${pkgLabel(c.package)}</td>
      <td>${c.amount} EGP</td>
      <td>${fmt(c.expirationDate)}</td>
      <td>
        <button class="btn btn-sm btn-success" onclick="openRenewModal('${c.id}')">
          <i class="fas fa-sync-alt"></i> ${t('renew')}
        </button>
      </td>
    </tr>
  `).join('');
}

// ============================================================
// RENEW EXPIRED MODAL
// ============================================================
function openRenewModal(id) {
  const client = Storage.getClients().find(c => c.id === id);
  if (!client) return;
  document.getElementById('renewClientId').value = id;
  document.getElementById('renewPackage').value = 'monthly';
  document.getElementById('renewClientInfo').innerHTML = `
    <p><strong>${t('name')}:</strong> ${escHtml(client.fullName)}</p>
    <p><strong>${t('userIdCol')}:</strong> ${escHtml(client.userId)}</p>
    <p><strong>${t('expiry')}:</strong> ${new Date(client.expirationDate).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
  `;
  updateRenewDetails();
  document.getElementById('renewExpiredModal').classList.remove('hidden');
}

function closeRenewModal() {
  document.getElementById('renewExpiredModal').classList.add('hidden');
}

function updateRenewDetails() {
  const pkg = document.getElementById('renewPackage').value;
  const pkgData = packages[pkg];
  if (!pkgData) return;
  const ed = new Date();
  ed.setDate(ed.getDate() + pkgData.days);
  document.getElementById('renewExpiryDisplay').value = ed.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  document.getElementById('renewAmountDisplay').value = pkgData.price + ' EGP';
}

function handleRenewExpired(e) {
  e.preventDefault();
  const id = document.getElementById('renewClientId').value;
  const pkg = document.getElementById('renewPackage').value;
  const pkgData = packages[pkg];
  if (!pkgData) return;

  const clients = Storage.getClients();
  const client = clients.find(c => c.id === id);
  if (!client) return;

  const ed = new Date();
  ed.setDate(ed.getDate() + pkgData.days);

  client.package = pkg;
  client.amount = pkgData.price;
  client.expirationDate = ed.toISOString();
  client.startDate = new Date().toISOString();
  client.status = 'active';

  Storage.setClients(clients);

  const rev = Storage.getRevenue();
  rev.push({ id: client.id, clientName: client.fullName, userId: client.userId, package: pkg, amount: pkgData.price, date: new Date().toISOString(), type: 'renewal' });
  Storage.setRevenue(rev);

  closeRenewModal();
  showToast(t('renewSuccess'), 'success');
  renderExpiredTable();
  renderClientsTable();
  updateStats();
}

// ============================================================
// CHECK EXPIRED
// ============================================================
function checkExpiredSubscriptions() {
  const clients = Storage.getClients();
  const now = new Date();
  let changed = false;
  clients.forEach(c => {
    if (c.status === 'active' && new Date(c.expirationDate) < now) { c.status = 'expired'; changed = true; }
  });
  if (changed) Storage.setClients(clients);
}

// ============================================================
// STATS
// ============================================================
function updateStats() {
  const clients = Storage.getClients();
  const now = new Date();
  clients.forEach(c => { if (c.status === 'active' && new Date(c.expirationDate) < now) c.status = 'expired'; });
  Storage.setClients(clients);

  const total = clients.length;
  const active = clients.filter(c => c.status === 'active').length;
  const expired = clients.filter(c => c.status === 'expired').length;

  const todayStr = new Date().toDateString();
  const todayRevenue = Storage.getRevenue().filter(r => new Date(r.date).toDateString() === todayStr).reduce((s, r) => s + r.amount, 0);

  document.getElementById('statTotalClients').textContent = total;
  document.getElementById('statActiveClients').textContent = active;
  document.getElementById('statExpiredClients').textContent = expired;
  document.getElementById('statTodayRevenue').textContent = todayRevenue + ' EGP';
}

// ============================================================
// REVENUE TABLE
// ============================================================
function renderRevenueTable() {
  const revenue = Storage.getRevenue();
  const todayStr = new Date().toDateString();
  const todayR = revenue.filter(r => new Date(r.date).toDateString() === todayStr);

  const tbody = document.getElementById('revenueTableBody');
  const noMsg = document.getElementById('noRevenueMsg');
  const totalEl = document.getElementById('todayTotalRevenue');
  const countEl = document.getElementById('todayTransactions');
  const dateEl = document.getElementById('todayDateDisplay');

  const now = new Date();
  dateEl.textContent = now.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  totalEl.textContent = todayR.reduce((s, r) => s + r.amount, 0) + ' EGP';
  countEl.textContent = todayR.length;

  if (todayR.length === 0) { tbody.innerHTML = ''; noMsg.classList.remove('hidden'); return; }
  noMsg.classList.add('hidden');

  const fmt = (iso) => new Date(iso).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  const pkgLabel = (p) => packages[p]?.label[currentLang] || p;

  tbody.innerHTML = todayR.map((r, i) => `
    <tr>
      <td>${i+1}</td>
      <td><strong>${escHtml(r.clientName)}</strong></td>
      <td><code>${escHtml(r.userId)}</code></td>
      <td>${pkgLabel(r.package)}</td>
      <td>${r.amount} EGP</td>
      <td>${fmt(r.date)}</td>
      <td><span class="status-badge status-active">${r.type === 'new' ? t('newSubscription') : t('renewal')}</span></td>
    </tr>
  `).join('');
}

// ============================================================
// VISIT REQUESTS (Admin)
// ============================================================
function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

function randomVisitCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function renderRequestsTable() {
  const requests = Storage.getVisits();
  const tbody = document.getElementById('requestsTableBody');
  const noMsg = document.getElementById('noRequestsMsg');
  if (!tbody || !noMsg) return;

  if (requests.length === 0) { tbody.innerHTML = ''; noMsg.classList.remove('hidden'); return; }
  noMsg.classList.add('hidden');

  const fmt = (iso) => new Date(iso).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

  const statusBadge = (st) => {
    if (st === 'approved') return `<span class="status-badge status-active"><i class="fas fa-check-circle"></i> ${t('statusApproved')}</span>`;
    if (st === 'rejected') return `<span class="status-badge status-expired"><i class="fas fa-times-circle"></i> ${t('statusRejected')}</span>`;
    return `<span class="status-badge status-pending"><i class="fas fa-clock"></i> ${t('statusPending')}</span>`;
  };

  const actions = (r) => {
    if (r.status === 'pending') {
      return `<button class="btn btn-sm btn-success" onclick="approveVisitRequest('${r.id}')"><i class="fas fa-check"></i></button>
              <button class="btn btn-sm btn-danger" onclick="rejectVisitRequest('${r.id}')"><i class="fas fa-times"></i></button>
              <button class="btn btn-sm btn-secondary" onclick="deleteVisitRequest('${r.id}')"><i class="fas fa-trash"></i></button>`;
    }
    return `<button class="btn btn-sm btn-secondary" onclick="deleteVisitRequest('${r.id}')"><i class="fas fa-trash"></i></button>`;
  };

  tbody.innerHTML = requests.slice().reverse().map((r, i) => `
    <tr>
      <td>${i+1}</td>
      <td><strong>${escHtml(r.clientName)}</strong></td>
      <td>${escHtml(r.visitorName)}</td>
      <td>${escHtml(r.carModel)}${r.approvalCode ? `<br><small class="approval-code-line"><i class="fas fa-key"></i> ${t('approvalCode')}: <code dir="ltr">${escHtml(r.approvalCode)}</code></small>` : ''}</td>
      <td>${escHtml(r.stayDuration)}</td>
      <td dir="ltr">${escHtml(r.visitDate)}</td>
      <td>${fmt(r.date)}</td>
      <td>${statusBadge(r.status)}</td>
      <td>${actions(r)}</td>
    </tr>
  `).join('');
}

function approveVisitRequest(id) {
  const visits = Storage.getVisits();
  const r = visits.find(x => x.id === id);
  if (r) {
    r.status = 'approved';
    r.approvalCode = r.approvalCode || randomVisitCode();
    Storage.setVisits(visits);
    showToast(t('requestApproved') + ' — ' + t('approvalCode') + ': ' + r.approvalCode, 'success');
    renderRequestsTable();
    renderVisitsTable();
  }
}

function rejectVisitRequest(id) {
  const visits = Storage.getVisits();
  const r = visits.find(x => x.id === id);
  if (r) { r.status = 'rejected'; Storage.setVisits(visits); showToast(t('requestRejected'), 'info'); renderRequestsTable(); renderVisitsTable(); }
}

function deleteVisitRequest(id) {
  const visits = Storage.getVisits().filter(x => x.id !== id);
  Storage.setVisits(visits);
  showToast(t('requestDeleted'), 'info');
  renderRequestsTable();
  renderVisitsTable();
}

function renderVisitsTable() {
  const tbody = document.getElementById('visitsTableBody');
  const noMsg = document.getElementById('noVisitsMsg');
  if (!tbody || !noMsg) return;

  const today = todayStr();
  const searchInput = document.getElementById('visitsSearch');
  const q = (searchInput ? searchInput.value : '').trim().toLowerCase();

  const visits = Storage.getVisits().filter(v => v.status === 'approved' && v.visitDate === today);

  const filtered = q
    ? visits.filter(v =>
        (v.visitCode && v.visitCode.toLowerCase().includes(q)) ||
        (v.visitorName && v.visitorName.toLowerCase().includes(q)) ||
        (v.clientName && v.clientName.toLowerCase().includes(q)))
    : visits;

  if (filtered.length === 0) { tbody.innerHTML = ''; noMsg.classList.remove('hidden'); return; }
  noMsg.classList.add('hidden');

  const fmt = (iso) => new Date(iso).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

  tbody.innerHTML = filtered.slice().reverse().map((v, i) => `
    <tr>
      <td>${i+1}</td>
      <td><strong>${escHtml(v.visitorName)}</strong></td>
      <td>${escHtml(v.carModel)}</td>
      <td>${escHtml(v.clientName)}</td>
      <td><code dir="ltr">${escHtml(v.visitCode || '---')}</code></td>
      <td>${fmt(v.date)}</td>
      <td><span class="status-badge status-active"><i class="fas fa-check-circle"></i> ${t('statusApproved')}</span></td>
    </tr>
  `).join('');
}

// ============================================================
// SETTINGS
// ============================================================
function loadSettings() {
  const s = Storage.getSettings();
  document.getElementById('settingsContactPhone').value = s.contactPhone || '01551096854';
  document.getElementById('settingsParkingName').value = s.parkingName || 'Parking Compound';
  document.getElementById('settingsMonthlyPrice').value = s.prices?.monthly || 300;
  document.getElementById('settings3MonthPrice').value = s.prices?.['3months'] || 800;
  document.getElementById('settings6MonthPrice').value = s.prices?.['6months'] || 1500;
  document.getElementById('settingsYearlyPrice').value = s.prices?.yearly || 2800;
  updateSettingsInfo();
}

function handleSaveSettings(e) {
  e.preventDefault();
  const s = {
    contactPhone: document.getElementById('settingsContactPhone').value.trim(),
    parkingName: document.getElementById('settingsParkingName').value.trim(),
    prices: {
      monthly: parseInt(document.getElementById('settingsMonthlyPrice').value) || 300,
      '3months': parseInt(document.getElementById('settings3MonthPrice').value) || 800,
      '6months': parseInt(document.getElementById('settings6MonthPrice').value) || 1500,
      yearly: parseInt(document.getElementById('settingsYearlyPrice').value) || 2800,
    }
  };
  Storage.setSettings(s);

  // Update runtime packages
  packages.monthly.price = s.prices.monthly;
  packages['3months'].price = s.prices['3months'];
  packages['6months'].price = s.prices['6months'];
  packages.yearly.price = s.prices.yearly;

  showToast(t('settingsSaved'), 'success');
  updateSettingsInfo();
}

function updateSettingsInfo() {
  const clients = Storage.getClients();
  const total = clients.length;
  const active = clients.filter(c => c.status === 'active').length;
  const expired = clients.filter(c => c.status === 'expired').length;
  const allRevenue = Storage.getRevenue().reduce((s, r) => s + r.amount, 0);

  document.getElementById('settingsTotalRevenue').textContent = allRevenue + ' EGP';
  document.getElementById('settingsTotalClients').textContent = total;
  document.getElementById('settingsActiveClients').textContent = active;
  document.getElementById('settingsExpiredClients').textContent = expired;
}

// ============================================================
// TOAST
// ============================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${message}`;
  container.appendChild(toast);
  setTimeout(() => { if (toast.parentNode) toast.remove(); }, 4000);
}

// ============================================================
// INIT
// ============================================================
/* ===== WELCOME OVERLAY ===== */
function initWelcome() {
  var dismissed = localStorage.getItem('parking_welcomeDismissed');
  if (!dismissed) {
    var ov = document.getElementById('welcomeOverlay');
    if (ov) { ov.classList.remove('hidden'); document.body.style.overflow = 'hidden'; }
  }
}

function dismissWelcome() {
  localStorage.setItem('parking_welcomeDismissed', 'true');
  var ov = document.getElementById('welcomeOverlay');
  if (ov) { ov.classList.add('hidden'); document.body.style.overflow = ''; }
}

/* ===== SCROLL REVEAL ===== */
function initScrollReveal() {
  var els = document.querySelectorAll('[data-reveal]');
  if (!els.length || !window.IntersectionObserver) {
    els.forEach(function(el) { el.classList.add('revealed'); });
    return;
  }
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  els.forEach(function(el) { obs.observe(el); });
}

/* ===== NAV SCROLL EFFECT ===== */
function initNavScroll() {
  var nav = document.querySelector('.landing-nav');
  if (!nav) return;
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }, { passive: true });
}

/* ===== SIGN IN LOADING ===== */
function showSignInLoading() {
  var loading = document.getElementById('signinLoading');
  var btn = document.getElementById('signinSubmitBtn');
  if (loading) loading.classList.add('active');
  if (btn) btn.disabled = true;
}

function hideSignInLoading() {
  var loading = document.getElementById('signinLoading');
  var btn = document.getElementById('signinSubmitBtn');
  if (loading) loading.classList.remove('active');
  if (btn) btn.disabled = false;
}

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el, target, duration) {
  var start = 0;
  var startTime = null;
  var isPlus = String(target).startsWith('+');
  var numTarget = parseInt(String(target).replace('+', ''), 10);
  if (isNaN(numTarget)) return;
  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    var progress = Math.min((timestamp - startTime) / duration, 1);
    var eased = 1 - Math.pow(1 - progress, 3);
    var current = Math.floor(eased * numTarget);
    el.textContent = (isPlus ? '+' : '') + current;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

function initCounters() {
  var statNums = document.querySelectorAll('.hero-stat-num');
  var observed = false;
  if (!window.IntersectionObserver) { return; }
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting && !observed) {
        observed = true;
        statNums.forEach(function(el) {
          var txt = el.textContent.trim();
          if (txt && !txt.includes('fa-')) {
            animateCounter(el, txt, 1200);
          }
        });
        obs.disconnect();
      }
    });
  }, { threshold: 0.5 });
  var heroStats = document.querySelector('.hero-stats');
  if (heroStats) obs.observe(heroStats);
}

/* ===== RIPPLE EFFECT ===== */
function addRippleEffect() {
  document.querySelectorAll('.btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      var rect = btn.getBoundingClientRect();
      var ripple = document.createElement('span');
      var size = Math.max(rect.width, rect.height);
      var x = e.clientX - rect.left - size / 2;
      var y = e.clientY - rect.top - size / 2;
      ripple.style.cssText = 'position:absolute;width:' + size + 'px;height:' + size + 'px;' +
        'left:' + x + 'px;top:' + y + 'px;border-radius:50%;' +
        'background:rgba(255,255,255,0.3);transform:scale(0);' +
        'animation:ripple 0.6s ease-out;pointer-events:none;';
      btn.appendChild(ripple);
      setTimeout(function() { ripple.remove(); }, 700);
    });
  });
}

/* ===== STAGGERED CARD ANIMATION ===== */
function initStaggeredCards() {
  var cards = document.querySelectorAll('.package-card, .step-card, .stat-card');
  if (!window.IntersectionObserver) return;
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        var idx = siblings.indexOf(el);
        setTimeout(function() {
          el.style.opacity = '1';
          el.style.transform = el.classList.contains('popular')
            ? 'scale(1.04) translateY(-4px)'
            : 'translateY(0)';
        }, idx * 80);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  cards.forEach(function(card) {
    obs.observe(card);
  });
}

/* ===== SMOOTH NUMBER TICKER for stats ===== */
function initStatsTicker() {
  var statNumbers = document.querySelectorAll('.stat-number');
  if (!window.IntersectionObserver) return;
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var val = parseInt(el.textContent, 10);
        if (!isNaN(val) && val > 0) {
          animateCounter(el, String(val), 1000);
        }
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(function(el) { obs.observe(el); });
}

/* ===== NAV HIGHLIGHT SCROLL ===== */
function initActiveNavHighlight() {
  var links = document.querySelectorAll('.nav-link');
  links.forEach(function(link) {
    link.addEventListener('click', function(e) {
      if (link.getAttribute('href') === '#') e.preventDefault();
      links.forEach(function(l) { l.classList.remove('active'); });
      link.classList.add('active');
    });
  });
}

/* ===== ENHANCED SCROLL REVEAL with stagger ===== */
function initEnhancedScrollReveal() {
  var els = document.querySelectorAll('[data-reveal]');
  if (!window.IntersectionObserver) {
    els.forEach(function(el) { el.classList.add('revealed'); });
    return;
  }
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
        setTimeout(function() {
          el.classList.add('revealed');
          // Also stagger children if they have data-stagger
          var children = el.querySelectorAll('[data-stagger]');
          children.forEach(function(child, i) {
            setTimeout(function() {
              child.style.opacity = '1';
              child.style.transform = 'translateY(0)';
            }, i * 100);
          });
        }, delay);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });
  els.forEach(function(el) { obs.observe(el); });
}

/* ===== PACKAGE CARD TILT EFFECT ===== */
function initCardTilt() {
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.package-card').forEach(function(card) {
      card.addEventListener('mousemove', function(e) {
        if (card.classList.contains('popular')) return;
        var rect = card.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var dx = (e.clientX - cx) / (rect.width / 2);
        var dy = (e.clientY - cy) / (rect.height / 2);
        var rotX = dy * -6;
        var rotY = dx * 6;
        card.style.transform = 'translateY(-12px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)';
        card.style.transition = 'transform 0.1s ease';
      });
      card.addEventListener('mouseleave', function() {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
      });
    });
  }
}

/* ===== HERO PARALLAX ===== */
function initHeroParallax() {
  var hero = document.querySelector('.landing-hero');
  if (!hero) return;
  var shapes = hero.querySelectorAll('.hero-bg-shapes .shape');
  window.addEventListener('scroll', function() {
    var scrolled = window.pageYOffset;
    var rate = scrolled * 0.3;
    shapes.forEach(function(shape, i) {
      var factor = (i + 1) * 0.2;
      shape.style.transform = 'translateY(' + (rate * factor) + 'px)';
    });
  }, { passive: true });
}

/* ===== SMOOTH PAGE TRANSITIONS ===== */
function addPageTransition(showFn) {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.3s ease';
  setTimeout(function() {
    showFn();
    document.body.style.opacity = '1';
  }, 150);
}

/* ===== CURSOR GLOW for desktop ===== */
function initCursorGlow() {
  if (!window.matchMedia('(hover: hover)').matches) return;
  var glow = document.createElement('div');
  glow.id = 'cursorGlow';
  glow.style.cssText = 'pointer-events:none;position:fixed;width:300px;height:300px;' +
    'border-radius:50%;background:radial-gradient(circle,rgba(59,130,246,0.06) 0%,transparent 70%);' +
    'transform:translate(-50%,-50%);z-index:9998;transition:opacity 0.3s ease;' +
    'top:-150px;left:-150px;';
  document.body.appendChild(glow);
  var mx = -300, my = -300;
  document.addEventListener('mousemove', function(e) {
    mx = e.clientX; my = e.clientY;
    glow.style.left = mx + 'px';
    glow.style.top = my + 'px';
  }, { passive: true });
  document.addEventListener('mouseleave', function() {
    glow.style.opacity = '0';
  });
  document.addEventListener('mouseenter', function() {
    glow.style.opacity = '1';
  });
}

/* ===== TYPING TEXT EFFECT in hero badge ===== */
function initTypingEffect() {
  var badge = document.getElementById('heroBadge');
  if (!badge) return;
  var text = badge.textContent.trim();
  if (!text) return;
  badge.textContent = '';
  badge.style.minWidth = '1px';
  var i = 0;
  var interval = setInterval(function() {
    if (i < text.length) {
      badge.textContent = text.slice(0, i + 1);
      i++;
    } else {
      clearInterval(interval);
    }
  }, 40);
}

/* ===== STAT CARD GLOW on hover ===== */
function initStatGlow() {
  document.querySelectorAll('.stat-card, .summary-card').forEach(function(card) {
    card.addEventListener('mouseenter', function() {
      var icon = card.querySelector('.stat-icon, .summary-icon');
      if (icon) {
        icon.style.transform = 'scale(1.15) rotate(-8deg)';
        icon.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
      }
    });
    card.addEventListener('mouseleave', function() {
      var icon = card.querySelector('.stat-icon, .summary-icon');
      if (icon) {
        icon.style.transform = '';
      }
    });
  });
}

function init() {
  currentLang = Storage.getLanguage();
  initContent();
  applyLanguage();
  renderContent();
  checkAuth();
  // Enhanced animations
  initEnhancedScrollReveal();
  initNavScroll();
  initWelcome();
  // Premium UX additions
  setTimeout(function() {
    addRippleEffect();
    initStaggeredCards();
    initStatsTicker();
    initCounters();
    initCardTilt();
    initHeroParallax();
    initCursorGlow();
    initStatGlow();
    initActiveNavHighlight();
    // Typing effect with delay (after badge fades in)
    setTimeout(initTypingEffect, 1200);
  }, 100);
  setInterval(checkExpiredSubscriptions, 60000);
  console.log('%c🚗 Compound Parking System v2.0', 'color:#3b82f6;font-size:16px;font-weight:bold;');
}

document.addEventListener('DOMContentLoaded', init);

// Re-render after the server snapshot is applied (cross-device sync)
window.addEventListener('sync:ready', function () {
  applyLanguage();
  if (currentUser && !isAdminSession) {
    var c = Storage.getClients().find(function (x) { return x.userId === currentUser.userId; });
    if (c) {
      currentUser = c;
      showClientApp(c);
    }
  }
});


export const translations = {
  en: {
    nav: {
      dashboard: 'Main Page',
      finances: 'Finances',
      projectPlan: 'Project Plan',
      bookings: 'Bookings',
      aiSearch: 'AI Search',
      settings: 'Settings',
      logout: 'Logout',
    },
    projectPlan: {
      title: 'Master Construction & Hotel Plan',
      subtitle: 'Track every milestone from Sheikh Zayed land acquisition & NUCA permits to your first Airbnb guest.',
      addNewTask: 'Add New Task',
      enterNewTask: 'Enter new task name:',
      editTask: 'Edit task name:',
      confirmDelete: 'Are you sure you want to delete this task?',
      resetPlan: 'Reset Default Plan',
      confirmReset: 'Reset project plan to default Egyptian ground-up construction phases?',
      phases: [
        {
          title: "Phase 1: Land Acquisition & Legal",
          tasks: [
            "Scout empty land plots in Sheikh Zayed / New Zayed (400-600 m²)",
            "Verify allocation deed & zero violations at Sheikh Zayed Authority (جهاز المدينة)",
            "Legal due diligence, 2.5% real estate tax & Shahr El-Aqary / Seha w Nafaz",
            "Close land deal & sign handover minutes (محضر الاستلام)"
          ]
        },
        {
          title: "Phase 2: Engineering & NUCA Permits",
          tasks: [
            "Soil testing (جسّات التربة) & topographic survey (الرفع المساحي)",
            "Syndicate-stamped architectural, structural & MEP plans (8-10 suites)",
            "Obtain Building Permit & Moganyaa insurance (تراخيص البناء + المجمعة العشرية)",
            "Apply for water, 3-phase electricity & natural gas meters"
          ]
        },
        {
          title: "Phase 3: Ground-Up Construction & Finishing",
          tasks: [
            "Excavation, foundations & reinforced concrete skeleton (الحفر والهيكل الخرساني)",
            "Masonry walls, thermal/waterproofing & elevator shaft (المباني والعزل والمصعد)",
            "MEP rough-ins: plumbing, electrical, central AC & smart lock wiring",
            "Turnkey hotel finishing, Alumetal facade & Civil Defense fire safety"
          ]
        },
        {
          title: "Phase 4: Furnishing, Licensing & Launch",
          tasks: [
            "Custom hotel furniture, appliances & smart-home automation",
            "Hospitality & guest security registration (إخطار السياحة والمباحث)",
            "Professional photography & Airbnb / Booking.com listings",
            "Launch GCC & Europe targeted ads and secure first 5 bookings"
          ]
        }
      ],
      applet: {
        title: 'AI Project Coach',
        analyzing: 'Analyzing your project progress...',
        thinking: 'Thinking'
      }
    },
    finances: {
      title: 'Financial Hub',
      subtitle: 'AI-Powered financial management and insights.',
      totalBalance: 'Total Balance',
      totalSpent: 'Total Spent',
      plannedBudget: 'Planned Budget',
      budgetRemaining: 'Budget Remaining',
      aiInsightsTitle: 'Gemini Financial Insights',
      expenseBreakdown: 'Expense Breakdown',
      cashflowTrends: 'Cashflow Trends',
      categoryBudgets: 'Capex & Operating Budgets (EGP)',
      transactionLedger: 'Transaction Ledger',
      addEntry: 'Add Entry',
      refId: 'Ref ID',
      category: 'Category',
      date: 'Date',
      status: 'Status',
      amount: 'Amount',
      actions: 'Actions',
      noTransactions: 'NO TRANSACTIONS FOUND // CLICK ADD ENTRY TO INITIALIZE LEDGER',
      editEntry: 'Edit Entry',
      newEntry: 'New Entry',
      type: 'Type',
      expense: 'Expense',
      income: 'Income',
      paid: 'Paid',
      cleared: 'Cleared',
      pending: 'Pending',
      categoryPlaceholder: 'e.g. Steel Rebar & Cement or NUCA Permit Fee',
      amountLabel: 'Amount (EGP)',
      cancel: 'Cancel',
      saveChanges: 'Save Changes',
      executeEntry: 'Execute Entry',
      insights: {
        budgetOverrun: 'Warning: You have exceeded your planned budget for {category} by EGP {amount}.',
        budgetNearing: 'Caution: You are nearing your budget limit for {category} ({percentage}% used).',
        criticalCashflow: 'Critical: Your expenses currently exceed your income. Immediate cashflow review recommended.',
        healthyCashflow: 'Excellent: Your cash reserve is highly healthy. Income is well above current expenses.',
        allGood: 'All budgets are currently on track. No critical anomalies detected.'
      }
    },
    bookings: {
      title: 'Occupancy Tracking',
      subtitle: 'Manage reservations and track occupancy rates across your portfolio.',
      addBooking: 'Add Booking',
      property: 'Property',
      guestName: 'Guest Name',
      checkIn: 'Check In',
      checkOut: 'Check Out',
      status: 'Status',
      totalPrice: 'Total Price',
      confirmed: 'Confirmed',
      pending: 'Pending',
      cancelled: 'Cancelled',
      saveBooking: 'Save Booking',
      cancel: 'Cancel',
      delete: 'Delete',
      noBookings: 'No bookings found. Add a reservation to start tracking occupancy.',
      selectProperty: 'Select a property...'
    }
  },
  ar: {
    nav: {
      dashboard: 'الصفحة الرئيسية',
      finances: 'المالية',
      projectPlan: 'خطة المشروع',
      bookings: 'الحجوزات',
      aiSearch: 'البحث بالذكاء الاصطناعي',
      settings: 'الإعدادات',
      logout: 'تسجيل الخروج',
    },
    projectPlan: {
      title: 'الخطة الرئيسية للبناء والفندق',
      subtitle: 'تتبع كل خطوة من شراء الأرض وتراخيص جهاز الشيخ زايد إلى البناء وأول حجز على Airbnb.',
      addNewTask: 'إضافة مهمة جديدة',
      enterNewTask: 'أدخل اسم المهمة الجديدة:',
      editTask: 'تعديل اسم المهمة:',
      confirmDelete: 'هل أنت متأكد أنك تريد حذف هذه المهمة؟',
      resetPlan: 'إعادة ضبط الخطة الافتراضية',
      confirmReset: 'هل تريد إعادة ضبط خطة المشروع إلى مراحل البناء المصرية الافتراضية؟',
      phases: [
        {
          title: "المرحلة 1: الاستحواذ على الأرض والإجراءات القانونية",
          tasks: [
            "البحث عن قطعة أرض فضاء في الشيخ زايد / زايد الجديدة (400-600 م²)",
            "التحقق من محضر الاستلام وخلو الأرض من المخالفات بجهاز مدينة الشيخ زايد",
            "المراجعة القانونية وضريبة التصرفات العقارية 2.5% والشهر العقاري / صحة ونفاذ",
            "إتمام شراء الأرض وتوقيع محضر الاستلام"
          ]
        },
        {
          title: "المرحلة 2: التصميمات الهندسية والتراخيص",
          tasks: [
            "عمل جسّات التربة والرفع المساحي للموقع",
            "اعتماد الرسومات المعمارية والإنشائية والكهروميكانيكية من استشاري نقابي (8-10 أجنحة)",
            "استخراج تراخيص البناء من جهاز المدينة ووثيقة المجمعة العشرية",
            "التقديم على عدادات المياه والكهرباء (3 فاز) والغاز الطبيعي"
          ]
        },
        {
          title: "المرحلة 3: البناء والإنشاءات والتشطيبات",
          tasks: [
            "أعمال الحفر والأساسات والهيكل الخرساني (حديد وأسمنت وخرسانة جاهزة)",
            "أعمال المباني والعزل المائي والحراري وبئر المصعد",
            "التأسيسات: سباكة وكهرباء وتكييف مركزي وتمديدات الأقفال الذكية",
            "التشطيبات الفندقية وواجهات الألوميتال واشتراطات الحماية المدنية"
          ]
        },
        {
          title: "المرحلة 4: الفرش الفندقي والتراخيص والتشغيل",
          tasks: [
            "توريد الأثاث الفندقي والأجهزة ومنظومة المنزل الذكي",
            "استيفاء إجراءات الضيافة وإخطار السياحة والمباحث للنزلاء",
            "التصوير الاحترافي وإطلاق قوائم Airbnb و Booking.com",
            "إطلاق حملات تسويقية للخليج وأوروبا وتأمين أول 5 حجوزات"
          ]
        }
      ],
      applet: {
        title: 'مدرب المشروع الذكي',
        analyzing: 'جاري تحليل تقدم مشروعك...',
        thinking: 'يفكر'
      }
    },
    finances: {
      title: 'المركز المالي',
      subtitle: 'إدارة مالية وتحليلات مدعومة بالذكاء الاصطناعي.',
      totalBalance: 'إجمالي الرصيد',
      totalSpent: 'إجمالي المنصرف',
      plannedBudget: 'الميزانية المخططة',
      budgetRemaining: 'الميزانية المتبقية',
      aiInsightsTitle: 'رؤى Gemini المالية',
      expenseBreakdown: 'تفصيل النفقات',
      cashflowTrends: 'اتجاهات التدفق النقدي',
      categoryBudgets: 'ميزانيات الإنشاء والتشغيل (جنيه مصري)',
      transactionLedger: 'دفتر المعاملات',
      addEntry: 'إضافة معاملة',
      refId: 'رقم المرجع',
      category: 'الفئة',
      date: 'التاريخ',
      status: 'الحالة',
      amount: 'المبلغ',
      actions: 'الإجراءات',
      noTransactions: 'لا توجد معاملات // انقر على إضافة معاملة للبدء',
      editEntry: 'تعديل المعاملة',
      newEntry: 'معاملة جديدة',
      type: 'النوع',
      expense: 'مصروف',
      income: 'إيراد',
      paid: 'مدفوع',
      cleared: 'تمت التسوية',
      pending: 'قيد الانتظار',
      categoryPlaceholder: 'مثل: حديد وأسمنت أو رسوم جهاز الشيخ زايد',
      amountLabel: 'المبلغ (جنيه مصري)',
      cancel: 'إلغاء',
      saveChanges: 'حفظ التغييرات',
      executeEntry: 'تنفيذ المعاملة',
      insights: {
        budgetOverrun: 'تحذير: لقد تجاوزت الميزانية المخططة لـ {category} بمقدار {amount} جنيه مصري.',
        budgetNearing: 'تنبيه: أنت تقترب من حد الميزانية لـ {category} (تم استخدام {percentage}%).',
        criticalCashflow: 'حرج: نفقاتك تتجاوز دخلك حالياً. يوصى بمراجعة التدفق النقدي فوراً.',
        healthyCashflow: 'ممتاز: الاحتياطي النقدي الخاص بك صحي للغاية. الدخل أعلى بكثير من النفقات الحالية.',
        allGood: 'جميع الميزانيات على المسار الصحيح. لم يتم اكتشاف أي حالات شاذة.'
      }
    },
    bookings: {
      title: 'تتبع الإشغال',
      subtitle: 'إدارة الحجوزات وتتبع معدلات الإشغال عبر محفظتك العقارية.',
      addBooking: 'إضافة حجز',
      property: 'العقار',
      guestName: 'اسم الضيف',
      checkIn: 'تسجيل الدخول',
      checkOut: 'تسجيل الخروج',
      status: 'الحالة',
      totalPrice: 'السعر الإجمالي',
      confirmed: 'مؤكد',
      pending: 'قيد الانتظار',
      cancelled: 'ملغى',
      saveBooking: 'حفظ الحجز',
      cancel: 'إلغاء',
      delete: 'حذف',
      noBookings: 'لا توجد حجوزات. أضف حجزاً للبدء في تتبع الإشغال.',
      selectProperty: 'اختر عقاراً...'
    }
  }
};

export type TranslationsType = typeof translations.en;

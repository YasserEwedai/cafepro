import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    // تطبيق اتجاه النص حسب اللغة
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Header
    'nav.features': 'المميزات',
    'nav.benefits': 'الفوائد',
    'nav.demo': 'العرض التوضيحي',
    'nav.testimonials': 'آراء العملاء',
    'nav.signin': 'تسجيل الدخول',
    'nav.getstarted': 'ابدأ الآن',

    // Hero
    'hero.badge': '#1 حل إدارة المقاهي',
    'hero.title': 'إدارة مقهاك ومطعمك ومساحة العمل',
    'hero.title.highlight': 'بكل سهولة',
    'hero.description': 'حل شامل لإدارة الطلبات، التحكم في المخزون، تتبع المصروفات، المحاسبة، والتقارير التفصيلية. كل ما تحتاجه لإدارة عملك بنجاح.',
    'hero.trial': 'ابدأ تجربة مجانية',
    'hero.watchdemo': 'شاهد العرض',
    'hero.stat1': '5,000+',
    'hero.stat1.label': 'مستخدم نشط',
    'hero.stat2': '4.9★',
    'hero.stat2.label': 'تقييم المستخدمين',
    'hero.stat3': '24/7',
    'hero.stat3.label': 'دعم فني',

    // Features
    'features.title': 'كل ما تحتاجه لإدارة عملك',
    'features.subtitle': 'مميزات قوية مصممة خصيصاً للمقاهي والمطاعم ومساحات العمل',
    'features.items.title': 'إدارة الأصناف',
    'features.items.desc': 'أضف وعدل ونظم عناصر القائمة بسهولة مع الفئات والأسعار وتتبع المخزون.',
    'features.orders.title': 'إدارة الطلبات',
    'features.orders.desc': 'تبسيط معالجة الطلبات من البداية للنهاية مع تحديثات فورية.',
    'features.workspace.title': 'إدارة مساحات العمل',
    'features.workspace.desc': 'إدارة الطاولات وترتيبات الجلوس وتخصيص مساحات العمل بكفاءة.',
    'features.expense.title': 'تتبع المصروفات والإيرادات',
    'features.expense.desc': 'راقب جميع المصروفات والإيرادات مع تصنيف تفصيلي وتحليلات.',
    'features.accounting.title': 'محاسبة شاملة',
    'features.accounting.desc': 'أدوات محاسبية مدمجة لإدارة الشؤون المالية والفواتير وحسابات الضرائب.',
    'features.reporting.title': 'تقارير متقدمة',
    'features.reporting.desc': 'إنشاء تقارير تفصيلية عن المبيعات والمخزون وأداء الموظفين ورؤى الأعمال.',
    'features.multidevice.title': 'دعم متعدد الأجهزة',
    'features.multidevice.desc': 'الوصول من أي مكان - سطح المكتب أو الجهاز اللوحي أو الهاتف مع مزامنة البيانات.',
    'features.cloud.title': 'قائم على السحابة',
    'features.cloud.desc': 'تخزين سحابي آمن مع نسخ احتياطي تلقائي وحماية البيانات.',

    // Benefits
    'benefits.save.title': 'وفر الوقت وزد الأرباح',
    'benefits.save.desc': 'كافيه برو يتولى أتمتة عملياتك اليومية، مما يقلل العمل اليدوي ويقلل الأخطاء حتى تتمكن من التركيز على تنمية عملك.',
    'benefits.save.point1': 'تقليل وقت معالجة الطلبات بنسبة 60٪',
    'benefits.save.point1.desc': 'سير عمل مبسط وتوجيه تلقائي للطلبات',
    'benefits.save.point2': 'تقليل هدر المخزون',
    'benefits.save.point2.desc': 'تتبع في الوقت الفعلي وتنبيهات ذكية للمخزون المنخفض',
    'benefits.save.point3': 'زيادة الإيرادات بنسبة تصل إلى 30٪',
    'benefits.save.point3.desc': 'رؤى قائمة على البيانات وعمليات محسّنة',
    'benefits.insights.title': 'رؤى تدفع النمو',
    'benefits.insights.desc': 'اتخذ قرارات مستنيرة مع التحليلات والتقارير الشاملة. افهم عملك كما لم يحدث من قبل.',
    'benefits.insights.point1': 'لوحات معلومات المبيعات الفورية',
    'benefits.insights.point1.desc': 'راقب الأداء مع تصور البيانات المباشر',
    'benefits.insights.point2': 'تقارير مالية تفصيلية',
    'benefits.insights.point2.desc': 'بيانات الأرباح والخسائر، التدفق النقدي، وتفصيل المصروفات',
    'benefits.insights.point3': 'منشئ تقارير مخصص',
    'benefits.insights.point3.desc': 'إنشاء تقارير مصممة خصيصاً لاحتياجاتك',

    // Showcase
    'showcase.title': 'اختبر كافيه برو عملياً',
    'showcase.subtitle': 'شاهد كيف يعمل كافيه برو بسلاسة عبر جميع أجهزتك',
    'showcase.tab.dashboard': 'لوحة التحكم',
    'showcase.tab.orders': 'الطلبات',
    'showcase.tab.inventory': 'المخزون',
    'showcase.tab.reports': 'التقارير',
    'showcase.dashboard.title': 'لوحة تحكم موحدة',
    'showcase.dashboard.desc': 'احصل على نظرة عامة كاملة لعملك مع مقاييس في الوقت الفعلي وإجراءات سريعة ورؤى في لمحة.',
    'showcase.orders.title': 'إدارة ذكية للطلبات',
    'showcase.orders.desc': 'عالج الطلبات بشكل أسرع مع واجهة بديهية مصممة للسرعة والدقة.',
    'showcase.inventory.title': 'التحكم في المخزون',
    'showcase.inventory.desc': 'تتبع مستويات المخزون، حدد نقاط إعادة الطلب، ولا تنفد أبداً من أصنافك الأكثر مبيعاً.',
    'showcase.reports.title': 'تقارير شاملة',
    'showcase.reports.desc': 'إنشاء تقارير تفصيلية عن المبيعات والمصروفات وأداء الموظفين والمزيد ببضع نقرات فقط.',

    // Testimonials
    'testimonials.title': 'موثوق به من قبل أصحاب المقاهي في جميع أنحاء العالم',
    'testimonials.subtitle': 'شاهد ما يقوله عملاؤنا عن كافيه برو',
    'testimonial1.name': 'أحمد المنصوري',
    'testimonial1.role': 'صاحب مقهى Brew & Bite',
    'testimonial1.quote': 'كافيه برو غيّر طريقة إدارتنا للمقهى. نظام إدارة الطلبات وحده وفر لنا 3 ساعات يومياً. زادت إيراداتنا بنسبة 25٪ في الربع الأول!',
    'testimonial2.name': 'سارة جونسون',
    'testimonial2.role': 'مديرة Urban Coffee House',
    'testimonial2.quote': 'ميزات المحاسبة والتقارير لا تصدق. يمكنني أن أرى بالضبط أين تذهب أموالي واتخاذ قرارات مستنيرة. أفضل استثمار لعملي!',
    'testimonial3.name': 'محمد حسن',
    'testimonial3.role': 'صاحب The Daily Grind',
    'testimonial3.quote': 'سهل الاستخدام، ميزات قوية، ودعم عملاء ممتاز. كافيه برو يتعامل مع كل شيء من المخزون إلى المحاسبة بسلاسة.',

    // CTA
    'cta.title': 'جاهز لتحويل عملك؟',
    'cta.subtitle': 'انضم إلى الآلاف من أصحاب المقاهي والمطاعم الذين يثقون في كافيه برو',
    'cta.email.placeholder': 'أدخل بريدك الإلكتروني',
    'cta.starttrial': 'ابدأ تجربة مجانية',
    'cta.nocreditcard': 'لا حاجة لبطاقة ائتمان • تجربة مجانية 14 يوم • إلغاء في أي وقت',
    'cta.feature1': 'إعداد وتدريب مجاني',
    'cta.feature1.desc': 'سنساعدك على البدء',
    'cta.feature2': 'دعم العملاء 24/7',
    'cta.feature2.desc': 'دائماً هنا للمساعدة',
    'cta.feature3': 'تحديثات منتظمة',
    'cta.feature3.desc': 'ميزات جديدة كل شهر',

    // Footer
    'footer.description': 'حل إدارة شامل للمقاهي والمطاعم ومساحات العمل.',
    'footer.product': 'المنتج',
    'footer.product.features': 'المميزات',
    'footer.product.pricing': 'الأسعار',
    'footer.product.demo': 'العرض التوضيحي',
    'footer.product.updates': 'التحديثات',
    'footer.company': 'الشركة',
    'footer.company.about': 'من نحن',
    'footer.company.careers': 'الوظائف',
    'footer.company.blog': 'المدونة',
    'footer.company.contact': 'اتصل بنا',
    'footer.contact': 'التواصل',
    'footer.copyright': '© 2025 كافيه برو من Micro Pro Solutions. جميع الحقوق محفوظة.',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    'footer.cookies': 'سياسة ملفات تعريف الارتباط',
  },
  en: {
    // Header
    'nav.features': 'Features',
    'nav.benefits': 'Benefits',
    'nav.demo': 'Demo',
    'nav.testimonials': 'Testimonials',
    'nav.signin': 'Sign In',
    'nav.getstarted': 'Get Started',

    // Hero
    'hero.badge': '#1 Cafe Management Solution',
    'hero.title': 'Manage Your Cafe, Restaurant & Workspace',
    'hero.title.highlight': 'Effortlessly',
    'hero.description': 'Complete solution for order management, inventory control, expense tracking, accounting, and detailed reporting. Everything you need to run your business successfully.',
    'hero.trial': 'Start Free Trial',
    'hero.watchdemo': 'Watch Demo',
    'hero.stat1': '5,000+',
    'hero.stat1.label': 'Active Users',
    'hero.stat2': '4.9★',
    'hero.stat2.label': 'User Rating',
    'hero.stat3': '24/7',
    'hero.stat3.label': 'Support',

    // Features
    'features.title': 'Everything You Need to Run Your Business',
    'features.subtitle': 'Powerful features designed specifically for cafes, restaurants, and workspaces',
    'features.items.title': 'Item Management',
    'features.items.desc': 'Easily add, edit, and organize menu items with categories, pricing, and inventory tracking.',
    'features.orders.title': 'Order Management',
    'features.orders.desc': 'Streamline order processing from placement to completion with real-time updates.',
    'features.workspace.title': 'Workspace Management',
    'features.workspace.desc': 'Manage tables, seating arrangements, and workspace allocation efficiently.',
    'features.expense.title': 'Expense & Revenue Tracking',
    'features.expense.desc': 'Monitor all expenses and revenue streams with detailed categorization and analytics.',
    'features.accounting.title': 'Comprehensive Accounting',
    'features.accounting.desc': 'Built-in accounting tools to manage your finances, invoices, and tax calculations.',
    'features.reporting.title': 'Advanced Reporting',
    'features.reporting.desc': 'Generate detailed reports on sales, inventory, staff performance, and business insights.',
    'features.multidevice.title': 'Multi-Device Support',
    'features.multidevice.desc': 'Access from anywhere - desktop, tablet, or mobile with synchronized data.',
    'features.cloud.title': 'Cloud-Based',
    'features.cloud.desc': 'Secure cloud storage with automatic backups and data protection.',

    // Benefits
    'benefits.save.title': 'Save Time & Increase Profits',
    'benefits.save.desc': 'Cafe Pro automates your daily operations, reducing manual work and minimizing errors so you can focus on growing your business.',
    'benefits.save.point1': 'Reduce Order Processing Time by 60%',
    'benefits.save.point1.desc': 'Streamlined workflows and automated order routing',
    'benefits.save.point2': 'Minimize Inventory Waste',
    'benefits.save.point2.desc': 'Real-time tracking and smart alerts for low stock',
    'benefits.save.point3': 'Increase Revenue by Up to 30%',
    'benefits.save.point3.desc': 'Data-driven insights and optimized operations',
    'benefits.insights.title': 'Insights That Drive Growth',
    'benefits.insights.desc': 'Make informed decisions with comprehensive analytics and reporting. Understand your business like never before.',
    'benefits.insights.point1': 'Real-Time Sales Dashboards',
    'benefits.insights.point1.desc': 'Monitor performance with live data visualization',
    'benefits.insights.point2': 'Detailed Financial Reports',
    'benefits.insights.point2.desc': 'P&L statements, cash flow, and expense breakdowns',
    'benefits.insights.point3': 'Custom Report Builder',
    'benefits.insights.point3.desc': 'Create reports tailored to your specific needs',

    // Showcase
    'showcase.title': 'Experience Cafe Pro in Action',
    'showcase.subtitle': 'See how Cafe Pro works seamlessly across all your devices',
    'showcase.tab.dashboard': 'Dashboard',
    'showcase.tab.orders': 'Orders',
    'showcase.tab.inventory': 'Inventory',
    'showcase.tab.reports': 'Reports',
    'showcase.dashboard.title': 'Unified Dashboard',
    'showcase.dashboard.desc': 'Get a complete overview of your business with real-time metrics, quick actions, and insights at a glance.',
    'showcase.orders.title': 'Smart Order Management',
    'showcase.orders.desc': 'Process orders faster with an intuitive interface designed for speed and accuracy.',
    'showcase.inventory.title': 'Inventory Control',
    'showcase.inventory.desc': 'Track stock levels, set reorder points, and never run out of your bestselling items.',
    'showcase.reports.title': 'Comprehensive Reporting',
    'showcase.reports.desc': 'Generate detailed reports on sales, expenses, staff performance, and more with just a few clicks.',

    // Testimonials
    'testimonials.title': 'Trusted by Cafe Owners Worldwide',
    'testimonials.subtitle': 'See what our customers have to say about Cafe Pro',
    'testimonial1.name': 'Ahmed Al-Mansouri',
    'testimonial1.role': 'Owner, Brew & Bite Cafe',
    'testimonial1.quote': 'Cafe Pro transformed how we manage our cafe. The order management system alone saved us 3 hours daily. Our revenue increased by 25% in the first quarter!',
    'testimonial2.name': 'Sarah Johnson',
    'testimonial2.role': 'Manager, Urban Coffee House',
    'testimonial2.quote': 'The accounting and reporting features are incredible. I can see exactly where my money is going and make informed decisions. Best investment for my business!',
    'testimonial3.name': 'Mohammad Hassan',
    'testimonial3.role': 'Owner, The Daily Grind',
    'testimonial3.quote': 'Easy to use, powerful features, and excellent customer support. Cafe Pro handles everything from inventory to accounting seamlessly.',

    // CTA
    'cta.title': 'Ready to Transform Your Business?',
    'cta.subtitle': 'Join thousands of cafe and restaurant owners who trust Cafe Pro',
    'cta.email.placeholder': 'Enter your email',
    'cta.starttrial': 'Start Free Trial',
    'cta.nocreditcard': 'No credit card required • 14-day free trial • Cancel anytime',
    'cta.feature1': 'Free Setup & Training',
    'cta.feature1.desc': "We'll help you get started",
    'cta.feature2': '24/7 Customer Support',
    'cta.feature2.desc': 'Always here to help',
    'cta.feature3': 'Regular Updates',
    'cta.feature3.desc': 'New features every month',

    // Footer
    'footer.description': 'Complete management solution for cafes, restaurants, and workspaces.',
    'footer.product': 'Product',
    'footer.product.features': 'Features',
    'footer.product.pricing': 'Pricing',
    'footer.product.demo': 'Demo',
    'footer.product.updates': 'Updates',
    'footer.company': 'Company',
    'footer.company.about': 'About Us',
    'footer.company.careers': 'Careers',
    'footer.company.blog': 'Blog',
    'footer.company.contact': 'Contact',
    'footer.contact': 'Contact',
    'footer.copyright': '© 2025 Cafe Pro by Micro Pro Solutions. All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.cookies': 'Cookie Policy',
  }
};

import extra from './ar.home.js'
import serviceCopy from './ar.services.js'
import blogCopy from './ar.blog.js'
import pageCopy from './ar.pages.js'
import seoCopy from './ar.seo.js'

export default {
  ...extra,
  ...serviceCopy,
  ...blogCopy,
  ...pageCopy,
  ...seoCopy,
  meta: { siteName: 'فيجنوفا ديجيتال' },
  nav: { primary: 'الرئيسية', mobile: 'قائمة الجوال',
    home: 'الرئيسية', services: 'الخدمات', work: 'الأعمال', about: 'من نحن', contact: 'تواصل معنا', blog: 'المدونة', requestService: 'طلب خدمة',
    menu: 'فتح القائمة', close: 'إغلاق القائمة', skip: 'تخطي إلى المحتوى', backToTop: 'العودة للأعلى',
  },
  cta: { startProject: 'ابدأ مشروعك', backHome: 'العودة للرئيسية', viewSystem: 'عرض نظام التصميم' },
  language: { switch: 'تغيير اللغة' },
  loading: 'جارٍ التحميل',
  footer: {
    tagline: 'وكالة تسويق رقمي تصنع النمو للعلامات التجارية الطموحة.',
    explore: 'استكشف', contact: 'تواصل', studio: 'الوكالة',
    rights: '© {{year}} فيجنوفا ديجيتال. جميع الحقوق محفوظة.',
    designSystem: 'نظام التصميم', privacy: 'سياسة الخصوصية',
    services: 'الخدمات', getInTouch: 'تواصل معنا', follow: 'تابعنا', languages: 'English / العربية',
  },
  stub: {
    badge: 'الأساس جاهز',
    title: 'هذه الصفحة ستُبنى في مرحلة قادمة',
    text: 'التنقل والتخطيط والترجمة وعناصر التصميم الخاصة بهذه الصفحة جاهزة بالفعل.',
  },
  pages: {
    home: {
      title: 'حوّل أفكارك إلى نجاح رقمي',
      subtitle: 'استراتيجية وإبداع وتقنية في فريق واحد لتنمية علامتك.',
    },
    services: { title: 'الخدمات', subtitle: 'كل ما تحتاجه علامتك لتُكتشف وتُتذكر وتُختار.' },
    work: { title: 'الأعمال', subtitle: 'حملات مختارة والنتائج التي حققتها.' },
    about: { title: 'من نحن', subtitle: 'الفريق والمنهج والفكر وراء فيجنوفا ديجيتال.' },
    contact: { title: 'تواصل معنا', subtitle: 'أخبرنا أين تريد أن تكون علامتك بعد عام.' },
    notFound: { title: 'الصفحة غير موجودة', subtitle: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.' },
    designSystem: {
      title: 'نظام التصميم',
      subtitle: 'العناصر والمكوّنات التي تُبنى منها كل صفحات الموقع.',
      colors: 'الألوان', typography: 'الخطوط', buttons: 'الأزرار', cards: 'البطاقات والشارات',
      displayFace: 'العناوين', bodyFace: 'النص',
      sampleCard: 'بطاقة تفاعلية',
      sampleCardText: 'ترتفع البطاقات وتتوهج عند التمرير لتوضح أنها قابلة للفتح.',
      badge: 'نستقبل مشاريع الربع الأول',
    },
  },
}

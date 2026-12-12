import { Locale } from '@/lib/i18n-context'

export type ProductCategory = 'long-fiber' | 'tow-cottonised' | 'specialty-seeds'| 'Flax Yarn'

export interface ProductSpecRow {
  label: Record<Locale, string>
  value: Record<Locale, string>
}

export interface ProductDetailSheet {
  paragraphs: Record<Locale, string[]>
  importantNotice?: {
    label: Record<Locale, string>
    text: Record<Locale, string>
  }
  postNoticeParagraphs?: Record<Locale, string[]>
  gradeDetails?: Record<Locale, string[]>
  specTable: ProductSpecRow[]
  typicalUses: Record<Locale, string[]>
  ordering?: {
    heading: Record<Locale, string>
    paragraphs: Record<Locale, string[]>
  }
}

export interface CatalogProduct {
  id: string
  pageNumber: string
  category: ProductCategory
  name: string
  translatedName: Record<Locale, string>
  photo: string
  description: Record<Locale, string>
  specifications: Record<Locale, string[]>
  applications: Record<Locale, string[]>
  detailSheet: ProductDetailSheet
}

export const CATALOG_UI = {
  sectionTag: {
    en: '04 PRODUCTS',
    ar: '٠٤ المنتجات',
    fr: '04 PRODUITS',
    zh: '04 系列产品',
  },
  collectionTitle: {
    en: 'Flax & linen collection',
    ar: 'مجموعة ألياف ومنتجات الكتان',
    fr: 'Collection lin & fibres naturelles',
    zh: '天然亚麻与高品级亚麻系列',
  },
  collectionSubtitle: {
    en: 'Processed fibers, slivers, twines, and seeds.',
    ar: 'ألياف معالجة، أشرطة، خيوط، حبال، وبذور كتان.',
    fr: 'Fibres transformées, rubans, ficelles et graines.',
    zh: '精选长短麻纤维、精梳麻条、纱线捻绳与良种亚麻籽。',
  },
  backToHome: {
    en: 'Back to Main Website',
    ar: 'العودة للموقع الرئيسي',
    fr: 'Retour au site principal',
    zh: '返回主站',
  },
  allProducts: {
    en: 'Full Catalog (8)',
    ar: 'الكتالوج الكامل (٨)',
    fr: 'Catalogue complet (8)',
    zh: '完整目录 (8)',
  },
  descriptionLabel: {
    en: 'DESCRIPTION',
    ar: 'الوصف',
    fr: 'DESCRIPTION',
    zh: '产品简述',
  },
  specificationsLabel: {
    en: 'SPECIFICATIONS',
    ar: 'المواصفات',
    fr: 'SPÉCIFICATIONS',
    zh: '规格参数',
  },
  datasheetSpecHeading: {
    en: 'Specifications',
    ar: 'المواصفات الفنية',
    fr: 'Spécifications',
    zh: '规格参数',
  },
  specificationColLabel: {
    en: 'Specification',
    ar: 'المعيار',
    fr: 'Spécification',
    zh: '规格项目',
  },
  detailsColLabel: {
    en: 'Details',
    ar: 'التفاصيل',
    fr: 'Détails',
    zh: '详细参数',
  },
  typicalUseSingularLabel: {
    en: 'Typical Use',
    ar: 'الاستخدام الرئيسي',
    fr: 'Utilisation Type',
    zh: '主要用途',
  },
  typicalUsesLabel: {
    en: 'Typical Uses',
    ar: 'الاستخدامات الشائعة',
    fr: 'Utilisations Courantes',
    zh: '典型用途',
  },
  applicationsLabel: {
    en: 'APPLICATIONS',
    ar: 'الاستخدامات',
    fr: 'APPLICATIONS',
    zh: '主要用途',
  },
  inquireProduct: {
    en: 'Inquire on WhatsApp',
    ar: 'استفسار عبر واتساب',
    fr: 'Demander via WhatsApp',
    zh: 'WhatsApp 快速询价',
  },
  inquireEmail: {
    en: 'Request Official Quote',
    ar: 'طلب عرض سعر رسمي',
    fr: 'Demander un devis officiel',
    zh: '发送邮件获取报价单',
  },
  companyName: {
    en: 'SARHAN FOR IMPORT & EXPORT',
    ar: 'سرحان للاستيراد والتصدير',
    fr: 'SARHAN POUR L\'IMPORT & L\'EXPORT',
    zh: 'SARHAN 进出口贸易公司',
  },
  companyTagline: {
    en: 'Global Trade Logistics & Premium Natural Commodity Sourcing',
    ar: 'الريادة في التجارة الدولية وتصدير أجود ألياف وخامات الكتان المصري',
    fr: 'Logistique du commerce mondial et approvisionnement en matières premières naturelles de qualité supérieure',
    zh: '全球商品进出口贸易与优质埃及天然亚麻原料供应链',
  },
  viewPdfCatalog: {
    en: 'Official PDF Catalog',
    ar: 'الكتالوج الرسمي المعتمد PDF',
    fr: 'Catalogue PDF officiel',
    zh: '官方原版画册 (PDF)',
  },
  filterByProduct: {
    en: 'Quick Product Jump',
    ar: 'الانتقال السريع للمنتجات',
    fr: 'Navigation rapide',
    zh: '快速定位产品',
  },
  packagingBales: {
    en: 'Export-grade secure bale packaging',
    ar: 'تغليف وتعبئة بالات مخصصة للتصدير البحري',
    fr: 'Conditionnement sécurisé en balles d\'exportation',
    zh: '高标准外贸压缩包包装',
  },
  egyptOrigin: {
    en: '100% Pure Natural Flax & Linen',
    ar: 'كتان طبيعي 100% عالي النقاء',
    fr: '100% Lin & Fibres Naturelles Pures',
    zh: '100% 纯天然优质高品级亚麻',
  },
  shipProduct: {
    en: 'Ship This Product',
    ar: 'شحن هذا المنتج',
    fr: 'Expédier ce produit',
    zh: '申请承运此产品',
  },
  shipNow: {
    en: 'Ship',
    ar: 'شحن',
    fr: 'Expédier',
    zh: '承运',
  },
  shipModalTitle: {
    en: 'Commodity Shipping Quote',
    ar: 'طلب تسعير شحن المنتج',
    fr: 'Devis d\'expédition de marchandise',
    zh: '大宗商品货运询价',
  },
  shipModalDesc: {
    en: 'Submit your shipping parameters to receive an official freight quotation and product documentation from our logistics department.',
    ar: 'املأ بيانات الشحنة والكمية المطلوبة لتزويدك بتسعير رسمي وشهادات الفحص من فريقنا اللوجستي.',
    fr: 'Renseignez les paramètres d\'expédition pour recevoir un devis officiel de notre département logistique.',
    zh: '请填写您的货运参数，我们将由专属国际物流团队为您出具正式海运/空运报价与品质证书。',
  },
  productLabel: {
    en: 'Selected Product',
    ar: 'المنتج المختار',
    fr: 'Produit sélectionné',
    zh: '已选产品',
  },
  buyerNameLabel: {
    en: 'Your Name / Company Name',
    ar: 'اسمك / اسم الشركة',
    fr: 'Votre Nom / Entreprise',
    zh: '您的姓名 / 公司名称',
  },
  buyerNamePlaceholder: {
    en: 'e.g. John Doe / Global Textiles Ltd.',
    ar: 'مثال: أحمد محمد / شركة النسيج العالمية',
    fr: 'ex. Jean Dupont / Global Textiles Ltd.',
    zh: '例如：李明 / 国际纺织进出口有限公司',
  },
  buyerEmailLabel: {
    en: 'Business Email Address (Optional)',
    ar: 'البريد الإلكتروني للعمل (اختياري)',
    fr: 'Email Professionnel (Optionnel)',
    zh: '企业电子邮箱（选填）',
  },
  buyerEmailPlaceholder: {
    en: 'e.g. procurement@company.com (optional)',
    ar: 'procurement@company.com (اختياري)',
    fr: 'procurement@company.com (optionnel)',
    zh: 'procurement@company.com（选填）',
  },
  buyerPhoneLabel: {
    en: 'Phone / Mobile / WeChat',
    ar: 'رقم الهاتف / الجوال',
    fr: 'Téléphone / Mobile',
    zh: '联系电话 / 手机 / 微信',
  },
  buyerPhonePlaceholder: {
    en: '+1 234 567 8900',
    ar: '+20 100 000 0000',
    fr: '+33 6 12 34 56 78',
    zh: '+86 138 0000 0000',
  },
  quantityLabel: {
    en: 'Required Quantity (Bales / MT)',
    ar: 'الكمية المطلوبة (بالات / أطنان مترية)',
    fr: 'Quantité souhaitée (Balles / Tonnes)',
    zh: '需求订货量（包数 / 公吨）',
  },
  quantityPlaceholder: {
    en: 'e.g. 50 Bales (approx 10,000 kg) or 1x40ft FCL container',
    ar: 'مثال: 50 بالة (حوالي 10,000 كجم) أو حاوية 40 قدم',
    fr: 'ex. 50 balles (env. 10 000 kg) ou 1 conteneur 40ft',
    zh: '例如：50 包（约 10,000 公斤）或 1x40 尺整箱 (FCL)',
  },
  destinationLabel: {
    en: 'Destination Port & Country',
    ar: 'ميناء وبلد الوصول',
    fr: 'Port & Pays de Destination',
    zh: '目的港口与国家',
  },
  destinationPlaceholder: {
    en: 'e.g. Port of Qingdao, China / Rotterdam / Genoa',
    ar: 'مثال: ميناء الإسكندرية / تشينغداو / جنوة',
    fr: 'ex. Port de Rotterdam / Qingdao / Marseille',
    zh: '例如：中国青岛港 / 荷兰鹿特丹港 / 意大利热那亚港',
  },
  notesLabel: {
    en: 'Specifications & Shipping Notes',
    ar: 'المواصفات والشروط الخاصة بالشحنة',
    fr: 'Spécifications & Remarques d\'expédition',
    zh: '特殊技术指标与货运要求',
  },
  notesPlaceholder: {
    en: 'Grade preference (A/B), acceptable moisture/shives, CIF/FOB preference...',
    ar: 'الرتبة المطلوبة (أ أو ب)، شروط التسليم CIF/FOB، أو أي متطلبات خاصة...',
    fr: 'Grade souhaité (A/B), tolérance d\'humidité, terme CIF/FOB...',
    zh: '期望等级（A/B级）、含杂率要求、贸易术语 CIF/FOB 等...',
  },
  sendViaLabel: {
    en: 'Send inquiry via',
    ar: 'طريقة الإرسال المفضلّة',
    fr: 'Envoyer la demande via',
    zh: '选择发送渠道',
  },
  sendWhatsApp: {
    en: 'Send via WhatsApp',
    ar: 'إرسال عبر واتساب',
    fr: 'Envoyer via WhatsApp',
    zh: '通过 WhatsApp 发送',
  },
  sendEmail: {
    en: 'Send via Email',
    ar: 'إرسال عبر البريد الإلكتروني',
    fr: 'Envoyer par Email',
    zh: '通过电子邮件发送',
  },
  submitBtn: {
    en: 'SUBMIT SHIPPING REQUEST',
    ar: 'إرسال طلب الشحن',
    fr: 'ENVOYER LA DEMANDE D\'EXPÉDITION',
    zh: '提交货运询价',
  },
  validationError: {
    en: 'Please provide at least your name or company to request a quote.',
    ar: 'يرجى كتابة الاسم أو اسم الشركة لتقديم طلب التسعير.',
    fr: 'Veuillez au moins indiquer votre nom ou entreprise pour demander un devis.',
    zh: '请至少填写您的姓名或公司名称以提交报价申请。',
  },
  atelierPill: {
    en: 'ORGANIC MODERN FIBER ATELIER',
    ar: 'مركز ألياف الكتان الطبيعي الفاخر',
    fr: 'ATELIER DES FIBRES NATURELLES',
    zh: '现代天然植物纤维工坊',
  },
  isoCompliance: {
    en: 'ISO 9001 Compliance',
    ar: 'مطابق لمواصفات ISO 9001',
    fr: 'Conformité ISO 9001',
    zh: '符合 ISO 9001 质量认证',
  },
  categoryFlaxAndLinen: {
    en: 'NATURAL FLAX & LINEN',
    ar: 'كتان ولينين طبيعي',
    fr: 'LIN & FIBRES NATURELLES',
    zh: '纯天然高品级亚麻',
  },
  stepPrefix: {
    en: 'STEP',
    ar: 'المرحلة',
    fr: 'ÉTAPE',
    zh: '工序',
  },
  stagePrefix: {
    en: 'Stage',
    ar: 'المرحلة',
    fr: 'Étape',
    zh: '阶段',
  },
  requestSuccess: {
    en: 'Your shipping request has been prepared and sent!',
    ar: 'تم تجهيز وإرسال طلب الشحن بنجاح!',
    fr: 'Votre demande d\'expédition a été préparée et envoyée avec succès !',
    zh: '您的货运申请已成功生成并发送！',
  },
  topBtn: {
    en: 'Top',
    ar: 'للأعلى',
    fr: 'Haut',
    zh: '返回顶部',
  },
  rightsReserved: {
    en: 'All rights reserved.',
    ar: 'جميع الحقوق محفوظة.',
    fr: 'Tous droits réservés.',
    zh: '版权所有，保留一切权利。',
  },
  subFooterText: {
    en: 'International Logistics & Natural Commodity Sourcing',
    ar: 'الخدمات اللوجستية الدولية وتوريد السلع الطبيعية الفاخرة',
    fr: 'Logistique internationale et approvisionnement en matières premières naturelles',
    zh: '国际大宗商品物流与天然原料供应链',
  },
  viewInCatalog: {
    en: 'View in Catalog',
    ar: 'عرض بالكتالوج',
    fr: 'Voir dans le catalogue',
    zh: '在画册中查看',
  },
  filterAll: {
    en: 'All Products',
    ar: 'جميع المنتجات',
    fr: 'Tous les produits',
    zh: '全部产品',
  },
  filterLongFiber: {
    en: 'Long Fibers & Sliver',
    ar: 'الألياف الطويلة والأشرطة',
    fr: 'Fibres longues & rubans',
    zh: '长纤维与精梳麻条',
  },
  filterTowCottonised: {
    en: 'Tow & Cottonised',
    ar: 'المشاق والكتان المقطن',
    fr: 'Étoupes & lin cotonisé',
    zh: '短麻与棉化亚麻',
  },
  filterSpecialtySeeds: {
    en: 'Dolls & Flax Seeds',
    ar: 'الحزم وبذور الكتان',
    fr: 'Poupées & graines de lin',
    zh: '手扎麻束与亚麻籽',
  },
  generalFlaxInquiry: {
    en: 'General Flax & Linen Inquiry',
    ar: 'استفسار عام عن منتجات الكتان واللينين',
    fr: 'Demande générale lin & fibres',
    zh: '亚麻与亚麻纤维综合询价',
  },
  ctaBannerHeading: {
    en: 'Ready to Source Egyptian Flax Directly?',
    ar: 'هل أنت مستعد لتوريد الكتان المصري مباشرة؟',
    fr: 'Prêt à sourcer le lin égyptien directement ?',
    zh: '准备好直接采购埃及优质亚麻了吗？',
  },
  ctaBannerDesc: {
    en: 'Tell us your target grade, bale quantity, and destination port — our export desk responds with specifications and CIF/FOB pricing.',
    ar: 'أخبرنا بالرتبة المطلوبة والكمية وميناء الوصول — وسيتواصل معك فريق التصدير بالمواصفات الفنية وعروض الأسعار CIF/FOB.',
    fr: 'Indiquez-nous le grade souhaité, la quantité et le port de destination — notre équipe export vous répond avec les spécifications et tarifs CIF/FOB.',
    zh: '告知我们您所需的等级、采购数量与目的港口，我们的出口团队将为您发送详细技术指标与 CIF/FOB 报价。',
  },
}


//home
export const FLAX_HERO = {
  eyebrow: {
    en: 'SARHAN IMPORT & EXPORT • EGYPT',
    ar: 'سرحان للاستيراد والتصدير • مصر',
    fr: 'SARHAN IMPORT & EXPORT • ÉGYPTE',
    zh: 'SARHAN 进出口贸易 • 埃及',
  },
  titleMain: {
    en: 'Egyptian Flax Fiber,',
    ar: 'ألياف الكتان المصري،',
    fr: 'Fibre de Lin d’Égypte,',
    zh: '埃及天然亚麻纤维，',
  },
  titleAccent: {
    en: 'Straight from the mill.',
    ar: 'مباشرة من المصنع.',
    fr: 'Directement du moulin.',
    zh: '工厂直供全球。',
  },
  subtitleBold: {
    en: 'Rooted in the Nile Delta. Ready for the World.',
    ar: 'متجذرة في دلتا النيل. وجاهزة للعالم.',
    fr: 'Enracinée dans le delta du Nil. Prête pour le monde.',
    zh: '扎根尼罗河三角洲，服务全球市场。',
  },
  description: {
    en: 'From carefully selected flax straw to premium processed fibers, Sarhan delivers quality at every stage. We handle scutching, hackling, baling, and export — connecting Egyptian natural resources with global industries.',
    ar: 'من قش الكتان المختار بعناية إلى ألياف معالجة فائقة الجودة، تقدّم سرحان التميّز في كل مرحلة. نتولى التسليط والتمشيط والكبس والتصدير — لنربط الموارد الطبيعية المصرية بالصناعات العالمية.',
    fr: 'De la paille de lin soigneusement sélectionnée aux fibres transformées de première qualité, Sarhan assure l’excellence à chaque étape : teillage, peignage, pressage et exportation vers les industries mondiales.',
    zh: '从精选优质亚麻原茎到高品级深加工纤维，Sarhan 严格把控每一道工序。我们涵盖打成、精梳、高密打包与全球出口，将埃及天然资源高效对接世界工业制造。',
  },
  primaryCta: {
    en: 'Orders & Inquiries',
    ar: 'الطلبات والاستفسارات',
    fr: 'Commandes & Demandes',
    zh: '订单与询价',
  },
  secondaryCta: {
    en: 'Explore Products',
    ar: 'استكشف المنتجات',
    fr: 'Produits Précédents',
    zh: '往期与系列产品',
  },
  photoBadge: {
    en: 'From Egyptian Fields to Global Markets.',
    ar: 'من الحقول المصرية إلى الأسواق العالمية.',
    fr: 'Des champs égyptiens aux marchés mondiaux.',
    zh: '从埃及农田直达全球市场。',
  },
}
//export
export const FLAX_EXPORT = {
  sectionBadge: {
    en: 'GLOBAL EXPORT & PACKING',
    ar: 'التعبئة والتصدير العالمي',
    fr: 'EMBALLAGE & EXPORTATION MONDIALE',
    zh: '国际包装与全球出口',
  },
  sectionTitle: {
    en: 'Prepared for global ports',
    ar: 'مُجهّز للموانئ العالمية',
    fr: 'Préparé pour les ports mondiaux',
    zh: '高标准包装直达全球港口',
  },
  sectionSubtitle: {
    en: 'Consistent grading. Secure export packaging.',
    ar: 'تصنيف دقيق. وتغليف تصديري آمن.',
    fr: "Tri régulier. Conditionnement d'exportation sécurisé.",
    zh: '严苛等级标准 · 稳固远洋出口包装',
  },
  eyebrow: {
    en: 'SARHAN IMPORT & EXPORT • EXPORT',
    ar: 'سرحان للاستيراد والتصدير • التصدير',
    fr: 'SARHAN IMPORT & EXPORT • EXPORTATION',
    zh: 'SARHAN 进出口贸易 • 全球出口',
  },
  titleMain: {
    en: 'FROM PRODUCTION TO PORT.',
    ar: 'من الإنتاج إلى الميناء.',
    fr: 'DE LA PRODUCTION AU PORT.',
    zh: '从工厂产线到国际港口，',
  },
  titleAccent: {
    en: 'EVERY DETAIL MATTERS.',
    ar: 'كل تفصيلة تصنع الفارق.',
    fr: 'CHAQUE DÉTAIL COMPTE.',
    zh: '每一处细节皆至关重要。',
  },
  description: {
    en: 'Every order is carefully managed from preparation and packaging to final shipment. We focus on product consistency, secure packaging, and reliable export processes to ensure a smooth experience for every customer.',
    ar: 'تُدار كل طلبية بعناية فائقة بدءاً من التجهيز والتعبئة وحتى الشحن النهائي. نركّز على ثبات جودة المنتج، والتغليف الآمن، وإجراءات التصدير الموثوقة لضمان تجربة سلسة لكل عميل.',
    fr: "Chaque commande est gérée avec soin, de la préparation et du conditionnement jusqu'à l'expédition finale. Nous misons sur la régularité des produits, un emballage sécurisé et des processus d'exportation fiables.",
    zh: '每一笔订单从备货、包装到最终装运均经过严密管理。我们专注于产品一致性、稳固高密包装以及可靠的出口通关流程，确保每位客户享有顺畅无忧的采购体验。',
  },
  standardsHeading: {
    en: 'Packing Standards',
    ar: 'معايير التعبئة والتغليف',
    fr: "Normes d'emballage",
    zh: '出口包装标准',
  },
  standardsDescription: {
    en: 'Every product is carefully prepared, packed, and secured to meet specific handling and shipping requirements, ensuring consistency and protection throughout the export journey.',
    ar: 'يتم تجهيز وتعبئة وتأمين كل منتج بعناية لتلبية متطلبات المناولة والشحن المحددة، مما يضمن الثبات والحماية الكاملة طوال رحلة التصدير.',
    fr: "Chaque produit est soigneusement préparé, emballé et sécurisé pour répondre aux exigences spécifiques de manutention et de transport maritime tout au long de l'exportation.",
    zh: '每款产品均按照国际装卸与远洋运输要求精心整理、打包与加固，确保在整段出口运输途中保持品质稳定与完好防护。',
  },
  packingRows: [
    {
      product: {
        en: 'Scutched Flax',
        ar: 'الكتان المشوط',
        fr: 'Lin Teillé',
        zh: '打成长亚麻',
      },
      spec: {
        en: 'Pressed bales, approximately 250 kg.',
        ar: 'بالات مكبوسة، حوالي 250 كجم.',
        fr: 'Balles pressées, environ 250 kg.',
        zh: '高压液压打包，约 250 公斤/包。',
      },
    },
    {
      product: {
        en: 'Cottonised Flax',
        ar: 'الكتان المقطن',
        fr: 'Lin Cotonisé',
        zh: '棉化软亚麻',
      },
      spec: {
        en: 'Pressed bales, 200 kg.',
        ar: 'بالات مكبوسة، 200 كجم.',
        fr: 'Balles pressées, 200 kg.',
        zh: '高压打包，200 公斤/包。',
      },
    },
    {
      product: {
        en: 'Hackled Dolls',
        ar: 'حزم الكتان الممشط',
        fr: 'Poupées Peignées',
        zh: '精梳亚麻束',
      },
      spec: {
        en: '2 × 25 kg = 50 kg bales, jute-wrapped.',
        ar: '2 × 25 كجم = بالات 50 كجم، مغلفة بالخيش.',
        fr: 'Balles de 2 × 25 kg = 50 kg, enveloppées de jute.',
        zh: '2 × 25 公斤 = 50 公斤/包，天然黄麻布外包。',
      },
    },
    {
      product: {
        en: 'Twines',
        ar: 'حبال الكتان',
        fr: 'Ficelles de Lin',
        zh: '亚麻捻绳',
      },
      spec: {
        en: 'Balls ranging from 85–500 g, packed in cartons according to order requirements.',
        ar: 'بكر يتراوح من 85–500 جم، معبأ في كراتين حسب متطلبات الطلب.',
        fr: 'Pelotes de 85 à 500 g, conditionnées en cartons selon la commande.',
        zh: '85–500 克线球规格，按订单要求装入标准外贸纸箱。',
      },
    },
    {
      product: {
        en: 'Plumbing Sliver',
        ar: 'شريط كتان السباكة',
        fr: 'Ruban de Plomberie',
        zh: '水暖密封麻条',
      },
      spec: {
        en: '1 g put-ups, available in carton tubes with shrink wrapping or dispensers.',
        ar: 'عبوات 1 جم، متوفرة في أنابيب كرتونية مع تغليف شرنك أو موزعات.',
        fr: 'Conditionnements de 1 g, disponibles en tubes carton sous film rétractable ou distributeurs.',
        zh: '1 克便携装，提供热缩膜纸管或专用取用盒包装。',
      },
    },
  ],
  photoBadge: {
    en: 'Secure Export Packaging. Ready for Global Ports.',
    ar: 'تعبئة تصديرية آمنة. جاهزة للموانئ العالمية.',
    fr: "Emballage d'exportation sécurisé. Prêt pour les ports mondiaux.",
    zh: '高标准出口包装，直达全球港口。',
  },
}

//details product
export const FLAX_DETAILS = {
  sectionBadge: {
    en: 'NILE DELTA HERITAGE',
    ar: 'عراقة دلتا النيل',
    fr: 'PATRIMOINE DU DELTA DU NIL',
    zh: '尼罗河三角洲传承',
  },
  sectionTitle: {
    en: 'Where our flax begins',
    ar: 'حيث تبدأ رحلة الكتان',
    fr: 'Là où commence notre lin',
    zh: '源自埃及亚麻核心产区',
  },
  sectionSubtitle: {
    en: 'Grown, retted, and graded at the source.',
    ar: 'يُزرع ويُعتّن ويُفرز من المنبع مباشرة.',
    fr: 'Cultivé, roui et trié directement à la source.',
    zh: '原产地天然种植、沤麻与严格分级。',
  },
  eyebrow: {
    en: 'SARHAN IMPORT & EXPORT • EGYPT',
    ar: 'سرحان للاستيراد والتصدير • مصر',
    fr: 'SARHAN IMPORT & EXPORT • ÉGYPTE',
    zh: 'SARHAN 进出口贸易 • 埃及',
  },
  titleMain: {
    en: 'The Delta grows it.',
    ar: 'الدلتا تزرعه.',
    fr: 'Le Delta le cultive.',
    zh: '三角洲孕育原麻，',
  },
  titleAccent: {
    en: 'We prepare it for the world.',
    ar: 'ونحن نجهّزه للعالم.',
    fr: 'Nous le préparons pour le monde.',
    zh: '我们精工献给世界。',
  },
  description: {
    en: "Based in the heart of Egypt's Nile Delta, SARHAN IMPORT & EXPORT connects Egypt's rich flax heritage with global industries. From carefully processed natural fibers to international export markets, we deliver diverse flax products with a commitment to quality, reliability, and long-term business partnerships.",
    ar: 'انطلاقاً من قلب دلتا النيل في مصر، تربط سرحان للاستيراد والتصدير إرث الكتان المصري العريق بالصناعات العالمية. من الألياف الطبيعية المعالجة بعناية إلى أسواق التصدير الدولية، نقدّم منتجات كتان متنوعة بالتزام راسخ بالجودة والموثوقية والشراكات التجارية طويلة الأمد.',
    fr: "Implantée au cœur du delta du Nil en Égypte, SARHAN IMPORT & EXPORT relie le riche patrimoine du lin égyptien aux industries mondiales. Des fibres naturelles soigneusement transformées aux marchés d'exportation internationaux, nous offrons des produits variés avec un engagement constant de qualité, de fiabilité et de partenariats durables.",
    zh: '扎根埃及尼罗河三角洲腹地，SARHAN 进出口公司将埃及深厚的亚麻产业传统与全球工业制造紧密相连。从精细加工的天然植物纤维到国际出口市场，我们始终坚守品质、可靠交付与长期共赢的合作承诺。',
  },
  originHeading: {
    en: 'Built where the flax is',
    ar: 'تأسست في قلب موطن الكتان',
    fr: 'Construit là où pousse le lin',
    zh: '立足原产核心腹地',
  },
  originDescription: {
    en: "Sarhan operates from Shubrameles, Zefta, in Egypt's Gharbia governorate — the heart of the Nile Delta flax belt. Working at the source means we control the fiber from retted straw to pressed bale, and grade it with our own hands before it ever meets a container.",
    ar: 'تعمل سرحان انطلاقاً من شبراملس، مركز زفتى، بمحافظة الغربية في مصر — قلب حزام الكتان في دلتا النيل. العمل من المنبع يعني أننا نتحكم في الألياف بدءاً من القش المعتّن وحتى البالة المكبوسة، ونصنّفها بأيدينا قبل أن تدخل حاوية الشحن.',
    fr: "SARHAN opère depuis Shubrameles, Zefta, dans le gouvernorat de Gharbia en Égypte — au cœur de la ceinture linière du delta du Nil. Travailler à la source nous permet de maîtriser la fibre de la paille rouie jusqu'à la balle pressée, et de la trier nous-mêmes avant qu'elle n'entre dans un conteneur.",
    zh: 'SARHAN 立足埃及西部省泽夫塔市舒布拉梅莱斯（Shubrameles）——尼罗河三角洲亚麻核心产区。扎根原产地使我们能够从沤麻原茎到液压打包全程把控品质，并在装入集装箱前完成严苛的人工分级检验。',
  },
  photoBadge: {
    en: 'From Egyptian Fields to Global Markets.',
    ar: 'من الحقول المصرية إلى الأسواق العالمية.',
    fr: 'Des champs égyptiens aux marchés mondiaux.',
    zh: '从埃及农田直达全球市场。',
  },
}

//5 stpes
export const FLAX_PROCESS = {
  badge: {
    en: 'INTEGRATED VALUE CHAIN',
    ar: 'سلسلة الإنتاج والتصدير المتكاملة',
    fr: 'CHAÎNE DE VALEUR INTÉGRÉE',
    zh: '全链条生产与出口交付',
  },
  title: {
    en: 'From straw to shipment',
    ar: 'من القش حتى الشحن النهائي',
    fr: 'De la paille à l\'expédition',
    zh: '从原料原茎到全球装运',
  },
  subtitle: {
    en: 'Five steps. One roof.',
    ar: 'خمس مراحل متكاملة. تحت سقف واحد.',
    fr: 'Cinq étapes. Un seul toit.',
    zh: '五大严谨工序 · 全程一体把控',
  },
  steps: [
    {
      number: '01',
      photo: '/products/Field-1.png',
      title: {
        en: 'Field',
        ar: 'الحقل',
        fr: 'Le Champ',
        zh: '天然产区',
      },
      desc: {
        en: 'Nile Delta flax straw, retted under the same sun it grew in.',
        ar: 'قش كتان من دلتا النيل، معتّن ومجفف تحت نفس الشمس التي نما تحتها.',
        fr: 'Paille de lin du delta du Nil, rouie sous le même soleil où elle a grandi.',
        zh: '精选尼罗河三角洲天然亚麻原茎，在孕育生长的同一艳阳下完成自然温润沤麻。',
      },
    },
    {
      number: '02',
      photo: '/products/Scutch.png',
      title: {
        en: 'Scutch',
        ar: 'التسليط (فصل الألياف)',
        fr: 'Le Teillage',
        zh: '机械打成',
      },
      desc: {
        en: 'Turbines free the long line fiber and knock out the shives.',
        ar: 'توربينات وماكينات حديثة تفصل ألياف الخطوط الطويلة وتتخلص من القشور والشوائب.',
        fr: 'Les turbines libèrent la fibre longue et éliminent complètement les anas.',
        zh: '高效涡轮打麻机精准剥离韧性长纤维，高效剔除木质麻屑与天然碎渣。',
      },
    },
    {
      number: '03',
      photo: '/products/Hackle-1.png',
      title: {
        en: 'Hackle',
        ar: 'التمشيط',
        fr: 'Le Peignage',
        zh: '精梳整理',
      },
      desc: {
        en: 'Steel pins comb the fiber parallel, uniform, spinning-ready.',
        ar: 'أمشاط فولاذية دقيقة تجعل الألياف متوازية وموحدة وجاهزة للغزل الفوري.',
        fr: 'Des pointes d\'acier peignent les fibres en parallèle, uniformes et prêtes pour la filature.',
        zh: '高密特种钢针纵向多道梳整，使纤维顺直平行、条干均匀，直接适配精密纺纱。',
      },
    },
    {
      number: '04',
      photo: '/products/Bale-1.png',
      title: {
        en: 'Bale',
        ar: 'الكبس في بالات',
        fr: 'Le Pressage en Balles',
        zh: '高密打包',
      },
      desc: {
        en: 'Pressed at 200–250 kg, graded, marked, container-planned.',
        ar: 'مكبوس في بالات زنة 200–250 كجم، مصنفة بالرتب ومخططة للشحن بالحاويات.',
        fr: 'Pressé en balles de 200 à 250 kg, classifié, étiqueté et préparé pour les conteneurs.',
        zh: '高压液压打包成 200–250 公斤标准包，等级严格印标识，科学规划集装箱配载。',
      },
    },
    {
      number: '05',
      photo: '/products/Ship-1.png',
      title: {
        en: 'Ship',
        ar: 'الشحن والتصدير',
        fr: 'L\'Expédition',
        zh: '全球海运',
      },
      desc: {
        en: 'FOB, CFR, or CIF — to your port, with full export documents.',
        ar: 'تسليم FOB أو CFR أو CIF — مباشرة إلى مينائك مع كامل وثائق التصدير والشهادات الرسمية.',
        fr: 'FOB, CFR ou CIF — directement à votre port, avec tous les documents officiels d\'exportation.',
        zh: '支持 FOB、CFR 或 CIF 条款 — 点对点直达目的地港口，随附完备出口通关质检证书。',
      },
    },
  ],
}
//product
export const CATALOG_PRODUCTS: CatalogProduct[] = [
   /* scutched-flax */
 
 
  {
    id: 'flax-seeds',
    pageNumber: '01',
    category: 'specialty-seeds',
    name: 'Flax Seeds',
    translatedName: {
      en: 'Flax Seeds',
      ar: 'بذور كتان',
      fr: 'Graines de Lin',
      zh: '优选高纯度亚麻籽',
    },
    photo: '/products/1_Flax_Seeds.jpg?v=2',
   
description: {
  en: 'We offer some of the finest-quality flax seeds available worldwide, carefully selected to meet high agricultural standards. These high-quality seeds are selected for planting, supporting healthy growth and reliable agricultural production.',
  ar: 'نقدم بذور كتان من أجود الأنواع المتاحة عالميًا، يتم اختيارها بعناية لتلبية المعايير الزراعية العالية. وهي بذور عالية الجودة مخصصة للزراعة، وتدعم النمو الصحي والإنتاج الزراعي الموثوق.',
  fr: 'Nous proposons des graines de lin parmi les meilleures qualités disponibles dans le monde, soigneusement sélectionnées pour répondre aux normes agricoles élevées. Ces graines de haute qualité sont destinées aux semis et favorisent une croissance saine ainsi qu’une production agricole fiable.',
  zh: '我们提供全球优质亚麻种子，经过精心挑选，符合高标准的农业要求。这些优质种子专用于种植，有助于作物健康生长和农业稳定生产。'
},

    specifications: {
      en: ['High germination rate', 'Carefully cleaned & sorted'],
      ar: ['نسبة إنبات عالية ونقاء ممتاز', 'منقّاة ومفروزة بعناية فائقة'],
      fr: ['Haute pureté & excellent taux de germination', 'Soigneusement nettoyées et triées'],
      zh: ['高纯度与优异出苗发芽率', '严选精细除杂与颗粒饱满筛选'],
    },
    applications: {
      en: ['Agricultural planting'],
      ar: ['الزراعة والإنتاج الزراعي'],
      fr: ['Semis agricole'],
      zh: ['规模化农业优种种植'],
    },
    detailSheet: {
      paragraphs: {
        en: [
          'Flaxseed, also known as linseed, is available in natural brown and golden varieties.',
          'Our seeds are supplied whole or cleaned and graded according to customer requirements and agricultural needs.',
        ],
        ar: [
          'تتوفر بذور الكتان، والمعروفة أيضاً ببذور اللينسيد، بالأصناف الطبيعية البنية والذهبية.',
          'تُورّد البذور كاملة أو منقّاة ومفرزة وفق متطلبات العملاء والاحتياجات الزراعية.',
        ],
        fr: [
          'Les graines de lin (linseed) sont disponibles dans nos variétés naturelles brunes et dorées.',
          'Nos graines sont fournies entières ou nettoyées et triées selon les exigences des clients et les besoins agricoles.',
        ],
        zh: [
          '亚麻籽（亦称胡麻籽）提供天然棕色与金色两种优质品种。',
          '我们的亚麻籽可根据客户需求及农业用途提供原籽或经过精选分级的净籽。',
        ],
      },
      importantNotice: {
        label: {
          en: 'IMPORTANT',
          ar: 'تنويه هام',
          fr: 'IMPORTANT',
          zh: '重要提示',
        },
        text: {
          en: 'For agricultural planting and cultivation only · not for food consumption or industrial use.',
          ar: 'للزراعة والاستزراع الزراعي فقط · وليست مخصصة للاستهلاك الغذائي أو الاستخدامات الصناعية.',
          fr: 'Uniquement destiné aux semis et à la culture agricole · impropre à la consommation alimentaire ou à un usage industriel.',
          zh: '仅限农业播种与种植使用 · 不用于食品消费或工业用途。',
        },
      },
      postNoticeParagraphs: {
        en: [
          'We offer high-quality flax seeds, carefully selected to meet agricultural standards and customer requirements.',
        ],
        ar: [
          'نوفّر بذور كتان عالية الجودة منتقاة بعناية لتلبية المعايير الزراعية ومتطلبات العملاء.',
        ],
        fr: [
          'Nous proposons des graines de lin de haute qualité, rigoureusement sélectionnées pour répondre aux normes agricoles et aux exigences de nos clients.',
        ],
        zh: [
          '我们提供精挑细选的高品质亚麻种子，严格符合农业种植标准及客户需求。',
        ],
      },
      specTable: [
        {
          label: { en: 'Type', ar: 'النوع', fr: 'Type', zh: '品种类型' },
          value: {
            en: 'Brown · Golden',
            ar: 'بني · ذهبي',
            fr: 'Brun · Doré',
            zh: '棕色 · 金色',
          },
        },
        {
          label: { en: 'Form', ar: 'الشكل', fr: 'Forme', zh: '产品形态' },
          value: {
            en: 'Whole · Cleaned',
            ar: 'كاملة · منقّاة',
            fr: 'Entières · Nettoyées',
            zh: '整粒原籽 · 精选净籽',
          },
        },
        {
          label: { en: 'Purity', ar: 'درجة النقاء', fr: 'Pureté', zh: '纯度' },
          value: {
            en: 'According to customer requirements',
            ar: 'وفق متطلبات العميل',
            fr: 'Selon les exigences du client',
            zh: '按客户需求标准确定',
          },
        },
        {
          label: { en: 'Moisture', ar: 'نسبة الرطوبة', fr: 'Humidité', zh: '水分含量' },
          value: {
            en: 'According to agreed specifications',
            ar: 'وفق المواصفات المتفق عليها',
            fr: 'Selon les spécifications convenues',
            zh: '按双方约定规格执行',
          },
        },
        {
          label: { en: 'Packing', ar: 'التعبئة', fr: 'Conditionnement', zh: '包装方式' },
          value: {
            en: 'Bags · Bulk, as agreed',
            ar: 'أجولة · سائب حسب الاتفاق',
            fr: 'Sacs · Vrac, selon accord',
            zh: '袋装 · 散装（按约定方式）',
          },
        },
      ],
      typicalUses: {
        en: ['Agricultural planting and cultivation only.'],
        ar: ['للزراعة والاستزراع الزراعي فقط.'],
        fr: ['Semis et culture agricole uniquement.'],
        zh: ['仅限农业播种与种植培育。'],
      },
      ordering: {
        heading: {
          en: 'Ordering',
          ar: 'الطلب والحجز',
          fr: 'Commandes',
          zh: '订购须知',
        },
        paragraphs: {
          en: [
            'Pre-orders are required 6 months in advance. Please specify the variety and quantity when placing your order.',
            'A special catalog is available upon request.',
          ],
          ar: [
            'يلزم الحجز والطلب المسبق قبل الموعد بـ 6 أشهر. يرجى تحديد الصنف والكمية المطلوبة عند تقديم الطلب.',
            'يتوفر كتالوج خاص عند الطلب.',
          ],
          fr: [
            'Les précommandes sont requises 6 mois à l’avance. Veuillez préciser la variété et la quantité lors de votre commande.',
            'Un catalogue spécialisé est disponible sur demande.',
          ],
          zh: [
            '须提前 6 个月进行预订下单，请在下单时注明所需品种与数量。',
            '可应要求提供专属品种画册资料。',
          ],
        },
      },
    },
  },
  
 
   {
    
    id: 'scutched-flax',
    pageNumber: '02',
    category: 'long-fiber',
    name: 'Scutched Flax',
    translatedName: {
      en: 'Scutched Flax',
      ar: 'الكتان المشوط',
      fr: 'Lin Teillé',
      zh: '机械打成长亚麻',
    },
    photo: '/products/scutched_flax_new.jpg',
    description: {
      en: 'Long flax fibers mechanically cleaned using special machines to remove impurities and woody parts.',
      ar: 'الكتان المشوط: ألياف كتان طويلة منظفة ميكانيكياً باستخدام ماكينات خاصة لإزالة الشوائب والأجزاء الخشبية.',
      fr: 'Fibres de lin longues nettoyées mécaniquement à l\'aide de machines spéciales pour éliminer les impuretés et les parties ligneuses.',
      zh: '经专业设备机械加工提纯的长亚麻纤维，彻底剔除木质颗粒与杂质。',
    },
    specifications: {
      en: ['Two grades: A (High Purity), B', 'Packed in 200–250 kg bales'],
      ar: ['رتبتان: رتبة أ (عالية النقاء)، رتبة ب', 'مكبوس في بالات زنة 200–250 كجم'],
      fr: ['Deux grades : A (Haute Pureté), B', 'Emballé en balles de 200 à 250 kg'],
      zh: ['提供两种等级：A 级（高纯度）、B 级', '标准打包重量：200–250 公斤/包'],
    },
    applications: {
      en: ['Spinning', 'Plumbing', 'Decorative purposes'],
      ar: ['الغزل والنسيج', 'أعمال السباكة والعزل', 'أغراض الديكور والتزيين'],
      fr: ['Filature', 'Plomberie', 'Applications décoratives'],
      zh: ['纺纱织造', '管道密封', '装饰工艺'],
    },
    

detailSheet: {
  paragraphs: {
    en: [
      'Scutching separates the long line fiber from the flax straw. We grade the output the way European buyers expect:',
      'Bales are pressed at roughly 250 kg for efficient container loading. Our scutched flax ships regularly to spinners and processors in Belgium, France, and China.',
    ],
    ar: [
      'تفصل عملية الشوط الميكانيكي ألياف الكتان الطويلة عن قش الكتان. ونصنف المنتج وفقاً لمعايير الجودة التي يتوقعها المشترون الأوروبيون:',
      'يتم كبس الألياف في بالات تزن حوالي 250 كجم لتسهيل تحميل الحاويات بكفاءة. ويتم تصدير ألياف الكتان المشطوبة بانتظام إلى مصانع الغزل والمعالجة في بلجيكا وفرنسا والصين.',
    ],
    fr: [
      'Le teillage sépare les longues fibres de lin de la paille de lin. Nous classons le produit selon les normes de qualité attendues par les acheteurs européens :',
      'Les fibres sont pressées en balles d’environ 250 kg pour faciliter le chargement des conteneurs. Notre lin teillé est régulièrement expédié aux filatures et transformateurs en Belgique, en France et en Chine.',
    ],
    zh: [
      '打麻工艺将亚麻秸秆中的长纤维分离出来。我们按照欧洲买家的质量标准对产品进行分级：',
      '纤维被压制成约 250 公斤的包，以便高效装载集装箱。我们的打麻亚麻纤维定期出口至比利时、法国和中国的纺纱厂及加工企业。',
    ],
  },

  gradeDetails: {
    en: [
      'Grade A – clean, well-dressed fiber, free of shives.',
      'Grade B – carries more shive content at a lower price point, for applications where absolute cleanliness matters less.',
      'Grade C – the entry grade, with the highest shive content and the lowest price, for cost-driven applications and processes with their own cleaning stage.',
    ],
    ar: [
      'الدرجة A – ألياف نظيفة ومعالجة جيداً وخالية من القشور الخشبية.',
      'الدرجة B – تحتوي على نسبة أكبر من القشور الخشبية بسعر أقل، للتطبيقات التي لا تتطلب درجة عالية من النظافة.',
      'الدرجة C – الدرجة الاقتصادية، وتحتوي على أعلى نسبة من القشور الخشبية وأقل سعر، للتطبيقات الحساسة للتكلفة والعمليات التي تتضمن مرحلة تنظيف خاصة بها.',
    ],
    fr: [
      'Grade A – fibre propre et bien préparée, sans anas.',
      'Grade B – contient davantage d’anas à un prix inférieur, pour les applications où une propreté absolue est moins importante.',
      'Grade C – grade d’entrée de gamme, avec la teneur en anas la plus élevée et le prix le plus bas, destiné aux applications économiques et aux procédés disposant de leur propre étape de nettoyage.',
    ],
    zh: [
      'A 级 – 洁净且经过良好处理的纤维，不含麻屑。',
      'B 级 – 含有较多麻屑，价格较低，适用于对绝对洁净度要求不高的应用。',
      'C 级 – 入门等级，麻屑含量最高，价格最低，适用于注重成本且具有独立清洁工序的加工流程。',
    ],
  },

  specTable: [
    {
      label: {
        en: 'Grades',
        ar: 'درجات الجودة',
        fr: 'Grades',
        zh: '等级',
      },
      value: {
        en: 'A (clean, shive-free) · B (economical) · C (entry)',
        ar: 'A (نظيفة وخالية من القشور) · B (اقتصادية) · C (درجة أساسية)',
        fr: 'A (propre, sans anas) · B (économique) · C (entrée de gamme)',
        zh: 'A 级（洁净无麻屑）· B 级（经济型）· C 级（入门级）',
      },
    },
    {
      label: {
        en: 'Packing',
        ar: 'التعبئة',
        fr: 'Conditionnement',
        zh: '包装',
      },
      value: {
        en: 'Pressed bales, ≈ 250 kg',
        ar: 'بالات مكبوسة، حوالي 250 كجم',
        fr: 'Balles pressées, ≈ 250 kg',
        zh: '压制包，约 250 公斤',
      },
    },
   
  ],

  typicalUses: {
    en: [
      'Wet spinning',
      'Hackling feedstock',
      'Technical textiles',
    ],
    ar: [
      'الغزل الرطب',
      'مواد خام لعملية تمشيط ألياف الكتان',
      'المنسوجات التقنية والصناعية',
    ],
    fr: [
      'Filature humide',
      'Matière première pour le peignage',
      'Textiles techniques',
    ],
    zh: [
      '湿法纺纱',
      '精梳加工原料',
      '工业技术纺织品',
    ],
  },
},


  },
  /* hackled-flax */
  {
    id: 'hackled-flax',
    pageNumber: '03',
    category: 'long-fiber',
    name: 'Hackled Flax',
    translatedName: {
      en: 'Hackled Flax',
      ar: 'كتان ممشط',
      fr: 'Lin Peigné',
      zh: '精梳优质长亚麻',
    },
    photo: '/products/hackled_flax_new.jpg',
    description: {
      en: 'Long flax fibers combed after scutching, featuring higher fineness and uniformity.',
      ar: 'كتان ممشط: ألياف كتان طويلة ممشطة بعد التسليط، تتميز بنعومة فائقة وتجانس عالٍ في الخيوط.',
      fr: 'Fibres de lin longues peignées après teillage, offrant une finesse et une uniformité supérieures.',
      zh: '经打成后再经梳理的长纤维，兼具极高的细度与纤维均匀度。',
    },
    specifications: {
      en: ['Fully hackled', 'Packed in 200 kg bales'],
      ar: ['تمشيط كامل عالي النقاء', 'مكبوس في بالات زنة 200 كجم'],
      fr: ['Entièrement peigné', 'Emballé en balles de 200 kg'],
      zh: ['全精梳工艺加工', '标准打包重量：200 公斤/包'],
    },
    applications: {
      en: ['Fine spinning', 'Preparation for sliver or derived forms'],
      ar: ['الغزل الفاخر الدقيق', 'تجهيز أشرطة الشلة والمنتجات المشتقة'],
      fr: ['Filature fine de luxe', 'Préparation pour rubans de filature et formes dérivées'],
      zh: ['高支精细纺纱', '制条与衍生纤维加工前序准备'],
    },
    
detailSheet: {
  paragraphs: {
    en: [
      'Hackling combs scutched flax over beds of fine pins, stripping out short fibers and remaining shives until only parallel, uniform line fiber is left. It is the raw material for fine linen spinning.',
      'We supply hackled flax to mills in Belgium, France, and Russia, and hackled line sliver to Belgium and Romania. We also have a good and long-term market in India and Pakistan for long flax fiber, short flax fiber, cottonised flax, and flax sliver.',
    ],
    ar: [
      'تقوم عملية تمشيط الكتان بتمرير الألياف المشطوبة ميكانيكياً على أسِرّة من الإبر الدقيقة، لإزالة الألياف القصيرة وبقايا القشور الخشبية، حتى يتبقى فقط ألياف طويلة متوازية ومتجانسة. وتُعد هذه الألياف المادة الخام المستخدمة في غزل خيوط الكتان الفاخرة.',
      'نقوم بتوريد الكتان الممشط إلى مصانع الغزل في بلجيكا وفرنسا وروسيا، كما نوفر شريط ألياف الكتان الممشط (Line Sliver) إلى بلجيكا ورومانيا. ولدينا أيضًا سوق قوي وطويل الأمد في الهند وباكستان للألياف الطويلة والقصيرة والكتان المحول إلى ألياف قطنية (Cottonised Flax) وشريط ألياف الكتان.',
    ],
    fr: [
      'Le peignage du lin consiste à faire passer le lin teillé sur des lits de fines aiguilles afin d’éliminer les fibres courtes et les anas restants, jusqu’à obtenir uniquement des fibres longues, parallèles et uniformes. Cette fibre constitue la matière première pour la filature de lin fin.',
      'Nous fournissons du lin peigné aux filatures en Belgique, en France et en Russie, ainsi que du ruban de lin peigné (Line Sliver) à la Belgique et à la Roumanie. Nous disposons également d’un marché solide et durable en Inde et au Pakistan pour les fibres longues, les fibres courtes, le lin cotonnisé et les rubans de lin.',
    ],
    zh: [
      '精梳工艺通过将打麻后的亚麻纤维放置在细针梳理床上，去除短纤维和残留麻屑，最终留下平行、均匀的长纤维。这是生产优质亚麻纱线的原材料。',
      '我们向比利时、法国和俄罗斯的纺纱厂供应精梳亚麻纤维，并向比利时和罗马尼亚供应精梳亚麻条（Line Sliver）。此外，我们在印度和巴基斯坦拥有稳定且长期的市场，供应长亚麻纤维、短亚麻纤维、棉化亚麻纤维以及亚麻条。',
    ],
  },

  specTable: [
    {
      label: {
        en: 'Process',
        ar: 'المعالجة',
        fr: 'Procédé',
        zh: '加工工艺',
      },
      value: {
        en: 'Combed (hackled) line fiber',
        ar: 'ألياف كتان طويلة ممشطة',
        fr: 'Fibre longue de lin peignée',
        zh: '精梳亚麻长纤维',
      },
    },
    {
      label: {
        en: 'Also Available',
        ar: 'منتجات متوفرة أيضًا',
        fr: 'Également disponible',
        zh: '其他可供应产品',
      },
      value: {
        en: 'Hackled line sliver',
        ar: 'شريط ألياف الكتان الممشط (Hackled Line Sliver)',
        fr: 'Ruban de lin peigné (Hackled Line Sliver)',
        zh: '精梳亚麻条（Hackled Line Sliver）',
      },
    },
   
  ],

  typicalUses: {
    en: [
      'Fine linen yarn',
      'Wet spinning',
      'Line sliver production',
    ],
    ar: [
      'إنتاج خيوط الكتان الفاخرة',
      'الغزل الرطب',
      'إنتاج شرائط ألياف الكتان الطويلة (Line Sliver)',
    ],
    fr: [
      'Fils de lin fins',
      'Filature humide',
      'Production de rubans de lin',
    ],
    zh: [
      '优质亚麻纱线',
      '湿法纺纱',
      '亚麻条生产',
    ],
  },
},

  },
   /* hackled-flax-sliver */
  {
    id: 'hackled-flax-sliver',
    pageNumber: '04',
    category: 'long-fiber',
    name: 'Hackled Flax in Sliver',
    translatedName: {
      en: 'Hackled Flax in Sliver',
      ar: 'كتان ممشط على شكل أشرطة',
      fr: 'Ruban de Lin Peigné',
      zh: '精梳亚麻条',
    },
    photo: '/products/hackled_flax_sliver_new.jpg',
    description: {
      en: 'Combed flax fibers processed into sliver form for easier feeding into spinning machines.',
      ar: 'كتان ممشط باللون الفضي: ألياف كتان ممشطة مجهزة على شكل أشرطة مستمرة لسهولة التغذية المباشرة في ماكينات الغزل.',
      fr: 'Fibres de lin peignées transformées en ruban pour une alimentation fluide des métiers à filer.',
      zh: '经精梳加工并集束成连续条状，便于直接喂入精密纺纱设备。',
    },
    specifications: {
      en: ['Ready for blending or direct spinning', 'Clean and uniform'],
      ar: ['جاهز للخلط أو الغزل المباشر', 'نظيف وموحد تماماً'],
      fr: ['Prêt pour le mélange ou la filature directe', 'Propre, pur et uniforme'],
      zh: ['适合直接纺纱或与混纺纤维配伍', '洁净度高且条干均匀'],
    },
    applications: {
      en: ['Spinning', 'Fiber blending'],
      ar: ['الغزل والنسيج', 'خلط ومزج الألياف'],
      fr: ['Filature industrielle', 'Mélange de fibres'],
      zh: ['纯麻纺纱', '多组分纤维混纺'],
    },
   
detailSheet: {
  paragraphs: {
    en: [
      'Hackled flax in sliver is produced by carefully combing long flax fibers through fine pins and gathering them into a continuous, uniform strand. This preparation ensures consistent fiber alignment and quality, making it suitable for further spinning processes.',
      'Our hackled flax sliver provides textile manufacturers with a ready-to-process material, supporting consistent yarn production and efficient downstream operations.',
    ],
    ar: [
      'يتم إنتاج شريط ألياف الكتان الممشط من خلال تمشيط ألياف الكتان الطويلة بعناية باستخدام إبر دقيقة، ثم تجميعها في شريط متصل ومتجانس. تضمن هذه العملية انتظام اتجاه الألياف وجودتها، مما يجعلها مناسبة لمراحل الغزل التالية.',
      'يوفر شريط الكتان الممشط لدينا لمصنعي المنسوجات مادة خام جاهزة للمعالجة، مما يساعد على إنتاج خيوط متجانسة وتحسين كفاءة عمليات التصنيع اللاحقة.',
    ],
    fr: [
      'Le ruban de lin peigné est produit en peignant soigneusement les longues fibres de lin à travers des aiguilles fines, puis en les rassemblant en un ruban continu et uniforme. Cette préparation garantit un alignement régulier des fibres et une qualité constante, adaptée aux étapes ultérieures de filature.',
      'Notre ruban de lin peigné fournit aux fabricants textiles une matière prête à être transformée, favorisant une production de fils régulière et des opérations de transformation en aval efficaces.',
    ],
    zh: [
      '精梳亚麻条通过使用细针仔细梳理长亚麻纤维，并将其汇集成连续、均匀的纤维条制成。这种预处理确保纤维排列整齐、质量稳定，使其适用于后续纺纱工序。',
      '我们的精梳亚麻条为纺织制造商提供可直接加工的原材料，有助于保持纱线生产的一致性，并提高后续加工流程的效率。',
    ],
  },

  specTable: [
    {
      label: {
        en: 'Product',
        ar: 'المنتج',
        fr: 'Produit',
        zh: '产品',
      },
      value: {
        en: 'Hackled Flax Sliver',
        ar: 'شريط ألياف الكتان الممشط',
        fr: 'Ruban de lin peigné',
        zh: '精梳亚麻条',
      },
    },
    {
      label: {
        en: 'Process',
        ar: 'المعالجة',
        fr: 'Procédé',
        zh: '加工工艺',
      },
      value: {
        en: 'Hackling and fiber alignment',
        ar: 'تمشيط الألياف ومحاذاتها',
        fr: 'Peignage et alignement des fibres',
        zh: '纤维精梳与排列',
      },
    },
    {
      label: {
        en: 'Form',
        ar: 'الشكل',
        fr: 'Forme',
        zh: '形态',
      },
      value: {
        en: 'Continuous sliver',
        ar: 'شريط ألياف متصل',
        fr: 'Ruban continu',
        zh: '连续纤维条',
      },
    },
    {
      label: {
        en: 'Fiber Type',
        ar: 'نوع الألياف',
        fr: 'Type de fibre',
        zh: '纤维类型',
      },
      value: {
        en: 'Long flax fiber',
        ar: 'ألياف الكتان الطويلة',
        fr: 'Fibres longues de lin',
        zh: '长亚麻纤维',
      },
    },
    {
      label: {
        en: 'Quality',
        ar: 'الجودة',
        fr: 'Qualité',
        zh: '质量',
      },
      value: {
        en: 'Uniform and parallel fibers',
        ar: 'ألياف متجانسة ومتوازية',
        fr: 'Fibres uniformes et parallèles',
        zh: '均匀且平行排列的纤维',
      },
    },
    {
      label: {
        en: 'Packing',
        ar: 'التعبئة',
        fr: 'Conditionnement',
        zh: '包装',
      },
      value: {
        en: 'According to customer requirements',
        ar: 'وفقًا لمتطلبات العملاء',
        fr: 'Selon les exigences des clients',
        zh: '根据客户要求',
      },
    },
  ],

  typicalUses: {
    en: [
      'Linen yarn spinning',
      'Wet spinning',
      'Textile manufacturing',
      'Further fiber processing',
    ],
    ar: [
      'غزل خيوط الكتان',
      'الغزل الرطب',
      'تصنيع المنسوجات',
      'مراحل معالجة الألياف الإضافية',
    ],
    fr: [
      'Filature de fils de lin',
      'Filature humide',
      'Fabrication textile',
      'Transformation supplémentaire des fibres',
    ],
    zh: [
      '亚麻纱线纺纱',
      '湿法纺纱',
      '纺织品制造',
      '进一步的纤维加工',
    ],
  },
},

  },
  {
    id: 'hackled-flax-tow',
    pageNumber: '05',
    category: 'tow-cottonised',
    name: 'Hackled Flax Tow',
    translatedName: {
      en: 'Hackled Flax Tow',
      ar: 'عوادم تمشيط الكتان',
      fr: 'Étoupes de Lin Peigné',
      zh: '精梳亚麻短麻',
    },
    photo: '/products/hackled_flax_tow_new.jpg',
    description: {
      en: 'Short flax fibers derived from hackling waste, naturally colored, with adjustable shives percentage upon request.',
      ar: 'شعر الكتان الناتج عن التسريح: ألياف كتان قصيرة مشتقة من عوادم التمشيط، بلون طبيعي، مع إمكانية ضبط نسبة القشور الخشبية حسب الطلب.',
      fr: 'Fibres courtes de lin issues du peignage, couleur naturelle, teneur en anas ajustable sur demande.',
      zh: '精梳副产短纤维，保持纯天然色泽，可根据客制要求调节麻屑含量。',
    },
    specifications: {
      en: ['Medium to short length', 'Customizable shives content'],
      ar: ['طول متوسط إلى قصير', 'نسبة قشور وشوائب قابلة للتخصيص'],
      fr: ['Longueur moyenne à courte', 'Teneur en anas personnalisable'],
      zh: ['中短纤维长度', '麻屑杂质含量可定制调整'],
    },
    applications: {
      en: ['Spinning up to Nm.5', 'Insulation', 'Technical material'],
      ar: ['الغزل حتى نمرة Nm.5', 'العزل الصوتي والحراري', 'المواد والتطبيقات التقنية'],
      fr: ['Filature jusqu\'à Nm.5', 'Isolation thermique/phonique', 'Matériaux techniques'],
      zh: ['低支纱纺造（至 Nm.5）', '环保保温隔热材料', '工业技术复合材料'],
    },
    detailSheet: {
      paragraphs: {
        en: [
          'Hackled flax tow collects the medium-to-short bast fibers combed out during long-fiber hackling, retaining natural unbleached flax strength and thermal performance.',
          'Shives percentage and carding cleanliness are adjustable upon buyer specification for coarse spinning, eco-insulation, and industrial export to South Asian and European mills.',
        ],
        ar: [
          'يتكوّن مشاق الكتان الممشط من الألياف القصيرة والمتوسطة الناتجة أثناء عملية التمشيط الدقيق، ويحتفظ بمتانة الكتان الطبيعي وخصائص العزل الفائقة.',
          'يمكن ضبط نسبة القشور الخشبية ودرجة التنقية وفق متطلبات كل عميل لتطبيقات الغزل السميك والعزل الصناعي والبيئي.',
        ],
        fr: [
          'L\'étoupe de lin peigné rassemble les fibres courtes et moyennes extraites lors du peignage, conservant la résistance mécanique et les propriétés isolantes du lin naturel.',
          'La teneur en anas et le niveau d\'épuration sont ajustables selon le cahier des charges pour la filature, l\'isolation écologique et les matériaux techniques.',
        ],
        zh: [
          '精梳短麻是在长麻精梳过程中梳理分离出的中短韧皮纤维，保留天然亚麻原色、优良强力与保温声学特性。',
          '可根据客户工艺需求定制调整麻屑残留比例与开松洁净度，稳定服务粗支纺纱与生态复合材料出口。',
        ],
      },
      specTable: [
        {
          label: { en: 'Process', ar: 'المعالجة', fr: 'Procédé', zh: '加工工艺' },
          value: {
            en: 'Medium-to-short tow separated during hackling',
            ar: 'مشاق كتان قصير إلى متوسط مفصول أثناء التمشيط',
            fr: 'Étoupe moyenne à courte issue du peignage',
            zh: '精梳工序分离的中短亚麻短纤维',
          },
        },
        {
          label: { en: 'Length & Color', ar: 'الطول واللون', fr: 'Longueur & Couleur', zh: '长度与色泽' },
          value: {
            en: 'Medium to short · Natural unbleached shade',
            ar: 'طول متوسط إلى قصير · لون طبيعي غير مبيّض',
            fr: 'Moyenne à courte · Teinte naturelle écrue',
            zh: '中短纤维长度 · 纯天然未漂白本色',
          },
        },
        {
          label: { en: 'Shives Content', ar: 'نسبة القشور', fr: 'Teneur en anas', zh: '麻屑含量' },
          value: {
            en: 'Adjustable upon customer request',
            ar: 'قابلة للتخصيص وفق متطلبات العميل',
            fr: 'Ajustable sur demande du client',
            zh: '按客户需求定制调节',
          },
        },
        {
          label: { en: 'Spinning Range', ar: 'نطاق الغزل', fr: 'Plage de filature', zh: '纺纱支数' },
          value: {
            en: 'Up to Nm.5 · Pressed export bales',
            ar: 'حتى نمرة Nm.5 · بالات تصدير مكبوسة',
            fr: 'Jusqu\'à Nm.5 · Balles pressées d\'exportation',
            zh: '可达 Nm.5 · 高压外贸打包',
          },
        },
      ],
      typicalUses: {
        en: ['Tow spinning up to Nm.5', 'Natural thermal & acoustic insulation', 'Technical & composite materials'],
        ar: ['غزل الخيوط السميكة حتى نمرة Nm.5', 'العزل الحراري والصوتي الطبيعي', 'المواد التقنية والمركبات الحيوية'],
        fr: ['Filature d\'étoupe jusqu\'à Nm.5', 'Isolation thermique et acoustique', 'Matériaux composites techniques'],
        zh: ['Nm.5 以下粗支麻纱纺造', '环保建筑保温隔音垫材', '汽车内饰与工业复合材料'],
      },
    },
  },
  {
    id: 'rescutched-flax-tow',
    pageNumber: '06',
    category: 'tow-cottonised',
    name: 'Rescutched Flax Tow',
    translatedName: {
      en: 'Rescutched Flax Tow',
      ar: 'شعر كتان معاد تشويطه',
      fr: 'Étoupes de Lin Reteillé',
      zh: '重打亚麻短麻',
    },
    photo: '/products/rescutched_flax_tow_new.jpg',
    description: {
      en: 'Very short flax fibers (under 8 cm), suitable for industrial uses or paper manufacturing.',
      ar: 'شعر كتان معاد تشويطه: ألياف كتان قصيرة جداً (أقل من 8 سم)، مخصصة للاستخدامات الصناعية وتصنيع الورق الممتاز.',
      fr: 'Fibres de lin très courtes (moins de 8 cm), adaptées aux usages industriels et à la fabrication de papier.',
      zh: '超短亚麻纤维（小于 8 厘米），专用于特种工业制造及高档纸浆造纸。',
    },
    specifications: {
      en: ['Further cleaned and refined', 'Packed in 200–250 kg bales'],
      ar: ['منظفة ومكررة بعناية فائقة', 'مكبوس في بالات زنة 200–250 كجم'],
      fr: ['Purifié et raffiné', 'Emballé en balles de 200 à 250 kg'],
      zh: ['经过深度除杂提纯', '标准打包重量：200–250 公斤/包'],
    },
    applications: {
      en: ['Paper pulp', 'Non-woven products'],
      ar: ['لب الورق الفاخر', 'الأقمشة والمنتجات غير المنسوجة'],
      fr: ['Pâte à papier de haute qualité', 'Produits non tissés'],
      zh: ['特种高韧性纸浆', '非织造布与无纺材料'],
    },
    

detailSheet: {
  paragraphs: {
    en: [
      'Rescutched tow – known in the trade as Arrous – is short flax fiber recovered from scutching and passed through a second cleaning stage to bring shive content down. The result is a consistent, economical fiber for coarser yarns, felts, and technical applications.',
      'Arrous is available in 2, 3, 4, 5, and 6 drums. On request, manual cleaning and UV inspection bring the fiber to the highest quality level and ensure the material is completely free from contamination.',
      'Our Arrous ships primarily to China, and we also serve long-term short-fiber markets in India and Pakistan. Machine tow is supplied to Belgium.',
    ],
    ar: [
      'شعيرات الكتان المعاد تنظيفها (Rescutched Tow)، والمعروفة تجاريًا باسم Arrous، هي ألياف كتان قصيرة يتم استخلاصها من عملية الشوط الميكانيكي، ثم تمريرها خلال مرحلة تنظيف ثانية لتقليل نسبة القشور الخشبية. والنتيجة ألياف متجانسة واقتصادية مناسبة لإنتاج الخيوط الخشنة واللباد والتطبيقات التقنية.',
      'يتوفر منتج Arrous بدرجات 2 و3 و4 و5 و6 براميل. وعند الطلب، يمكن إجراء التنظيف اليدوي والفحص بالأشعة فوق البنفسجية (UV) للوصول إلى أعلى مستويات الجودة وضمان خلو المادة تمامًا من التلوث.',
      'يتم تصدير منتج Arrous بشكل أساسي إلى الصين، ولدينا أيضًا أسواق طويلة الأمد للألياف القصيرة في الهند وباكستان. كما يتم توريد ألياف Machine Tow إلى بلجيكا.',
    ],
    fr: [
      'L’étoupe de lin retraitée (Rescutched Tow), connue dans le commerce sous le nom d’Arrous, est une fibre courte récupérée lors du teillage puis soumise à une deuxième étape de nettoyage afin de réduire sa teneur en anas. Le résultat est une fibre homogène et économique, adaptée aux fils grossiers, aux feutres et aux applications techniques.',
      'Arrous est disponible en qualités 2, 3, 4, 5 et 6 drums. Sur demande, un nettoyage manuel et une inspection aux UV permettent d’atteindre le plus haut niveau de qualité et de garantir une matière totalement exempte de contamination.',
      'Notre Arrous est principalement exporté vers la Chine et nous desservons également des marchés durables de fibres courtes en Inde et au Pakistan. L’étoupe mécanique (Machine Tow) est fournie à la Belgique.',
    ],
    zh: [
      '再清理亚麻短纤维（Rescutched Tow）在行业内称为 Arrous，是从打麻过程中回收的短亚麻纤维，并经过第二次清洁处理以降低麻屑含量。最终得到均匀且经济实惠的纤维，适用于粗纱、毛毡及技术应用。',
      'Arrous 提供 2、3、4、5 和 6 桶等级。根据客户要求，可进行人工清洁和紫外线（UV）检查，以达到最高质量标准，并确保材料完全不受污染。',
      '我们的 Arrous 主要出口到中国，同时在印度和巴基斯坦拥有长期稳定的短纤维市场。Machine Tow 则供应至比利时。',
    ],
  },

  specTable: [
    {
      label: {
        en: 'Trade Name',
        ar: 'الاسم التجاري',
        fr: 'Nom commercial',
        zh: '商品名称',
      },
      value: {
        en: 'Arrous',
        ar: 'Arrous',
        fr: 'Arrous',
        zh: 'Arrous',
      },
    },
    {
      label: {
        en: 'Process',
        ar: 'المعالجة',
        fr: 'Procédé',
        zh: '加工工艺',
      },
      value: {
        en: 'Double-cleaned scutching tow',
        ar: 'شعيرات كتان ناتجة عن الشوط الميكانيكي ومنظفة على مرحلتين',
        fr: 'Étoupe de teillage nettoyée en deux étapes',
        zh: '经过两次清洁处理的打麻短纤维',
      },
    },
    {
      label: {
        en: 'Drum Qualities',
        ar: 'درجات البراميل',
        fr: 'Qualités en drums',
        zh: '桶装等级',
      },
      value: {
        en: '2 · 3 · 4 · 5 · 6 drums',
        ar: '2 · 3 · 4 · 5 · 6 براميل',
        fr: '2 · 3 · 4 · 5 · 6 drums',
        zh: '2 · 3 · 4 · 5 · 6 桶',
      },
    },
    {
      label: {
        en: 'Quality Control',
        ar: 'مراقبة الجودة',
        fr: 'Contrôle qualité',
        zh: '质量控制',
      },
      value: {
        en: 'Manual cleaning · UV inspection – contamination-free',
        ar: 'تنظيف يدوي · فحص بالأشعة فوق البنفسجية (UV) لضمان الخلو من التلوث',
        fr: 'Nettoyage manuel · Inspection UV – sans contamination',
        zh: '人工清洁 · 紫外线检查（UV）– 确保无污染',
      },
    },
  
  ],

  typicalUses: {
    en: [
      'Coarse yarns',
      'Felts & nonwovens',
      'Technical fiber',
    ],
    ar: [
      'إنتاج الخيوط الخشنة',
      'تصنيع اللباد والمواد غير المنسوجة',
      'الألياف التقنية',
    ],
    fr: [
      'Fils grossiers',
      'Feutres et non-tissés',
      'Fibres techniques',
    ],
    zh: [
      '粗纱生产',
      '毛毡及非织造材料',
      '技术纤维',
    ],
  },
},


  },
  {
    id: 'rescutched-tow-sliver',
    pageNumber: '07',
    category: 'tow-cottonised',
    name: 'Rescutched Tow Sliver',
    translatedName: {
      en: 'Rescutched Tow Sliver',
      ar: 'شريط تو كتان معاد تقشيره',
      fr: 'Ruban d\'Étoupes Reteillées',
      zh: '重打短麻条',
    },
    photo: '/products/rescutched_tow_sliver_new.jpg',
    description: {
      en: 'European flax fibers reprocessed to resemble cotton in softness and length, ideal for cotton system spinning.',
      ar: 'شريط تو كتان معاد تقشيره: ألياف كتان أوروبية معاد معالجتها لتشبه القطن في النعومة والطول، مثالية لمنظومات غزل القطن.',
      fr: 'Fibres de lin européennes retraitées pour égaler le coton en douceur et longueur, idéales pour la filature cotonnière.',
      zh: '进口优质亚麻纤维经特种柔化重构，在触感与长度上趋近棉纤维，完美适配棉纺体系。',
    },
    specifications: {
      en: ['High softness', 'Suitable for 20%–75% blending with cotton'],
      ar: ['نعومة ولمس فائق', 'مناسب للخلط مع القطن بنسبة 20%–75%'],
      fr: ['Grande douceur au toucher', 'Idéal pour mélange 20% à 75% avec le coton'],
      zh: ['高柔韧性与极佳亲肤感', '适配 20%–75% 棉麻混纺配比'],
    },
    applications: {
      en: ['Cotton-blend spinning', 'Technical textiles', 'Eco-friendly textiles'],
      ar: ['غزل خلطات القطن والكتان', 'المنسوجات التقنية', 'المنسوجات الصديقة للبيئة'],
      fr: ['Filature en mélange coton', 'Textiles techniques', 'Textiles éco-responsables'],
      zh: ['棉麻高支混纺', '高性能产业用纺织品', '高端环保面料开发'],
    },
    
detailSheet: {
  paragraphs: {
    en: [
      'Rescutched tow sliver is produced by processing short flax fibers through an additional cleaning and preparation stage, removing remaining shives and impurities before forming the fibers into a continuous, uniform sliver.',
      'This process improves fiber cleanliness and consistency, providing a prepared material suitable for further spinning and textile applications. It offers manufacturers a practical solution for working with short flax fibers in continuous sliver form.',
    ],
    ar: [
      'يتم إنتاج شريط ألياف الكتان القصيرة المعاد تنظيفها من خلال إخضاع الألياف القصيرة لمرحلة إضافية من التنظيف والتجهيز، لإزالة القشور الخشبية والشوائب المتبقية قبل تجميع الألياف في شريط متصل ومتجانس.',
      'تعمل هذه العملية على تحسين نظافة الألياف وتجانسها، مما يوفر مادة مجهزة ومناسبة لمراحل الغزل والتطبيقات النسيجية اللاحقة. كما تقدم للمصنعين حلاً عمليًا لاستخدام ألياف الكتان القصيرة في صورة شريط متصل.',
    ],
    fr: [
      'Le ruban d’étoupe de lin retraitée est obtenu en soumettant les fibres courtes de lin à une étape supplémentaire de nettoyage et de préparation, afin d’éliminer les anas et les impuretés restants avant de former les fibres en un ruban continu et uniforme.',
      'Ce procédé améliore la propreté et la régularité des fibres, fournissant une matière préparée adaptée aux opérations ultérieures de filature et aux applications textiles. Il offre aux fabricants une solution pratique pour travailler avec des fibres courtes de lin sous forme de ruban continu.',
    ],
    zh: [
      '再清洁亚麻短纤维条通过对短亚麻纤维进行额外的清洁和预处理工序制成，在将纤维集合成连续、均匀的纤维条之前，去除残留的麻屑和杂质。',
      '这一工艺提高了纤维的洁净度和均匀性，提供适合进一步纺纱和纺织应用的预处理材料。它为制造商提供了一种实用的解决方案，使短亚麻纤维能够以连续纤维条的形式投入生产。',
    ],
  },

  specTable: [
    {
      label: {
        en: 'Product',
        ar: 'المنتج',
        fr: 'Produit',
        zh: '产品',
      },
      value: {
        en: 'Rescutched Tow Sliver',
        ar: 'شريط ألياف الكتان القصيرة المعاد تنظيفها',
        fr: 'Ruban d’étoupe de lin retraitée',
        zh: '再清洁亚麻短纤维条',
      },
    },
    {
      label: {
        en: 'Process',
        ar: 'المعالجة',
        fr: 'Procédé',
        zh: '加工工艺',
      },
      value: {
        en: 'Double cleaning and sliver preparation',
        ar: 'التنظيف المزدوج وتجهيز شريط الألياف',
        fr: 'Double nettoyage et préparation du ruban',
        zh: '双重清洁与纤维条制备',
      },
    },
    {
      label: {
        en: 'Fiber Type',
        ar: 'نوع الألياف',
        fr: 'Type de fibre',
        zh: '纤维类型',
      },
      value: {
        en: 'Short flax fibers',
        ar: 'ألياف الكتان القصيرة',
        fr: 'Fibres courtes de lin',
        zh: '短亚麻纤维',
      },
    },
    {
      label: {
        en: 'Form',
        ar: 'الشكل',
        fr: 'Forme',
        zh: '形态',
      },
      value: {
        en: 'Continuous sliver',
        ar: 'شريط ألياف متصل',
        fr: 'Ruban continu',
        zh: '连续纤维条',
      },
    },
    {
      label: {
        en: 'Quality',
        ar: 'الجودة',
        fr: 'Qualité',
        zh: '质量',
      },
      value: {
        en: 'Improved cleanliness and consistency',
        ar: 'نظافة وتجانس محسّنان',
        fr: 'Propreté et régularité améliorées',
        zh: '洁净度与均匀性得到改善',
      },
    },
    {
      label: {
        en: 'Packing',
        ar: 'التعبئة',
        fr: 'Conditionnement',
        zh: '包装',
      },
      value: {
        en: 'According to customer requirements',
        ar: 'وفقًا لمتطلبات العملاء',
        fr: 'Selon les exigences des clients',
        zh: '根据客户要求',
      },
    },
  ],

  typicalUses: {
    en: [
      'Short-fiber spinning',
      'Coarse yarn production',
      'Textile manufacturing',
      'Technical fiber applications',
    ],
    ar: [
      'غزل الألياف القصيرة',
      'إنتاج الخيوط الخشنة',
      'تصنيع المنسوجات',
      'تطبيقات الألياف التقنية',
    ],
    fr: [
      'Filature de fibres courtes',
      'Production de fils grossiers',
      'Fabrication textile',
      'Applications en fibres techniques',
    ],
    zh: [
      '短纤维纺纱',
      '粗纱生产',
      '纺织品制造',
      '技术纤维应用',
    ],
  },
},

  },
  {
    id: 'cottonised-flax',
    pageNumber: '08',
    category: 'tow-cottonised',
    name: 'Cottonised Flax',
    translatedName: {
      en: 'Cottonised Flax',
      ar: 'الكتان المعالج بالقطن',
      fr: 'Lin Cotonisé',
      zh: '棉化软亚麻',
    },
    photo: '/products/cottonised_flax_new.jpg',
    description: {
      en: 'Egyptian flax treated to mimic cotton properties, short and soft, perfect for modern spinning processes.',
      ar: 'الكتان المعالج بالقطن: كتان معالج ليحاكي خصائص القطن، ألياف قصيرة وفائقة النعومة، مثالي لخطوط الغزل الحديثة.',
      fr: 'Lin traité pour reproduire les caractéristiques du coton, doux et court, parfait pour les métiers modernes.',
      zh: '天然亚麻经脱胶变性处理，兼具纯麻凉感与棉质柔软蓬松，专为现代高速纺纱打造。',
    },
    specifications: {
      en: ['Soft and blendable', 'Free from impurities'],
      ar: ['ناعم وقابل للخلط الفوري', 'خالٍ من الشوائب والعقد'],
      fr: ['Doux et facilement mélangeable', 'Exempt de toute impureté'],
      zh: ['纤维柔软极易混纺开松', '超高净度无杂质'],
    },
    applications: {
      en: ['Spinning up to Nm.15', 'Eco-textiles', 'Clothing; Insulation'],
      ar: ['الغزل حتى نمرة Nm.15', 'المنسوجات البيئية الخضراء', 'صناعة الملابس والعزل الطبيعي'],
      fr: ['Filature jusqu\'à Nm.15', 'Éco-textiles', 'Habillement et isolation naturelle'],
      zh: ['纺造可达 Nm.15 高支纱', '绿色环保生态纺织品', '高档服饰面料及生态保温层'],
    },
  
detailSheet: {
  paragraphs: {
    en: [
      'Cottonised flax is flax fiber cut and processed to behave like cotton on standard short-staple spinning equipment. We cut to your specification — anywhere between 38 and 51 mm — so the fiber drops straight into your existing process.',
      'We produce cottonised flax from all types of long flax fiber, short flax fiber, machine tow, and bleached flax — so the input can be matched to your target quality and price point.',
      'Mills typically blend 10% to over 50% flax with cotton, polyester, or viscose. The right ratio depends on the fineness of the fiber and the thickness of the yarn you are targeting; the resulting yarns run from Ne 8 up to Ne 55.',
      'The same fiber also performs outside textiles — in high-grade specialty paper and in natural insulation.',
    ],
    ar: [
      'الكتان المعالج ليحاكي ألياف القطن (Cottonised Flax) هو ألياف كتان يتم تقطيعها ومعالجتها لتعمل مثل القطن على معدات الغزل التقليدية المخصصة للألياف القصيرة. نقوم بتقطيع الألياف وفقًا لمواصفاتك، بأطوال تتراوح بين 38 و51 مم، لتكون مناسبة للاستخدام مباشرة في عمليات الإنتاج الحالية لديك.',
      'ننتج الكتان المعالج من جميع أنواع ألياف الكتان الطويلة والقصيرة، وشعيرات الكتان الناتجة عن الماكينات (Machine Tow)، والكتان المبيض، مما يتيح اختيار المادة الخام بما يتناسب مع مستوى الجودة والسعر المستهدف.',
      'تقوم مصانع الغزل عادةً بخلط الكتان بنسبة تتراوح من 10% إلى أكثر من 50% مع القطن أو البوليستر أو الفيسكوز. وتعتمد نسبة الخلط المناسبة على نعومة الألياف وسُمك الخيط المطلوب، حيث تتراوح نمرة الخيوط الناتجة من Ne 8 إلى Ne 55.',
      'ولا يقتصر استخدام هذه الألياف على صناعة المنسوجات، بل تُستخدم أيضًا في إنتاج الأوراق المتخصصة عالية الجودة ومواد العزل الطبيعية.',
    ],
    fr: [
      'Le lin cotonnisé est une fibre de lin coupée et traitée pour se comporter comme le coton sur les équipements standards de filature à fibres courtes. Nous coupons les fibres selon vos spécifications, entre 38 et 51 mm, afin qu’elles puissent être intégrées directement à votre processus de production existant.',
      'Nous produisons du lin cotonnisé à partir de tous les types de fibres longues de lin, de fibres courtes de lin, d’étoupe mécanique (Machine Tow) et de lin blanchi. La matière première peut ainsi être adaptée à la qualité et au prix souhaités.',
      'Les filatures mélangent généralement le lin dans des proportions allant de 10 % à plus de 50 % avec du coton, du polyester ou de la viscose. Le taux de mélange approprié dépend de la finesse de la fibre et du titre du fil souhaité. Les fils obtenus vont du Ne 8 au Ne 55.',
      'Cette même fibre trouve également des applications en dehors du textile, notamment dans les papiers spéciaux de haute qualité et les isolants naturels.',
    ],
    zh: [
      '棉化亚麻纤维是经过切割和加工的亚麻纤维，使其能够像棉花一样在标准短纤维纺纱设备上使用。我们根据客户要求将纤维切割成 38 至 51 毫米的长度，使其能够直接应用于现有生产流程。',
      '我们使用各种原料生产棉化亚麻纤维，包括长亚麻纤维、短亚麻纤维、机械打麻短纤维（Machine Tow）以及漂白亚麻纤维，从而根据目标质量和价格选择合适的原料。',
      '纺纱厂通常将亚麻纤维以 10% 至超过 50% 的比例与棉花、涤纶或粘胶纤维混纺。合适的混纺比例取决于纤维细度和目标纱线粗细，最终纱线支数范围为 Ne 8 至 Ne 55。',
      '这种纤维也可用于纺织以外的领域，例如高品质特种纸和天然保温隔热材料。',
    ],
  },

  specTable: [
    {
      label: {
        en: 'Raw Material',
        ar: 'المادة الخام',
        fr: 'Matière première',
        zh: '原材料',
      },
      value: {
        en: 'Long fiber · Short fiber · Machine tow · Bleached flax',
        ar: 'ألياف طويلة · ألياف قصيرة · شعيرات ناتجة عن الماكينات · كتان مبيض',
        fr: 'Fibres longues · Fibres courtes · Étoupe mécanique · Lin blanchi',
        zh: '长纤维 · 短纤维 · 机械打麻短纤维 · 漂白亚麻',
      },
    },
    {
      label: {
        en: 'Cut Length',
        ar: 'طول التقطيع',
        fr: 'Longueur de coupe',
        zh: '切割长度',
      },
      value: {
        en: '38 – 51 mm, to customer requirement',
        ar: '38 – 51 مم، وفقًا لمتطلبات العملاء',
        fr: '38 – 51 mm, selon les exigences du client',
        zh: '38 – 51 毫米，根据客户要求',
      },
    },
    {
      label: {
        en: 'Blend Ratio',
        ar: 'نسبة الخلط',
        fr: 'Taux de mélange',
        zh: '混纺比例',
      },
      value: {
        en: '10% – 50%+ with other fibers',
        ar: '10% – أكثر من 50% مع ألياف أخرى',
        fr: '10% – plus de 50% avec d’autres fibres',
        zh: '10% – 超过 50%，与其他纤维混纺',
      },
    },
    {
      label: {
        en: 'Compatible Fibers',
        ar: 'الألياف المتوافقة',
        fr: 'Fibres compatibles',
        zh: '适用混纺纤维',
      },
      value: {
        en: 'Cotton · Polyester · Viscose',
        ar: 'القطن · البوليستر · الفيسكوز',
        fr: 'Coton · Polyester · Viscose',
        zh: '棉花 · 涤纶 · 粘胶纤维',
      },
    },
    {
      label: {
        en: 'Yarn Range',
        ar: 'نطاق نمرة الخيوط',
        fr: 'Gamme de titres de fils',
        zh: '纱线支数范围',
      },
      value: {
        en: 'Ne 8 – Ne 55',
        ar: 'Ne 8 – Ne 55',
        fr: 'Ne 8 – Ne 55',
        zh: 'Ne 8 – Ne 55',
      },
    },
    {
      label: {
        en: 'Packing',
        ar: 'التعبئة',
        fr: 'Conditionnement',
        zh: '包装',
      },
      value: {
        en: 'Pressed bales, 200 kg',
        ar: 'بالات مكبوسة، 200 كجم',
        fr: 'Balles pressées, 200 kg',
        zh: '压制包，200 公斤',
      },
    },
  ],

  typicalUses: {
    en: [
      'Cotton-system spinning',
      'Blended yarns',
      'Specialty paper',
      'Natural insulation',
    ],
    ar: [
      'الغزل باستخدام أنظمة غزل القطن',
      'إنتاج الخيوط المخلوطة',
      'صناعة الأوراق المتخصصة',
      'مواد العزل الطبيعية',
    ],
    fr: [
      'Filature sur systèmes coton',
      'Fils mélangés',
      'Papiers spéciaux',
      'Isolation naturelle',
    ],
    zh: [
      '棉纺系统纺纱',
      '混纺纱线生产',
      '特种纸制造',
      '天然保温隔热材料',
    ],
  },
},

  },
  {
    id: 'hackled-flax-dolls',
    pageNumber: '09',
    category: 'specialty-seeds',
    name: 'Hackled Flax Dolls',
    translatedName: {
      en: 'Hackled Flax Dolls',
      ar: 'حزم الكتان المسرّح',
      fr: 'Poupées de Lin Peigné',
      zh: '精梳亚麻发束',
    },
    photo: '/products/hackled_flax_dolls_new.jpg',
    description: {
      en: 'Flax fibers bundled into hand-usable \'dolls\' (Uokia, 2-head, or 4-head) for convenient manual applications.',
      ar: 'حزم الكتان المسرّح: ألياف كتان مجمعة ومجدولة يدوياً في هيئة ضفائر (أوقية، رأسين، أو 4 رؤوس) للاستخدامات اليدوية السريعة.',
      fr: 'Fibres de lin nouées en poupées maniables (Uokia, 2 têtes ou 4 têtes) pour une utilisation manuelle aisée.',
      zh: '亚麻纤维整理捆扎为便携手工束发造型（Uokia、2头或4头规格），适用于便捷手工操作。',
    },
    specifications: {
      en: ['Easy to handle', 'Customizable in shape and size'],
      ar: ['سهل الاستخدام والتحكم', 'قابلة للتخصيص في الشكل والوزن'],
      fr: ['Prise en main facile et pratique', 'Forme et taille personnalisables'],
      zh: ['取用方便不缠结', '捆装规格与重量支持客制'],
    },
    applications: {
      en: ['Plumbing', 'Decoration', 'Handcrafts', 'Spinning'],
      ar: ['عزل السباكة وتوصيلات الأنابيب', 'أعمال الديكور', 'الحرف والأشغال اليدوية', 'الغزل'],
      fr: ['Plomberie et étanchéité', 'Décoration', 'Artisanat d\'art', 'Filature traditionnelle'],
      zh: ['管道螺纹密封（水暖工专用）', '艺术装饰陈列', '传统手工编织', '手工业纺织'],
    },
   
    detailSheet: {
      paragraphs: {
        en: [
          'Hackled flax twisted into "dolls" is the classic sealing fiber for threaded plumbing joints. Shape and weight vary depending on the type.',
          'Each bale contains two 25 kg units, giving a total weight of 50 kg, wrapped in jute.',
          'We produce three put-up types to match different market requirements: Jokia, 2-head dolls, and 4-head dolls.',
        ],
    ar: [
      'ألياف الكتان الممشطة والمفتولة على شكل وحدات تُعد من أقدم وأشهر المواد المستخدمة لإحكام غلق وصلات السباكة الملولبة. ويختلف شكل الوحدة ووزنها حسب النوع.',
      'تحتوي كل بالة على وحدتين، وزن كل منهما 25 كجم، بإجمالي وزن 50 كجم، وتكون مغلفة بالخيش.',
      'ننتج ثلاثة أشكال لتناسب متطلبات الأسواق المختلفة: جوكيا (Jokia)، ووحدات ذات رأسين (2-head dolls)، ووحدات ذات أربعة رؤوس (4-head dolls).'
    ],
    fr: [
      'Le lin teillé et peigné, torsadé en « poupées », est une fibre d’étanchéité traditionnelle utilisée pour les raccords de plomberie filetés. La forme et le poids varient selon le type.',
      'Chaque balle contient deux unités de 25 kg, soit un poids total de 50 kg, emballées dans une toile de jute.',
      'Nous proposons trois conditionnements adaptés aux besoins des différents marchés : Jokia, poupées à 2 têtes et poupées à 4 têtes.'
    ],
    zh: [
      '经过梳理的亚麻纤维被加捻制成“纤维团”，是传统上用于螺纹管道接头密封的材料。其形状和重量因类型而异。',
      '每个大包包含两个25公斤的包装单元，总重量为50公斤，外层采用黄麻布包装。',
      '我们提供三种包装形式，以满足不同市场的需求：Jokia、双头纤维团和四头纤维团。'
    ]
  },

  specTable: [
    {
      label: {
        en: 'Types',
        ar: 'الأنواع',
        fr: 'Types',
        zh: '类型'
      },
      value: {
        en: 'Jokia · 2-head · 4-head',
        ar: 'جوكيا (Jokia) · رأسين · أربعة رؤوس',
        fr: 'Jokia · 2 têtes · 4 têtes',
        zh: 'Jokia · 双头 · 四头'
      }
    },
    {
      label: {
        en: 'Jokia Weights',
        ar: 'أوزان الجوكيا',
        fr: 'Poids Jokia',
        zh: 'Jokia 重量'
      },
      value: {
        en: '50 · 100 · 200 · 250 · 500 · 1000 g',
        ar: '50 · 100 · 200 · 250 · 500 · 1000 جرام',
        fr: '50 · 100 · 200 · 250 · 500 · 1000 g',
        zh: '50 · 100 · 200 · 250 · 500 · 1000 克'
      }
    },
    {
      label: {
        en: '2-head / 4-head Weights',
        ar: 'أوزان وحدات الرأسين والأربعة رؤوس',
        fr: 'Poids des modèles à 2 / 4 têtes',
        zh: '双头 / 四头纤维团重量'
      },
      value: {
        en: '200 – 250 g',
        ar: '200 – 250 جرام',
        fr: '200 – 250 g',
        zh: '200 – 250 克'
      }
    },
    {
      label: {
        en: 'Bale',
        ar: 'البالة',
        fr: 'Balle',
        zh: '大包包装'
      },
      value: {
        en: '2 × 25 kg = 50 kg · Jute-wrapped',
        ar: '2 × 25 كجم = 50 كجم · مغلفة بالخيش',
        fr: '2 × 25 kg = 50 kg · Emballage en jute',
        zh: '2 × 25 公斤 = 50 公斤 · 黄麻布包装'
      }
    },
   
  ],

  typicalUses: {
    en: [
      'Plumbing joint sealing',
      'Hardware retail packs',
    ],
    ar: [
      'إحكام غلق وصلات السباكة الملولبة',
      'عبوات البيع بالتجزئة في متاجر الأدوات الصحية والعدد',
    ],
    fr: [
      'Étanchéité des raccords de plomberie filetés',
      'Conditionnements pour la vente au détail en quincaillerie',
    ],
    zh: [
      '螺纹管道接头密封',
      '五金店零售包装',
    ],
  },
},

  },
 





{
  id: 'Flax Spools on Bobbin',
  pageNumber: '10',
  category: 'Flax Yarn',
  name: 'Flax Spools on Bobbin',
  translatedName: {
    en: 'Flax Spools on Bobbin',
    ar: 'خيوط الكتان على البكرات',
    fr: 'Fil de lin sur bobines',
    zh: '亚麻纱线卷装',
  },
  photo: '/products/10_Flax_Spools_on_Bobbin.jpg?v=2',
  description: {
    en: 'Flax yarn wound neatly onto bobbins for easy unwinding and continuous use in industrial and manual applications.',
    ar: 'خيوط كتان ملفوفة بعناية على بكرات لتسهيل فكها واستخدامها بشكل مستمر في التطبيقات الصناعية واليدوية.',
    fr: 'Fil de lin soigneusement enroulé sur des bobines pour faciliter le déroulement et permettre une utilisation continue dans les applications industrielles et artisanales.',
    zh: '亚麻纱线整齐地缠绕在纱线筒上，便于退绕，可持续用于工业生产及手工制作。',
  },
  specifications: {
    en: [
      'Available in different yarn counts and bobbin sizes',
      'Clean and uniform winding',
      'Packed in cartons',
    ],
    ar: [
      'متوفر بمقاسات مختلفة لسُمك الخيوط وأحجام البكرات.',
      'لف منتظم ومتناسق ونظيف للخيوط.',
      'معبأ في كراتين.',
    ],
    fr: [
      'Disponible en différents titrages de fils et tailles de bobines.',
      'Enroulement propre, régulier et uniforme.',
      'Conditionné en cartons.',
    ],
    zh: [
      '提供不同纱线支数和纱筒尺寸。',
      '绕线整齐、均匀、洁净。',
      '采用纸箱包装。',
    ],
  },
  applications: {
    en: ['Weaving', 'Knitting', 'Sewing', 'Handicrafts', 'Industrial use'],
    ar: [
      'النسيج',
      'الحياكة والتريكو',
      'الخياطة',
      'الحرف اليدوية',
      'الاستخدامات الصناعية',
    ],
    fr: [
      'Tissage',
      'Tricotage',
      'Couture',
      'Artisanat',
      'Applications industrielles',
    ],
    zh: [
      '织造',
      '针织',
      '缝纫',
      '手工艺制作',
      '工业用途',
    ],
  },
 
  detailSheet: {
    paragraphs: {
      en: [
        'Flax yarn is delivered ready for use, wound on bobbins, with different finishing options to meet your product requirements.',
        'Available options include natural color or dyed shades, polished or unpolished surfaces, and bleached yarn for lighter applications.',
      ],
    ar: [
      'يتم توريد خيوط الكتان جاهزة للاستخدام، ملفوفة على بكرات، مع توفير خيارات مختلفة من التشطيب لتناسب متطلبات المنتج النهائي.',
      'تشمل الخيارات الألوان الطبيعية أو المصبوغة، والأسطح المصقولة أو غير المصقولة، بالإضافة إلى الخيوط المبيّضة للتطبيقات التي تتطلب ألوانًا فاتحة.'
    ],
    fr: [
      'Le fil de lin est livré prêt à l’emploi, enroulé sur des bobines, avec différentes options de finition adaptées aux exigences de votre produit.',
      'Les options disponibles comprennent la couleur naturelle ou des teintes teintes, une surface polie ou non polie, ainsi que des fils blanchis pour les applications nécessitant des tons plus clairs.'
    ],
    zh: [
      '亚麻纱线以绕在线轴上的形式交付，可直接使用，并提供多种表面处理选项，以满足不同产品的需求。',
      '可选颜色包括天然色或染色；表面可选择抛光或未抛光，也可提供漂白纱线，适用于需要浅色效果的应用。'
    ]
  },

  specTable: [
    {
      label: {
        en: 'Color',
        ar: 'اللون',
        fr: 'Couleur',
        zh: '颜色'
      },
      value: {
        en: 'Natural · Dyed',
        ar: 'طبيعي · مصبوغ',
        fr: 'Naturel · Teint',
        zh: '天然色 · 染色'
      }
    },
    {
      label: {
        en: 'Finish',
        ar: 'التشطيب',
        fr: 'Finition',
        zh: '表面处理'
      },
      value: {
        en: 'Polished · Unpolished',
        ar: 'مصقول · غير مصقول',
        fr: 'Poli · Non poli',
        zh: '抛光 · 未抛光'
      }
    },
    {
      label: {
        en: 'Bleached',
        ar: 'التبييض',
        fr: 'Blanchiment',
        zh: '漂白'
      },
      value: {
        en: 'Available',
        ar: 'متاح',
        fr: 'Disponible',
        zh: '可提供'
      }
    },
    {
      label: {
        en: 'Put-up',
        ar: 'طريقة التعبئة',
        fr: 'Présentation',
        zh: '包装形式'
      },
      value: {
        en: 'Wound on bobbins',
        ar: 'ملفوف على بكرات',
        fr: 'Enroulé sur bobines',
        zh: '绕在线轴上'
      }
    }
  ],

  typicalUses: {
    en: [
      'Crafts & décor',
      'Binding',
      'Light cordage'
    ],
    ar: [
      'الأعمال اليدوية والديكور',
      'الربط والتجميع',
      'صناعة الحبال الخفيفة'
    ],
    fr: [
      'Artisanat et décoration',
      'Ligature et assemblage',
      'Corderie légère'
    ],
    zh: [
      '手工艺品与装饰',
      '捆绑与装订',
      '轻型绳索制造'
    ]
  }
},

},

{
  id: 'Flax Twines',
  pageNumber: '11',
  category: 'Flax Yarn',
  name: 'Flax Twines',
  translatedName: {
    en: 'Flax Twines',
    ar: 'حبال الكتان',
    fr: 'Ficelles de lin',
    zh: '亚麻捻绳',
  },
  photo: '/products/11_Flax_Twine.jpg?v=2',
  description: {
    en: 'Natural twines made from long flax fibers, twisted for strength and durability, with a smooth and consistent finish.',
    ar: 'حبال طبيعية مصنوعة من ألياف الكتان الطويلة، ومفتولة لتوفير القوة والمتانة، مع سطح ناعم ومتناسق.',
    fr: 'Ficelles naturelles fabriquées à partir de longues fibres de lin, torsadées pour offrir résistance et durabilité, avec une finition lisse et uniforme.',
    zh: '采用优质长亚麻纤维制成的天然捻绳，经过加捻处理，具有良好的强度和耐用性，表面光滑且均匀。',
  },
  specifications: {
    en: [
      'Available in different thicknesses and lengths',
      'Natural color',
      'Packed in coils or spools upon request',
    ],
    ar: [
      'متوفرة بسُمك وأطوال مختلفة.',
      'تتميز بلونها الطبيعي.',
      'تُعبأ في لفائف أو بكرات حسب الطلب.',
    ],
    fr: [
      'Disponibles en différentes épaisseurs et longueurs.',
      'Couleur naturelle.',
      'Conditionnées en rouleaux ou sur bobines sur demande.',
    ],
    zh: [
      '提供不同粗细和长度规格。',
      '保留天然原色。',
      '可根据客户要求采用卷装或筒装包装。',
    ],
  },
  applications: {
    en: [
      'Packaging',
      'Gardening',
      'Agriculture',
      'Handicrafts',
      'Plumbing',
      'Decoration',
    ],
    ar: [
      'التعبئة والتغليف',
      'أعمال البستنة',
      'الاستخدامات الزراعية',
      'الحرف اليدوية',
      'أعمال السباكة',
      'أعمال الديكور والزينة',
    ],
    fr: [
      'Emballage et conditionnement',
      'Jardinage',
      'Agriculture',
      'Artisanat',
      'Plomberie',
      'Décoration',
    ],
    zh: [
      '包装',
      '园艺',
      '农业用途',
      '手工艺制作',
      '管道工程',
      '装饰用途',
    ],
  },
 
  detailSheet: {
    paragraphs: {
      en: [
        'Our flax twine program covers a complete range of options to meet distributor requirements. Ball weights start at 85 g and go up to 500 g.',
        'We produce twines from long fiber (LF) or short-fiber qualities (MT & RT), with polished or unpolished finishes, bleached, colored, or natural options, and single or twisted construction.',
        'Packing is arranged according to customer order.',
      ],
    ar: [
      'توفر مجموعتنا من خيوط الكتان تشكيلة متكاملة لتلبية احتياجات الموزعين. وتتراوح أوزان الكرات من 85 جرامًا كحد أدنى وحتى 500 جرام.',
      'ننتج الخيوط باستخدام ألياف الكتان الطويلة (LF) أو درجات الألياف القصيرة (MT وRT)، مع خيارات تشطيب مصقول أو غير مصقول، وألوان مبيّضة أو مصبوغة أو طبيعية، بالإضافة إلى خيوط مفردة أو مفتولة.',
      'يتم تحديد طريقة التعبئة وفقًا لطلب العميل.'
    ],
    fr: [
      'Notre gamme de ficelles en lin couvre un large éventail d’options pour répondre aux besoins des distributeurs. Le poids des pelotes varie de 85 g à 500 g.',
      'Nous fabriquons des ficelles à partir de fibres longues (LF) ou de qualités de fibres courtes (MT et RT), avec des finitions polies ou non polies, des options blanchies, colorées ou naturelles, ainsi qu’une construction simple ou retordue.',
      'Le conditionnement est réalisé selon la commande du client.'
    ],
    zh: [
      '我们的亚麻捻绳产品系列涵盖经销商所需的多种规格。每个线球的重量从最低85克到500克不等。',
      '产品采用长纤维（LF）或短纤维等级（MT和RT）制成，可选择抛光或未抛光、漂白色、染色或天然色，并提供单股或加捻结构。',
      '包装方式根据客户订单要求安排。'
    ]
  },

  specTable: [
    {
      label: {
        en: 'Ball Weight',
        ar: 'وزن الكرة',
        fr: 'Poids de la pelote',
        zh: '线球重量'
      },
      value: {
        en: '85 – 500 g',
        ar: '85 – 500 جرام',
        fr: '85 – 500 g',
        zh: '85 – 500 克'
      }
    },
    {
      label: {
        en: 'Raw Material',
        ar: 'الخامة',
        fr: 'Matière première',
        zh: '原材料'
      },
      value: {
        en: 'LF · MT · RT',
        ar: 'ألياف طويلة (LF) · ألياف قصيرة (MT · RT)',
        fr: 'Fibres longues (LF) · Fibres courtes (MT · RT)',
        zh: '长纤维（LF）· 短纤维（MT · RT）'
      }
    },
    {
      label: {
        en: 'Finish',
        ar: 'التشطيب',
        fr: 'Finition',
        zh: '表面处理'
      },
      value: {
        en: 'Polished · Unpolished',
        ar: 'مصقول · غير مصقول',
        fr: 'Poli · Non poli',
        zh: '抛光 · 未抛光'
      }
    },
    {
      label: {
        en: 'Color',
        ar: 'اللون',
        fr: 'Couleur',
        zh: '颜色'
      },
      value: {
        en: 'Bleached · Colored · Natural',
        ar: 'مبيّض · مصبوغ · طبيعي',
        fr: 'Blanchi · Coloré · Naturel',
        zh: '漂白色 · 染色 · 天然色'
      }
    },
    {
      label: {
        en: 'Construction',
        ar: 'تركيب الخيط',
        fr: 'Structure du fil',
        zh: '纱线结构'
      },
      value: {
        en: 'Single · Twisted',
        ar: 'مفرد · مفتول',
        fr: 'Simple · Retordu',
        zh: '单股 · 加捻'
      }
    },
    {
      label: {
        en: 'Packing',
        ar: 'التعبئة',
        fr: 'Conditionnement',
        zh: '包装'
      },
      value: {
        en: 'According to customer order',
        ar: 'وفقًا لطلب العميل',
        fr: 'Selon la commande du client',
        zh: '根据客户订单要求'
      }
    }
  ],

  typicalUses: {
    en: [
      'Packaging & tying',
      'Gardening',
      'Food & butchery'
    ],
    ar: [
      'التعبئة والتغليف والربط',
      'أعمال البستنة والزراعة',
      'استخدامات الأغذية والجزارة'
    ],
    fr: [
      'Emballage et ficelage',
      'Jardinage',
      'Alimentation et boucherie'
    ],
    zh: [
      '包装与捆扎',
      '园艺',
      '食品与肉类加工'
    ]
  }
},

},




























]

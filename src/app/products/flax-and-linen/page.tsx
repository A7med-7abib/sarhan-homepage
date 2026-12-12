"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Package,
  Layers,
  Sparkles,
  Mail,
  User,
  Phone,
  MapPin,
  FileText,
  X,
  CheckCircle2,
  ShieldCheck,
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSelector } from "@/components/language-selector";
import { ConnectUs } from "@/components/connect-us";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { useI18n } from "@/lib/i18n-context";
import { cn } from "@/lib/utils";
import {
  CATALOG_PRODUCTS,
  CATALOG_UI,
  FLAX_DETAILS,
  FLAX_EXPORT,
  FLAX_HERO,
  FLAX_PROCESS,
  type CatalogProduct,
  type ProductCategory,
} from "./product-data";

const EMAIL_BASE = "imex@sarhanco.com";
const WHATSAPP_NUMBER = "201133289251";
const COMPANY_LOCATION = "https://maps.app.goo.gl/v8xWBsuFXnrVjVfj9";

type CategoryFilter = "all" | ProductCategory;

function ScrollReveal({
  children,
  className,
  delayMs = 0,
  scale = false,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  scale?: boolean;
  immediate?: boolean;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (immediate) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      style={
        delayMs > 0
          ? ({ "--fw-delay": `${delayMs}ms` } as React.CSSProperties)
          : undefined
      }
      className={cn(
        "fw-reveal min-w-0 max-w-full",
        scale && "fw-reveal-scale",
        visible && "is-visible",
        className,
      )}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle: string;
}) {
  return (
    <ScrollReveal className="flex flex-col items-center text-center mb-6 sm:mb-8">
      <div className="mb-2.5 inline-flex items-center gap-2 rounded-full fw-linen-pill px-3.5 py-1 shadow-xs">
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-(--fw-flax-gold)">
          {badge}
        </span>
      </div>
      <h2 className="fw-headline font-serif text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
        {title}
      </h2>
      <p className="mt-2 text-xs sm:text-sm md:text-base font-medium text-[var(--fw-text-muted)] max-w-xl">
        {subtitle}
      </p>
    </ScrollReveal>
  );
}

export default function ProductFlaxAndLinenPage() {
  const { t, locale, dir } = useI18n();
  const [activeCategory, setActiveCategory] =
    React.useState<CategoryFilter>("all");
  const [activeSlideIndex, setActiveSlideIndex] = React.useState(0);
  const [shipModalOpen, setShipModalOpen] = React.useState(false);
  const [selectedShipProductId, setSelectedShipProductId] =
    React.useState<string>("");
  const [selectedProductForPreview, setSelectedProductForPreview] =
    React.useState<CatalogProduct | null>(null);
  const touchStartXRef = React.useRef<number | null>(null);
  const filmstripRef = React.useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (!selectedProductForPreview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProductForPreview(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProductForPreview]);

  React.useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      const bar = scrollProgressRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      const ratio =
        maxScroll > 0
          ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
          : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Shipping form state
  const [buyerName, setBuyerName] = React.useState("");
  const [buyerEmail, setBuyerEmail] = React.useState("");
  const [buyerPhone, setBuyerPhone] = React.useState("");
  const [quantity, setQuantity] = React.useState("");
  const [destination, setDestination] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [formError, setFormError] = React.useState("");
  const [submittedSuccess, setSubmittedSuccess] = React.useState(false);
  const [sendVia, setSendVia] = React.useState<"whatsapp" | "email">(
    "whatsapp",
  );

  const selectedProductForShip = React.useMemo(
    () => CATALOG_PRODUCTS.find((p) => p.id === selectedShipProductId) ?? null,
    [selectedShipProductId],
  );

  const ui = React.useMemo(() => {
    return {
      sectionTag: CATALOG_UI.sectionTag[locale] ?? CATALOG_UI.sectionTag.en,
      collectionTitle:
        CATALOG_UI.collectionTitle[locale] ?? CATALOG_UI.collectionTitle.en,
      collectionSubtitle:
        CATALOG_UI.collectionSubtitle[locale] ??
        CATALOG_UI.collectionSubtitle.en,
      backToHome: CATALOG_UI.backToHome[locale] ?? CATALOG_UI.backToHome.en,
      descriptionLabel:
        CATALOG_UI.descriptionLabel[locale] ?? CATALOG_UI.descriptionLabel.en,
      specificationsLabel:
        CATALOG_UI.specificationsLabel[locale] ??
        CATALOG_UI.specificationsLabel.en,
      datasheetSpecHeading:
        CATALOG_UI.datasheetSpecHeading[locale] ??
        CATALOG_UI.datasheetSpecHeading.en,
      specificationColLabel:
        CATALOG_UI.specificationColLabel[locale] ??
        CATALOG_UI.specificationColLabel.en,
      detailsColLabel:
        CATALOG_UI.detailsColLabel[locale] ?? CATALOG_UI.detailsColLabel.en,
      typicalUseSingularLabel:
        CATALOG_UI.typicalUseSingularLabel[locale] ??
        CATALOG_UI.typicalUseSingularLabel.en,
      typicalUsesLabel:
        CATALOG_UI.typicalUsesLabel[locale] ?? CATALOG_UI.typicalUsesLabel.en,
      applicationsLabel:
        CATALOG_UI.applicationsLabel[locale] ?? CATALOG_UI.applicationsLabel.en,
      companyName: CATALOG_UI.companyName[locale] ?? CATALOG_UI.companyName.en,
      companyTagline:
        CATALOG_UI.companyTagline[locale] ?? CATALOG_UI.companyTagline.en,
      egyptOrigin: CATALOG_UI.egyptOrigin[locale] ?? CATALOG_UI.egyptOrigin.en,
      packagingBales:
        CATALOG_UI.packagingBales[locale] ?? CATALOG_UI.packagingBales.en,
      shipProduct: CATALOG_UI.shipProduct[locale] ?? CATALOG_UI.shipProduct.en,
      shipNow: CATALOG_UI.shipNow[locale] ?? CATALOG_UI.shipNow.en,
      shipModalTitle:
        CATALOG_UI.shipModalTitle[locale] ?? CATALOG_UI.shipModalTitle.en,
      shipModalDesc:
        CATALOG_UI.shipModalDesc[locale] ?? CATALOG_UI.shipModalDesc.en,
      productLabel:
        CATALOG_UI.productLabel[locale] ?? CATALOG_UI.productLabel.en,
      buyerNameLabel:
        CATALOG_UI.buyerNameLabel[locale] ?? CATALOG_UI.buyerNameLabel.en,
      buyerNamePlaceholder:
        CATALOG_UI.buyerNamePlaceholder[locale] ??
        CATALOG_UI.buyerNamePlaceholder.en,
      buyerEmailLabel:
        CATALOG_UI.buyerEmailLabel[locale] ?? CATALOG_UI.buyerEmailLabel.en,
      buyerEmailPlaceholder:
        CATALOG_UI.buyerEmailPlaceholder[locale] ??
        CATALOG_UI.buyerEmailPlaceholder.en,
      buyerPhoneLabel:
        CATALOG_UI.buyerPhoneLabel[locale] ?? CATALOG_UI.buyerPhoneLabel.en,
      buyerPhonePlaceholder:
        CATALOG_UI.buyerPhonePlaceholder[locale] ??
        CATALOG_UI.buyerPhonePlaceholder.en,
      quantityLabel:
        CATALOG_UI.quantityLabel[locale] ?? CATALOG_UI.quantityLabel.en,
      quantityPlaceholder:
        CATALOG_UI.quantityPlaceholder[locale] ??
        CATALOG_UI.quantityPlaceholder.en,
      destinationLabel:
        CATALOG_UI.destinationLabel[locale] ?? CATALOG_UI.destinationLabel.en,
      destinationPlaceholder:
        CATALOG_UI.destinationPlaceholder[locale] ??
        CATALOG_UI.destinationPlaceholder.en,
      notesLabel: CATALOG_UI.notesLabel[locale] ?? CATALOG_UI.notesLabel.en,
      notesPlaceholder:
        CATALOG_UI.notesPlaceholder[locale] ?? CATALOG_UI.notesPlaceholder.en,
      submitBtn: CATALOG_UI.submitBtn[locale] ?? CATALOG_UI.submitBtn.en,
      validationError:
        CATALOG_UI.validationError[locale] ?? CATALOG_UI.validationError.en,
      atelierPill: CATALOG_UI.atelierPill[locale] ?? CATALOG_UI.atelierPill.en,
      isoCompliance:
        CATALOG_UI.isoCompliance[locale] ?? CATALOG_UI.isoCompliance.en,
      categoryFlaxAndLinen:
        CATALOG_UI.categoryFlaxAndLinen[locale] ??
        CATALOG_UI.categoryFlaxAndLinen.en,
      stepPrefix: CATALOG_UI.stepPrefix[locale] ?? CATALOG_UI.stepPrefix.en,
      stagePrefix: CATALOG_UI.stagePrefix[locale] ?? CATALOG_UI.stagePrefix.en,
      requestSuccess:
        CATALOG_UI.requestSuccess[locale] ?? CATALOG_UI.requestSuccess.en,
      topBtn: CATALOG_UI.topBtn[locale] ?? CATALOG_UI.topBtn.en,
      rightsReserved:
        CATALOG_UI.rightsReserved[locale] ?? CATALOG_UI.rightsReserved.en,
      subFooterText:
        CATALOG_UI.subFooterText[locale] ?? CATALOG_UI.subFooterText.en,
      viewInCatalog:
        CATALOG_UI.viewInCatalog[locale] ?? CATALOG_UI.viewInCatalog.en,
      sendViaLabel:
        CATALOG_UI.sendViaLabel[locale] ?? CATALOG_UI.sendViaLabel.en,
      sendWhatsApp:
        CATALOG_UI.sendWhatsApp[locale] ?? CATALOG_UI.sendWhatsApp.en,
      sendEmail: CATALOG_UI.sendEmail[locale] ?? CATALOG_UI.sendEmail.en,
      filterAll: CATALOG_UI.filterAll[locale] ?? CATALOG_UI.filterAll.en,
      filterLongFiber:
        CATALOG_UI.filterLongFiber[locale] ?? CATALOG_UI.filterLongFiber.en,
      filterTowCottonised:
        CATALOG_UI.filterTowCottonised[locale] ??
        CATALOG_UI.filterTowCottonised.en,
      filterSpecialtySeeds:
        CATALOG_UI.filterSpecialtySeeds[locale] ??
        CATALOG_UI.filterSpecialtySeeds.en,
      generalFlaxInquiry:
        CATALOG_UI.generalFlaxInquiry[locale] ??
        CATALOG_UI.generalFlaxInquiry.en,
      ctaBannerHeading:
        CATALOG_UI.ctaBannerHeading[locale] ?? CATALOG_UI.ctaBannerHeading.en,
      ctaBannerDesc:
        CATALOG_UI.ctaBannerDesc[locale] ?? CATALOG_UI.ctaBannerDesc.en,
      previewBtn:
        locale === "ar"
          ? "المواصفات"
          : locale === "fr"
            ? "Spécifications"
            : locale === "zh"
              ? "规格参数"
              : "Specification",
      previewHeading:
        locale === "ar"
          ? "مواصفات المنتج"
          : locale === "fr"
            ? "Spécifications du Produit"
            : locale === "zh"
              ? "产品规格详情"
              : "Product Specification",
      closeBtn:
        locale === "ar"
          ? "إغلاق"
          : locale === "fr"
            ? "Fermer"
            : locale === "zh"
              ? "关闭"
              : "Close",
    };
  }, [locale]);

  const heroData = React.useMemo(() => {
    return {
      eyebrow: FLAX_HERO.eyebrow[locale] ?? FLAX_HERO.eyebrow.en,
      titleMain: FLAX_HERO.titleMain[locale] ?? FLAX_HERO.titleMain.en,
      titleAccent: FLAX_HERO.titleAccent[locale] ?? FLAX_HERO.titleAccent.en,
      subtitleBold: FLAX_HERO.subtitleBold[locale] ?? FLAX_HERO.subtitleBold.en,
      description: FLAX_HERO.description[locale] ?? FLAX_HERO.description.en,
      primaryCta: FLAX_HERO.primaryCta[locale] ?? FLAX_HERO.primaryCta.en,
      secondaryCta: FLAX_HERO.secondaryCta[locale] ?? FLAX_HERO.secondaryCta.en,
      photoBadge: FLAX_HERO.photoBadge[locale] ?? FLAX_HERO.photoBadge.en,
    };
  }, [locale]);

  const detailsData = React.useMemo(() => {
    return {
      sectionBadge:
        FLAX_DETAILS.sectionBadge[locale] ?? FLAX_DETAILS.sectionBadge.en,
      sectionTitle:
        FLAX_DETAILS.sectionTitle[locale] ?? FLAX_DETAILS.sectionTitle.en,
      sectionSubtitle:
        FLAX_DETAILS.sectionSubtitle[locale] ?? FLAX_DETAILS.sectionSubtitle.en,
      eyebrow: FLAX_DETAILS.eyebrow[locale] ?? FLAX_DETAILS.eyebrow.en,
      titleMain: FLAX_DETAILS.titleMain[locale] ?? FLAX_DETAILS.titleMain.en,
      titleAccent:
        FLAX_DETAILS.titleAccent[locale] ?? FLAX_DETAILS.titleAccent.en,
      description:
        FLAX_DETAILS.description[locale] ?? FLAX_DETAILS.description.en,
      originHeading:
        FLAX_DETAILS.originHeading[locale] ?? FLAX_DETAILS.originHeading.en,
      originDescription:
        FLAX_DETAILS.originDescription[locale] ??
        FLAX_DETAILS.originDescription.en,
      photoBadge: FLAX_DETAILS.photoBadge[locale] ?? FLAX_DETAILS.photoBadge.en,
    };
  }, [locale]);

  const exportData = React.useMemo(() => {
    return {
      sectionBadge:
        FLAX_EXPORT.sectionBadge[locale] ?? FLAX_EXPORT.sectionBadge.en,
      sectionTitle:
        FLAX_EXPORT.sectionTitle[locale] ?? FLAX_EXPORT.sectionTitle.en,
      sectionSubtitle:
        FLAX_EXPORT.sectionSubtitle[locale] ?? FLAX_EXPORT.sectionSubtitle.en,
      eyebrow: FLAX_EXPORT.eyebrow[locale] ?? FLAX_EXPORT.eyebrow.en,
      titleMain: FLAX_EXPORT.titleMain[locale] ?? FLAX_EXPORT.titleMain.en,
      titleAccent:
        FLAX_EXPORT.titleAccent[locale] ?? FLAX_EXPORT.titleAccent.en,
      description:
        FLAX_EXPORT.description[locale] ?? FLAX_EXPORT.description.en,
      standardsHeading:
        FLAX_EXPORT.standardsHeading[locale] ?? FLAX_EXPORT.standardsHeading.en,
      standardsDescription:
        FLAX_EXPORT.standardsDescription[locale] ??
        FLAX_EXPORT.standardsDescription.en,
      packingRows: FLAX_EXPORT.packingRows.map((row) => ({
        product: row.product[locale] ?? row.product.en,
        spec: row.spec[locale] ?? row.spec.en,
      })),
      photoBadge: FLAX_EXPORT.photoBadge[locale] ?? FLAX_EXPORT.photoBadge.en,
    };
  }, [locale]);

  const processData = React.useMemo(() => {
    return {
      badge: FLAX_PROCESS.badge[locale] ?? FLAX_PROCESS.badge.en,
      title: FLAX_PROCESS.title[locale] ?? FLAX_PROCESS.title.en,
      subtitle: FLAX_PROCESS.subtitle[locale] ?? FLAX_PROCESS.subtitle.en,
      steps: FLAX_PROCESS.steps.map((st) => ({
        number: st.number,
        photo: st.photo,
        title: st.title[locale] ?? st.title.en,
        desc: st.desc[locale] ?? st.desc.en,
      })),
    };
  }, [locale]);

  const categoryFilters = React.useMemo(
    () => [
      {
        id: "all" as CategoryFilter,
        label: ui.filterAll,
        count: CATALOG_PRODUCTS.length,
      },
      {
        id: "long-fiber" as CategoryFilter,
        label: ui.filterLongFiber,
        count: CATALOG_PRODUCTS.filter((p) => p.category === "long-fiber")
          .length,
      },
      {
        id: "tow-cottonised" as CategoryFilter,
        label: ui.filterTowCottonised,
        count: CATALOG_PRODUCTS.filter((p) => p.category === "tow-cottonised")
          .length,
      },
      {
        id: "specialty-seeds" as CategoryFilter,
        label: ui.filterSpecialtySeeds,
        count: CATALOG_PRODUCTS.filter((p) => p.category === "specialty-seeds")
          .length,
      },
      {
        id: "Flax Yarn" as CategoryFilter,
        label:
          locale === "ar"
            ? "خيوط وحبال الكتان"
            : locale === "fr"
              ? "Fils & filles de lin"
              : locale === "zh"
                ? "亚麻纱线与捻绳"
                : "Flax Yarn & Twines",
        count: CATALOG_PRODUCTS.filter((p) => p.category === "Flax Yarn")
          .length,
      },
    ],
    [ui, locale],
  );

  const filteredProducts = React.useMemo(() => {
    if (activeCategory === "all") return CATALOG_PRODUCTS;
    return CATALOG_PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const safeSlideIndex =
    filteredProducts.length > 0
      ? activeSlideIndex % filteredProducts.length
      : 0;

  const handleCategoryChange = (category: CategoryFilter) => {
    setActiveCategory(category);
    setActiveSlideIndex(0);
  };

  const goToPrevSlide = React.useCallback(() => {
    setActiveSlideIndex((prev) =>
      filteredProducts.length > 0
        ? (prev - 1 + filteredProducts.length) % filteredProducts.length
        : 0,
    );
  }, [filteredProducts.length]);

  const goToNextSlide = React.useCallback(() => {
    setActiveSlideIndex((prev) =>
      filteredProducts.length > 0 ? (prev + 1) % filteredProducts.length : 0,
    );
  }, [filteredProducts.length]);

  // Sync URL hash (#product-id) with carousel slide
  React.useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const idx = CATALOG_PRODUCTS.findIndex((p) => p.id === hash);
      if (idx !== -1) {
        setActiveCategory("all");
        setActiveSlideIndex(idx);
        const el = document.getElementById("catalog-section");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Lock body scroll & close on Escape when either modal is open
  React.useEffect(() => {
    if (shipModalOpen || selectedProductForPreview) {
      document.body.style.overflow = "hidden";
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setShipModalOpen(false);
          setSelectedProductForPreview(null);
        }
      };
      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", onKeyDown);
      };
    } else {
      document.body.style.overflow = "";
      setSubmittedSuccess(false);
      setFormError("");
    }
  }, [shipModalOpen, selectedProductForPreview]);

  const handleOpenShipModal = (product?: CatalogProduct) => {
    setSelectedProductForPreview(null);
    setSelectedShipProductId(product ? product.id : "");
    setFormError("");
    setSubmittedSuccess(false);
    setShipModalOpen(true);
  };

  const handleCloseShipModal = () => {
    setShipModalOpen(false);
  };

  const scrollToCatalog = () => {
    const el = document.getElementById("catalog-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToSection = (id: string) => {
    const targetId =
      id === "about-section"
        ? "details-section"
        : id === "services-section"
          ? "catalog-section"
          : id;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Keep active thumbnail centered horizontally inside the filmstrip (LTR & RTL safe)
  React.useEffect(() => {
    const container = filmstripRef.current;
    if (!container) return;
    const activeThumb = container.querySelector<HTMLElement>(
      '[aria-selected="true"]',
    );
    if (!activeThumb) return;
    const containerRect = container.getBoundingClientRect();
    const thumbRect = activeThumb.getBoundingClientRect();
    const delta =
      thumbRect.left +
      thumbRect.width / 2 -
      (containerRect.left + containerRect.width / 2);
    if (Math.abs(delta) > 1) {
      container.scrollBy({ left: delta, behavior: "smooth" });
    }
  }, [safeSlideIndex, activeCategory]);

  // Translate vertical mouse-wheel scrolling to horizontal scroll cleanly without passive warning
  React.useEffect(() => {
    const el = filmstripRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      if (
        Math.abs(e.deltaY) > Math.abs(e.deltaX) &&
        el.scrollWidth > el.clientWidth
      ) {
        e.preventDefault();
        el.scrollLeft += dir === "rtl" ? -e.deltaY : e.deltaY;
      }
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [dir, filteredProducts.length]);

  const handleSubmitShipQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim()) {
      setFormError(ui.validationError);
      return;
    }

    const prodName = selectedProductForShip
      ? locale === "en"
        ? selectedProductForShip.name
        : (selectedProductForShip.translatedName[locale] ??
          selectedProductForShip.name)
      : ui.generalFlaxInquiry;

    const emailHeaders = {
      en: {
        subject: `Shipping & Quotation Request: ${prodName} — ${buyerName.trim()}`,
        title:
          "SARHAN FOR IMPORT & EXPORT — OFFICIAL COMMODITY SHIPPING REQUEST",
        product: "Product / Cargo",
        client: "Customer / Company",
        email: "Business Email",
        phone: "Phone / WeChat",
        quantity: "Required Quantity",
        dest: "Destination Port / Country",
        specsHeader: "Specifications & Cargo Notes:",
        defaultNotes:
          "Please send standard export specifications, bale packing, and CIF/FOB quote.",
        footer: "Sent via SARHAN Products Portal",
      },
      ar: {
        subject: `طلب عرض أسعار وشحن: ${prodName} — ${buyerName.trim()}`,
        title: "سرحان للاستيراد والتصدير — طلب رسمي لشحن وتوريد بضائع الكتان",
        product: "المنتج / البضاعة",
        client: "اسم العميل / الشركة",
        email: "البريد الإلكتروني للعمل",
        phone: "الهاتف / وسيلة التواصل",
        quantity: "الكمية المطلوبة",
        dest: "ميناء / دولة الوصول",
        specsHeader: "المواصفات وملاحظات الشحنة:",
        defaultNotes:
          "يرجى تزويدنا بالمواصفات التصديرية القياسية، تفاصيل تعبئة البالات، وعرض أسعار CIF / FOB.",
        footer:
          "تم الإرسال عبر بوابة منتجات الكتان الرسمية — سرحان للاستيراد والتصدير",
      },
      fr: {
        subject: `Demande de Devis et Expédition : ${prodName} — ${buyerName.trim()}`,
        title: "SARHAN IMPORT & EXPORT — DEMANDE OFFICIELLE D'EXPÉDITION",
        product: "Produit / Marchandise",
        client: "Client / Société",
        email: "Email professionnel",
        phone: "Téléphone / WhatsApp",
        quantity: "Quantité demandée",
        dest: "Port / Pays de destination",
        specsHeader: "Spécifications et notes de cargaison :",
        defaultNotes:
          "Veuillez nous envoyer les spécifications standard d'exportation, l'emballage en balles et le devis CIF/FOB.",
        footer: "Envoyé via le portail officiel SARHAN",
      },
      zh: {
        subject: `运输及采购报价申请：${prodName} — ${buyerName.trim()}`,
        title: "SARHAN 进出口 — 亚麻大宗商品官方运输报价申请",
        product: "产品 / 货物",
        client: "客户 / 公司名称",
        email: "商务邮箱",
        phone: "电话 / 微信",
        quantity: "所需采购量",
        dest: "目的港 / 目的国家",
        specsHeader: "规格要求与货物备注：",
        defaultNotes: "请提供标准出口规格标准、打包规格及 CIF / FOB 报价。",
        footer: "通过 SARHAN 亚麻产品官方门户发送",
      },
    };

    const tBody = emailHeaders[locale] ?? emailHeaders.en;

    const emailBody = [
      tBody.title,
      "==================================================================",
      `${tBody.product}: ${prodName}`,
      `${tBody.client}: ${buyerName.trim()}`,
      buyerEmail.trim() ? `${tBody.email}: ${buyerEmail.trim()}` : "",
      buyerPhone.trim() ? `${tBody.phone}: ${buyerPhone.trim()}` : "",
      quantity.trim() ? `${tBody.quantity}: ${quantity.trim()}` : "",
      destination.trim() ? `${tBody.dest}: ${destination.trim()}` : "",
      "",
      tBody.specsHeader,
      notes.trim() || tBody.defaultNotes,
      "",
      "==================================================================",
      tBody.footer,
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoUrl = `mailto:${EMAIL_BASE}?subject=${encodeURIComponent(tBody.subject)}&body=${encodeURIComponent(emailBody)}`;

    if (sendVia === "whatsapp") {
      const waMessage = [
        tBody.title,
        "─────────────────────────",
        `${tBody.product}: ${prodName}`,
        `${tBody.client}: ${buyerName.trim()}`,
        buyerEmail.trim() ? `${tBody.email}: ${buyerEmail.trim()}` : null,
        buyerPhone.trim() ? `${tBody.phone}: ${buyerPhone.trim()}` : null,
        quantity.trim() ? `${tBody.quantity}: ${quantity.trim()}` : null,
        destination.trim() ? `${tBody.dest}: ${destination.trim()}` : null,
        selectedProductForShip
          ? `https://www.sarhanco.com/products/flax-and-linen#${selectedProductForShip.id}`
          : "https://www.sarhanco.com/products/flax-and-linen",
        "─────────────────────────",
        tBody.specsHeader,
        notes.trim() || tBody.defaultNotes,
        "─────────────────────────",
        tBody.footer,
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailtoUrl;
    }

    setSubmittedSuccess(true);
    setTimeout(() => {
      handleCloseShipModal();
    }, 1800);
  };

  return (
    <div
      dir={dir}
      className="flax-wood-persona fw-linen-pattern min-h-screen flex flex-col overflow-x-clip bg-[var(--fw-canvas)] text-(--fw-text-main) transition-colors duration-500 antialiased selection:bg-[var(--fw-flax-gold)] selection:text-[#1a120c] relative"
    >
      {/* Soft Ambient Golden Sunbeam Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[min(1000px,100vw)] h-[460px] rounded-full bg-gradient-to-b from-[var(--fw-flax-gold)]/15 via-[var(--fw-wood-teak)]/8 to-transparent blur-3xl z-0"
      />

      {/* ============================================================ */}
      {/* 1. TOP UTILITY NAVIGATION (Bootstrap Container)  navbar           */}
      {/* ============================================================ */}
      <header className="sticky top-0 z-50 w-full border-b border-[var(--fw-wood-border)] bg-[var(--fw-canvas)]/90 backdrop-blur-md transition-colors">
        <nav
          aria-label="Utility"
          className="bs-container grid grid-cols-3 items-center py-3 sm:py-3.5"
        >
          {/* Top Left: Theme toggle + compact Home link on md+ */}
          <div className="flex items-center gap-2 justify-self-start">
            <ThemeToggle />
            <Link
              href="/"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[var(--fw-wood-border)] bg-[var(--fw-card-glass)] px-2.5 py-1 text-[11px] font-semibold text-[var(--fw-text-main)] hover:border-[var(--fw-flax-gold)] hover:text-[var(--fw-flax-gold)] transition-colors"
            >
              <ArrowLeft className="h-3 w-3 rtl:-scale-x-100" />
              <span className="truncate max-w-[130px]">{ui.backToHome}</span>
            </Link>
          </div>

          {/* Center: Perfectly Centered Brand Identity */}
          <Link
            href="/"
            className="flex flex-col items-center justify-self-center group cursor-pointer"
          >
            <span className="fw-nav-brand font-serif text-sm sm:text-base md:text-lg font-bold tracking-[0.2em] sm:tracking-[0.25em] text-[var(--fw-text-main)] group-hover:text-[var(--fw-flax-gold)] transition-colors uppercase leading-none">
              SARHAN
            </span>
            <span className="brand-wordmark text-[8px] sm:text-[9px] uppercase tracking-[0.28em] text-[var(--fw-text-soft)] group-hover:text-[var(--fw-flax-gold)] transition-colors mt-0.5">
              IMPORT & EXPORT
            </span>
          </Link>

          {/* Top Right: Language selector */}
          <div className="flex items-center gap-2 justify-self-end">
            <LanguageSelector />
          </div>
        </nav>

        {/* Smooth 60fps Flax-Gold Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none h-[2px] w-full overflow-hidden bg-transparent"
        >
          <div
            ref={scrollProgressRef}
            style={{ transform: "scaleX(0)" }}
            className="fw-scroll-progress h-full w-full"
          />
        </div>
      </header>

      {/* ============================================================ */}
      {/* BOOTSTRAP CONTAINER WRAPPING ENTIRE PAGE CONTENT             */}
      {/* ============================================================ */}

      <div className="bs-container flex-1 min-w-0 max-w-full overflow-x-clip flex flex-col gap-8 sm:gap-10 lg:gap-12 py-6 sm:py-8 lg:py-10 relative z-10">
        {/* ============================================================ */}
        {/* 2. SPLIT EDITORIAL HERO (Contained CSS Background Visual)    */}

        {/* ============================================================ first card*/}
        <ScrollReveal immediate scale>
          <section
            id="hero-section"
            className="fw-split-card relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[var(--fw-wood-border)] bg-[var(--fw-canvas)] shadow-sm lg:min-h-[450px] xl:min-h-[480px]"
          >
            {/* Desktop Contained Right Background Image + Seamless Canvas Fade */}
            <div
              aria-hidden="true"
              className="fw-split-visual hidden lg:block absolute inset-y-0 end-0 w-[58%] z-0 overflow-hidden"
            >
              <div className="absolute inset-0 hero-image fw-hero-bg fw-bg-zoom" />
              <div className="pointer-events-none absolute inset-0 fw-split-fade" />
            </div>

            <div className="fw-split-body relative z-20 min-w-0 max-w-full px-5 pt-5 pb-3 sm:px-8 sm:pt-8 sm:pb-4 lg:p-12 lg:w-[56%] flex flex-col items-start text-start">
              {/* Eyebrow with leading horizontal rule */}
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-[1.5px] w-6 sm:w-8 bg-[var(--fw-flax-gold)]"
                />
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--fw-flax-gold)]">
                  {heroData.eyebrow}
                </span>
              </div>

              {/* Editorial Two-Tone Serif Headline */}
              <h1 className="fw-display-title font-serif text-2xl sm:text-4xl lg:text-[2.6rem] xl:text-5xl font-black tracking-tight leading-[1.12]">
                <span className="block text-[var(--fw-text-main)]">
                  {heroData.titleMain}
                </span>
                <span className="block italic fw-headline mt-1 pb-0.5">
                  {heroData.titleAccent}
                </span>
              </h1>

              {/* Bold Subheadline */}
              <p className="mt-3 font-serif text-sm sm:text-base lg:text-lg font-bold text-[var(--fw-text-main)] leading-snug">
                {heroData.subtitleBold}
              </p>

              {/* Supporting Copy */}
              <p className="mt-2.5 max-w-lg text-xs sm:text-sm lg:text-[15px] leading-relaxed text-[var(--fw-text-muted)] font-normal">
                {heroData.description}
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="fw-cta-group mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => handleOpenShipModal()}
                  className="fw-wood-btn inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold text-[#FFFDF9] cursor-pointer flex-1 sm:flex-initial"
                >
                  <span className="text-[#FFFDF9]">{heroData.primaryCta}</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 rtl:-scale-x-100" />
                </button>

                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--fw-wood-border)] bg-[var(--fw-card-glass)] px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold text-[var(--fw-text-main)] hover:border-[var(--fw-flax-gold)] hover:text-[var(--fw-flax-gold)] transition-all cursor-pointer shadow-xs flex-1 sm:flex-initial"
                >
                  <span>{heroData.secondaryCta}</span>
                </button>
              </div>
            </div>

            {/* Mobile/Tablet Full-Bleed Bottom Cover Image */}
            <div className="fw-mobile-cover relative w-full h-[240px] sm:h-[310px] overflow-hidden lg:hidden">
              <div
                role="img"
                aria-label={`${heroData.titleMain} ${heroData.titleAccent}`}
                className="absolute inset-0 hero-image fw-hero-bg fw-bg-zoom"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 fw-bottom-fade"
              />
            </div>
          </section>
        </ScrollReveal>

        {/* ============================================================ */}
        {/* 2B. DETAILS SECTION (Contained CSS Background Showcase)      */}
        {/* ============================================================second card */}
        <section
          id="details-section"
          aria-label="Details"
          className="w-full pt-2 sm:pt-4 scroll-mt-20"
        >
          <SectionHeading
            badge={detailsData.sectionBadge}
            title={detailsData.sectionTitle}
            subtitle={detailsData.sectionSubtitle}
          />

          <ScrollReveal scale delayMs={150}>
            <div className="fw-split-card relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[var(--fw-wood-border)] bg-[var(--fw-canvas)] shadow-sm lg:min-h-[440px] xl:min-h-[470px]">
              {/* Desktop Contained Right Background Image + Seamless Canvas Fade */}
              <div
                aria-hidden="true"
                className="fw-split-visual hidden lg:block absolute inset-y-0 end-0 w-[58%] z-0 overflow-hidden"
              >
                <div className="absolute inset-0 hero-image fw-details-bg fw-bg-zoom" />
                <div className="pointer-events-none absolute inset-0 fw-split-fade" />
              </div>

              <div className="fw-split-body relative z-20 px-5 pt-5 pb-3 sm:px-8 sm:pt-8 sm:pb-4 lg:p-12 lg:w-[56%] flex flex-col justify-center items-start text-start">
                {/* Eyebrow with leading horizontal rule */}
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-[1.5px] w-6 sm:w-8 bg-[var(--fw-flax-gold)]"
                  />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--fw-flax-gold)]">
                    {detailsData.eyebrow}
                  </span>
                </div>

                {/* Editorial Two-Tone Serif Headline */}
                <h3 className="fw-display-title font-serif text-2xl sm:text-4xl lg:text-[2.35rem] xl:text-[2.6rem] font-black tracking-tight leading-[1.12]">
                  <span className="block text-[var(--fw-text-main)]">
                    {detailsData.titleMain}
                  </span>
                  <span className="block italic fw-headline mt-1 pb-0.5">
                    {detailsData.titleAccent}
                  </span>
                </h3>

                {/* Main Description */}
                <p className="mt-3 max-w-lg text-xs sm:text-sm lg:text-[15px] leading-relaxed text-[var(--fw-text-muted)] font-normal">
                  {detailsData.description}
                </p>

                {/* Built Where the Flax Is Sub-block */}
                <div className="mt-5 pt-5 border-t border-[var(--fw-wood-border)] max-w-lg">
                  <h4 className="font-serif text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-[var(--fw-text-main)]">
                    {detailsData.originHeading}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm lg:text-[15px] leading-relaxed text-[var(--fw-text-muted)] font-normal">
                    {detailsData.originDescription}
                  </p>
                </div>

                <div className="fw-cta-group mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => handleOpenShipModal()}
                    className="fw-wood-btn inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold text-[#FFFDF9] cursor-pointer flex-1 sm:flex-initial"
                  >
                    <span className="text-[#FFFDF9]">{heroData.primaryCta}</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 rtl:-scale-x-100" />
                  </button>

                  <button
                    type="button"
                    onClick={scrollToCatalog}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--fw-wood-border)] bg-[var(--fw-card-glass)] px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold text-[var(--fw-text-main)] hover:border-[var(--fw-flax-gold)] hover:text-[var(--fw-flax-gold)] transition-all cursor-pointer shadow-xs flex-1 sm:flex-initial"
                  >
                    <span>{heroData.secondaryCta}</span>
                  </button>
                </div>
              </div>

              {/* Mobile/Tablet Full-Bleed Bottom Cover Image */}
              <div className="fw-mobile-cover relative w-full h-[240px] sm:h-[310px] overflow-hidden lg:hidden">
                <div
                  role="img"
                  aria-label={`${detailsData.titleMain} ${detailsData.titleAccent}`}
                  className="absolute inset-0 hero-image fw-details-bg fw-bg-zoom"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 fw-bottom-fade"
                />
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ============================================================ */}
        {/* 4. EDITORIAL GALLERY SHOWCASE CAROUSEL + PHOTO FILMSTRIP     */}
        {/* ============================================================ */}
        <main
          id="catalog-section"
          className="w-full min-w-0 max-w-full pt-2 sm:pt-4 scroll-mt-20"
        >
          <SectionHeading
            badge={ui.atelierPill}
            title={ui.collectionTitle}
            subtitle={ui.collectionSubtitle}
          />

          {/* Centered Category Filter Pills */}
          <ScrollReveal
            delayMs={120}
            className="flex w-full min-w-0 flex-col items-center text-center pb-6 border-b border-[var(--fw-wood-border)]"
          >
            <div
              role="tablist"
              aria-label={ui.collectionTitle}
              className="fw-carousel-filters flex w-full flex-wrap items-center justify-center gap-2"
            >
              {categoryFilters.map((filter) => {
                const isActive = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(filter.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer",
                      isActive
                        ? "fw-wood-btn text-[#FFFDF9] shadow-sm"
                        : "border border-[var(--fw-wood-border)] bg-[var(--fw-card-glass)] text-[var(--fw-text-main)] hover:border-[var(--fw-flax-gold)] hover:text-[var(--fw-flax-gold)]",
                    )}
                  >
                    <span className={isActive ? "text-[#FFFDF9]" : undefined}>
                      {filter.label}
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1.5 text-[10px] font-mono",
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-[var(--fw-surface-subtle)] text-[var(--fw-text-muted)]",
                      )}
                    >
                      {filter.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Editorial Split Showcase + Thumbnail Filmstrip */}
          {(() => {
            const total = filteredProducts.length;
            if (total === 0) return null;
            const activeProduct = filteredProducts[safeSlideIndex];
            const descriptionText =
              activeProduct.description[locale] ?? activeProduct.description.en;
            const specs =
              activeProduct.specifications[locale] ??
              activeProduct.specifications.en;
            const apps =
              activeProduct.applications[locale] ??
              activeProduct.applications.en;
            const translatedTitle =
              activeProduct.translatedName[locale] ?? activeProduct.name;
            const progressPercent = ((safeSlideIndex + 1) / total) * 100;

            return (
              <ScrollReveal
                scale
                delayMs={180}
                className="mt-6 sm:mt-8 w-full min-w-0 max-w-full outline-none"
              >
                <div
                  className="w-full min-w-0 max-w-full outline-none"
                  tabIndex={0}
                  onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    if (dir === "rtl") goToNextSlide();
                    else goToPrevSlide();
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    if (dir === "rtl") goToPrevSlide();
                    else goToNextSlide();
                  }
                }}
              >
                {/* Main Full-Width Split Showcase Card */}
                <article
                  id={activeProduct.id}
                  className="fw-carousel-card w-full min-w-0 max-w-full fw-card rounded-2xl sm:rounded-3xl overflow-hidden border border-[var(--fw-wood-border)] shadow-xl scroll-mt-24"
                  onTouchStart={(e) => {
                    touchStartXRef.current = e.touches[0]?.clientX ?? null;
                  }}
                  onTouchEnd={(e) => {
                    if (touchStartXRef.current === null) return;
                    const endX =
                      e.changedTouches[0]?.clientX ?? touchStartXRef.current;
                    const delta = endX - touchStartXRef.current;
                    touchStartXRef.current = null;
                    if (Math.abs(delta) > 45) {
                      if (delta > 0) {
                        if (dir === "rtl") goToNextSlide();
                        else goToPrevSlide();
                      } else {
                        if (dir === "rtl") goToPrevSlide();
                        else goToNextSlide();
                      }
                    }
                  }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Left Column: Framed Product Photography & Gallery Controls */}
                    <div className="fw-carousel-media lg:col-span-6 min-w-0 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[430px] overflow-hidden bg-[var(--fw-surface-subtle)] border-b lg:border-b-0 lg:border-e border-[var(--fw-wood-border)] group">
                      <Image
                        key={activeProduct.photo}
                        src={activeProduct.photo}
                        alt={translatedTitle}
                        fill
                        sizes="(max-width: 1024px) 100vw, 640px"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 cursor-pointer"
                        onClick={() =>
                          setSelectedProductForPreview(activeProduct)
                        }
                        loading="eager"
                        quality={90}
                      />

                      {/* Soft Top & Bottom Gradient Scrims for Overlay Legibility */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
                      />

                      {/* Top Bar over Photo: Slide Counter & Fullscreen Preview Trigger */}
                      <div className="absolute top-3.5 inset-x-3.5 sm:top-4 sm:inset-x-4 z-10 flex items-center justify-between pointer-events-none">
                        <span
                          dir="ltr"
                          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[var(--fw-wood-walnut)]/90 backdrop-blur-sm border border-[var(--fw-flax-border)] px-3 py-1 font-mono text-xs font-bold text-[#FAF5EE] shadow-md"
                        >
                          <span className="text-[var(--fw-flax-bright)]">
                            {String(safeSlideIndex + 1).padStart(2, "0")}
                          </span>
                          <span className="opacity-50">/</span>
                          <span className="opacity-85">
                            {String(total).padStart(2, "0")}
                          </span>
                        </span>
                      </div>

                      {/* Bottom Bar over Photo: Origin Guarantee & Prev/Next Arrows */}
                      <div className="absolute bottom-3.5 inset-x-3.5 sm:bottom-4 sm:inset-x-4 z-10 flex items-center justify-between gap-2">
                        <div className="fw-carousel-origin inline-flex min-w-0 items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-sm border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-[#FAF5EE] truncate">
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--fw-flax-bright)]" />
                          <span className="truncate text-[#FAF5EE]">
                            {ui.egyptOrigin}
                          </span>
                        </div>

                        {total > 1 && (
                          <div
                            dir="ltr"
                            className="fw-carousel-arrows flex items-center gap-2 shrink-0"
                          >
                            <button
                              type="button"
                              onClick={
                                dir === "rtl" ? goToNextSlide : goToPrevSlide
                              }
                              aria-label={
                                dir === "rtl"
                                  ? "Next product"
                                  : "Previous product"
                              }
                              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[var(--fw-wood-walnut)]/90 hover:bg-[var(--fw-flax-gold)] text-[#FAF5EE] hover:text-[#1a120c] border border-[var(--fw-flax-border)] transition-colors shadow-lg cursor-pointer"
                            >
                              <ChevronLeft className="h-4.5 w-4.5" />
                            </button>
                            <button
                              type="button"
                              onClick={
                                dir === "rtl" ? goToPrevSlide : goToNextSlide
                              }
                              aria-label={
                                dir === "rtl"
                                  ? "Previous product"
                                  : "Next product"
                              }
                              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[var(--fw-wood-walnut)]/90 hover:bg-[var(--fw-flax-gold)] text-[#FAF5EE] hover:text-[#1a120c] border border-[var(--fw-flax-border)] transition-colors shadow-lg cursor-pointer"
                            >
                              <ChevronRight className="h-4.5 w-4.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Editorial Specification & Inquiry Sheet */}
                    <div
                      key={activeProduct.id}
                      className="fw-carousel-body lg:col-span-6 min-w-0 p-5 sm:p-7 lg:p-9 flex flex-col justify-between text-start animate-in fade-in-0 duration-300"
                    >
                      <div className="min-w-0">
                        {/* Top Eyebrow & Decorative Index Number */}
                        <div className="flex items-start justify-between gap-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full fw-linen-pill px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest">
                            <Award className="h-3.5 w-3.5 shrink-0 text-[var(--fw-flax-gold)]" />
                            <span className="text-[var(--fw-flax-gold)]">
                              {ui.categoryFlaxAndLinen}
                            </span>
                          </span>

                          <span
                            aria-hidden="true"
                            className="font-serif text-3xl sm:text-4xl font-black leading-none text-[var(--fw-flax-gold)]/25 select-none"
                          >
                            {activeProduct.pageNumber}
                          </span>
                        </div>

                        {/* Product Title */}
                        <h3
                          onClick={() =>
                            setSelectedProductForPreview(activeProduct)
                          }
                          className="fw-carousel-title mt-3 font-serif text-2xl sm:text-3xl lg:text-[2.1rem] font-black tracking-tight text-[var(--fw-text-main)] leading-tight cursor-pointer hover:text-[var(--fw-flax-gold)] transition-colors break-words"
                        >
                          {translatedTitle}
                        </h3>

                        {/* Description */}
                        <p className="mt-2.5 text-xs sm:text-sm lg:text-[15px] leading-relaxed text-[var(--fw-text-muted)] font-normal break-words">
                          {descriptionText}
                        </p>

                        {/* 2-Column Specifications & Applications Ledger */}
                        <div className="fw-carousel-ledger mt-5 pt-4 border-t border-[var(--fw-wood-border)] grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {/* Specifications Box */}
                          <div className="min-w-0 rounded-xl bg-[var(--fw-surface-subtle)]/75 border border-[var(--fw-wood-border)] p-3.5">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--fw-flax-gold)] mb-2">
                              <Layers className="h-3.5 w-3.5 shrink-0" />
                              <span className="text-[var(--fw-flax-gold)]">
                                {ui.specificationsLabel}
                              </span>
                            </div>
                            <ul className="space-y-1.5 text-xs text-[var(--fw-text-main)] font-medium">
                              {specs.map((spec, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-1.5 leading-snug"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--fw-flax-gold)] shrink-0 mt-0.5" />
                                  <span>{spec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Applications Box */}
                          <div className="min-w-0 rounded-xl bg-[var(--fw-surface-subtle)]/75 border border-[var(--fw-wood-border)] p-3.5">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--fw-flax-gold)] mb-2">
                              <Sparkles className="h-3.5 w-3.5 shrink-0" />
                              <span className="text-[var(--fw-flax-gold)]">
                                {ui.applicationsLabel}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {apps.map((app, idx) => (
                                <span
                                  key={idx}
                                  className="inline-flex items-center rounded-lg bg-[var(--fw-card-glass)] border border-[var(--fw-wood-border)] px-2.5 py-1 text-[11px] font-semibold text-[var(--fw-text-main)]"
                                >
                                  {app}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Progress Indicator & Action Buttons */}
                      <div className="mt-6 pt-4 border-t border-[var(--fw-wood-border)]">
                        {/* Subtle Slide Progress Track */}
                        {total > 1 && (
                          <div className="mb-4 h-1 w-full overflow-hidden rounded-full bg-[var(--fw-surface-subtle)]">
                            <div
                              className="h-full rounded-full bg-[var(--fw-flax-gold)] transition-all duration-300 ease-out"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                        )}

                        <div className="fw-carousel-actions flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => handleOpenShipModal(activeProduct)}
                            className="fw-wood-btn group relative flex-1 min-w-[140px] sm:min-w-[170px] inline-flex items-center justify-between gap-2 rounded-xl py-3 px-4 sm:px-5 font-bold text-xs sm:text-sm text-[#FFFDF9] cursor-pointer"
                          >
                            <span className="flex items-center gap-2 text-[#FFFDF9]">
                              <Package className="h-4 w-4 shrink-0" />
                              <span className="text-[#FFFDF9]">
                                {ui.shipProduct}
                              </span>
                            </span>
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 dark:bg-black/25 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                              <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setSelectedProductForPreview(activeProduct)
                            }
                            aria-label={`${ui.previewBtn} ${translatedTitle}`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--fw-wood-border)] bg-[var(--fw-surface-subtle)] px-4 py-3 text-xs font-semibold text-[var(--fw-text-main)] hover:border-[var(--fw-flax-gold)] hover:text-[var(--fw-flax-gold)] transition-colors cursor-pointer"
                          >
                            <FileText className="h-4 w-4 text-[var(--fw-flax-gold)]" />
                            <span>{ui.previewBtn}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                {/* Interactive Horizontal Scroll Photo Thumbnail Filmstrip */}
                {total > 1 && (
                  <div
                    ref={filmstripRef}
                    role="tablist"
                    aria-label="Product slides"
                    className="fw-filmstrip-scroll mt-4 flex w-full min-w-0 max-w-full flex-nowrap items-stretch gap-2.5 sm:gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory px-1 pb-2.5 pt-1"
                  >
                    {filteredProducts.map((prod, idx) => {
                      const isCurrent = idx === safeSlideIndex;
                      const prodTitle =
                        prod.translatedName[locale] ?? prod.name;
                      return (
                        <button
                          key={prod.id}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          onClick={() => setActiveSlideIndex(idx)}
                          className={cn(
                            "fw-filmstrip-item group shrink-0 snap-start w-[124px] sm:w-[138px] lg:w-[144px] rounded-xl overflow-hidden border text-start transition-all duration-200 cursor-pointer flex flex-col",
                            isCurrent
                              ? "border-[var(--fw-flax-gold)] ring-2 ring-[var(--fw-flax-gold)]/50 bg-[var(--fw-card-glass)] shadow-md opacity-100 -translate-y-0.5"
                              : "border-[var(--fw-wood-border)] bg-[var(--fw-surface-subtle)]/70 opacity-65 hover:opacity-100 hover:border-[var(--fw-flax-gold)]/60",
                          )}
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--fw-surface-subtle)]">
                            <Image
                              src={prod.photo}
                              alt={prodTitle}
                              fill
                              sizes="140px"
                              quality={70}
                              className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                            />
                            <span
                              className={cn(
                                "absolute top-1.5 start-1.5 rounded-md px-1.5 py-0.5 font-mono text-[9px] font-bold shadow-xs",
                                isCurrent
                                  ? "bg-[var(--fw-flax-gold)] text-[#1a120c]"
                                  : "bg-[var(--fw-wood-walnut)]/85 text-[#FAF5EE]",
                              )}
                            >
                              {prod.pageNumber}
                            </span>
                          </div>
                          <div className="px-2 py-1.5">
                            <p
                              className={cn(
                                "text-[11px] font-bold truncate leading-tight",
                                isCurrent
                                  ? "text-[var(--fw-flax-gold)]"
                                  : "text-[var(--fw-text-main)]",
                              )}
                            >
                              {prodTitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
                </div>
              </ScrollReveal>
            );
          })()}
        </main>

        {/* ============================================================ */}
        {/* 5. EXPORT & PACKING STANDARDS SECTION (Contained Background) */}
        {/* ============================================================ */}
        <section
          id="export-section"
          aria-label="Export"
          className="w-full pt-2 sm:pt-4 scroll-mt-20"
        >
          <SectionHeading
            badge={exportData.sectionBadge}
            title={exportData.sectionTitle}
            subtitle={exportData.sectionSubtitle}
          />

          <ScrollReveal scale delayMs={150}>
            <div className="fw-split-card relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[var(--fw-wood-border)] bg-[var(--fw-canvas)] shadow-sm lg:min-h-[520px]">
              {/* Desktop Contained Right Background Image + Seamless Canvas Fade */}
              <div
                aria-hidden="true"
                className="fw-split-visual hidden lg:block absolute inset-y-0 end-0 w-[56%] z-0 overflow-hidden"
              >
                <div className="absolute inset-0 hero-image fw-export-bg fw-bg-zoom" />
                <div className="pointer-events-none absolute inset-0 fw-split-fade" />
              </div>

              <div className="fw-split-body relative z-20 px-5 pt-5 pb-3 sm:px-8 sm:pt-8 sm:pb-4 lg:p-12 lg:w-[60%] flex flex-col justify-center items-start text-start">
                {/* Eyebrow with leading horizontal rule */}
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-[1.5px] w-6 sm:w-8 bg-[var(--fw-flax-gold)]"
                  />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--fw-flax-gold)]">
                    {exportData.eyebrow}
                  </span>
                </div>

                {/* Editorial Two-Tone Serif Headline */}
                <h3 className="fw-display-title font-serif text-2xl sm:text-4xl lg:text-[2.3rem] xl:text-[2.55rem] font-black tracking-tight leading-[1.12]">
                  <span className="block text-[var(--fw-text-main)]">
                    {exportData.titleMain}
                  </span>
                  <span className="block italic fw-headline mt-1 pb-0.5">
                    {exportData.titleAccent}
                  </span>
                </h3>

                {/* Intro Description */}
                <p className="mt-3 max-w-xl text-xs sm:text-sm lg:text-[15px] leading-relaxed text-[var(--fw-text-muted)] font-normal">
                  {exportData.description}
                </p>

                {/* Accent Gold Rule */}
                <div
                  aria-hidden="true"
                  className="mt-5 h-[1.5px] w-20 bg-[var(--fw-flax-gold)]/70"
                />

                {/* Packing Standards Sub-heading & Description */}
                <div className="mt-4 max-w-xl">
                  <h4 className="font-serif text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-[var(--fw-text-main)]">
                    {exportData.standardsHeading}
                  </h4>
                  <div
                    aria-hidden="true"
                    className="mt-1.5 h-[1.5px] w-10 bg-[var(--fw-flax-gold)]/60"
                  />
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[var(--fw-text-muted)] font-normal">
                    {exportData.standardsDescription}
                  </p>
                </div>

                {/* Structured Packing Standards Table Card (Staggered Rows on Scroll) */}
                <div className="mt-5 w-full rounded-2xl bg-[var(--fw-surface-subtle)]/92 backdrop-blur-md border border-[var(--fw-wood-border)] shadow-sm overflow-hidden divide-y divide-[var(--fw-wood-border)]">
                  {exportData.packingRows.map((row, idx) => (
                    <div
                      key={idx}
                      style={
                        {
                          "--fw-row-delay": `${240 + idx * 130}ms`,
                        } as React.CSSProperties
                      }
                      className="fw-stagger-row flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-4 py-2.5 sm:px-5 sm:py-3 hover:bg-[var(--fw-card-glass)]/60"
                    >
                      <span className="sm:w-36 shrink-0 font-serif text-xs sm:text-[13px] font-bold text-[var(--fw-text-main)]">
                        {row.product}
                      </span>
                      <span
                        aria-hidden="true"
                        className="hidden sm:block h-4 w-[1.5px] shrink-0 bg-[var(--fw-flax-gold)]/75"
                      />
                      <span className="text-xs sm:text-[13px] text-[var(--fw-text-muted)] leading-snug">
                        {row.spec}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile/Tablet Full-Bleed Bottom Cover Image */}
              <div className="fw-mobile-cover relative w-full h-[240px] sm:h-[310px] overflow-hidden lg:hidden">
                <div
                  role="img"
                  aria-label={`${exportData.titleMain} ${exportData.titleAccent}`}
                  className="absolute inset-0 hero-image fw-export-bg fw-bg-zoom"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 fw-bottom-fade"
                />
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ============================================================ */}
        {/* 6. FIVE-STEP PROCESS PIPELINE (Blended Step Background Cards)*/}
        {/* ============================================================ */}
        <section
          id="process-section"
          aria-label="Process"
          className="relative w-full pt-2 sm:pt-4 pb-4 sm:pb-6 scroll-mt-20"
        >
          <SectionHeading
            badge={processData.badge}
            title={processData.title}
            subtitle={processData.subtitle}
          />

          <ScrollReveal className="relative">
            {/* Connecting wood ribbon line on desktop (draws horizontally on scroll) */}
            <div
              aria-hidden="true"
              className="fw-ribbon-draw hidden lg:block pointer-events-none absolute top-11 inset-x-12 h-0.5 fw-wood-ribbon z-0"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
              {processData.steps.map((step, idx) => (
                <ScrollReveal
                  key={step.number}
                  scale
                  delayMs={idx * 150}
                  className={cn(
                    "h-full",
                    idx === processData.steps.length - 1 &&
                      "sm:col-span-2 lg:col-span-1",
                  )}
                >
                  <article className="group relative h-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[var(--fw-flax-border)] bg-[var(--fw-canvas)] shadow-md card-hover-lift transition-all duration-300 hover:-translate-y-1.5 p-5 flex flex-col justify-between min-h-[205px] sm:min-h-[225px] text-start">
                    {/* Step Background Photo Layer */}
                    <div
                      aria-hidden="true"
                      style={{ backgroundImage: `url("${step.photo}")` }}
                      className="absolute inset-0 bg-cover bg-center bg-no-repeat hero-image transition-transform duration-700 ease-out group-hover:scale-105 z-0"
                    />

                    {/* Soft Translucent Canvas Wash for Crisp Typography */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[var(--fw-canvas)]/86 via-[var(--fw-canvas)]/64 to-[var(--fw-canvas)]/42 dark:from-[var(--fw-card)]/88 dark:via-[var(--fw-card)]/72 dark:to-[var(--fw-card)]/54 z-[1]"
                    />

                    {/* Foreground Step Content */}
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-3.5">
                        <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-[var(--fw-surface-subtle)]/90 backdrop-blur-xs text-[var(--fw-flax-gold)] border border-[var(--fw-flax-border)] font-mono font-black text-sm sm:text-base shadow-xs">
                          {step.number}
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[var(--fw-text-main)]">
                          {ui.stepPrefix} {idx + 1}
                        </span>
                      </div>

                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[var(--fw-text-main)] mb-1.5">
                        {step.title}
                      </h3>

                      <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--fw-text-main)]/90 font-medium">
                        {step.desc}
                      </p>
                    </div>

                    {/* Bottom Stage Tag */}
                    <div className="relative z-10 mt-5 pt-3 border-t border-[var(--fw-wood-border)] flex items-center justify-between text-xs font-bold text-[var(--fw-text-main)]">
                      <span>
                        {ui.stagePrefix} {step.number}
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-[var(--fw-flax-gold)] shrink-0" />
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </section>
      </div>

      {/* ============================================================ */}
      {/* 7. PRODUCT SPECIFICATION DATASHEET MODAL                     */}
      {/* ============================================================ */}
      {selectedProductForPreview && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-5 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-dialog-title"
        >
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setSelectedProductForPreview(null)}
            aria-hidden="true"
          />

          <div
            className={cn(
              "relative z-10 w-full max-w-2xl overflow-y-auto rounded-t-3xl sm:rounded-3xl p-5 sm:p-7 md:p-8",
              "max-h-[90vh] sm:max-h-[92vh]",
              "fw-card text-[var(--fw-text-main)] shadow-2xl",
              "animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200",
            )}
          >
            <div className="sm:hidden flex justify-center mb-3">
              <div className="w-10 h-1 rounded-full bg-[var(--fw-wood-border)]" />
            </div>

            {/* Modal Top Bar */}
            <div className="flex items-center justify-between pb-3.5 border-b border-[var(--fw-wood-border)]">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-[var(--fw-wood-walnut)] px-2 font-mono text-[11px] font-bold text-[#FAF5EE]">
                  {selectedProductForPreview.pageNumber}
                </span>
                <span className="text-xs uppercase font-bold tracking-wider text-[var(--fw-flax-gold)]">
                  {ui.previewHeading}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProductForPreview(null)}
                aria-label={ui.closeBtn}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--fw-text-muted)] hover:text-[var(--fw-text-main)] hover:bg-[var(--fw-surface-subtle)] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Product Header Strip (Thumb + Title) */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-[var(--fw-wood-border)] text-start">
              <div className="relative h-28 sm:h-24 w-full sm:w-36 shrink-0 overflow-hidden rounded-xl bg-[var(--fw-surface-subtle)] border border-[var(--fw-wood-border)] shadow-sm">
                <Image
                  src={selectedProductForPreview.photo}
                  alt={
                    selectedProductForPreview.translatedName[locale] ??
                    selectedProductForPreview.name
                  }
                  fill
                  sizes="(max-width: 640px) 100vw, 144px"
                  className="object-cover object-center"
                  quality={85}
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full fw-linen-pill px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest">
                  <Award className="h-3 w-3 shrink-0 text-[var(--fw-flax-gold)]" />
                  <span className="text-[var(--fw-flax-gold)]">
                    {ui.categoryFlaxAndLinen}
                  </span>
                </span>
                <h3
                  id="spec-dialog-title"
                  className="mt-1.5 font-serif text-xl sm:text-2xl font-black tracking-tight text-[var(--fw-text-main)] leading-tight"
                >
                  {selectedProductForPreview.translatedName[locale] ??
                    selectedProductForPreview.name}
                </h3>
              </div>
            </div>

            {/* Overview Paragraphs + Optional IMPORTANT Notice & Grade Breakdown */}
            {(() => {
              const sheet = selectedProductForPreview.detailSheet;
              const paras = sheet.paragraphs[locale] ?? sheet.paragraphs.en;
              const grades = sheet.gradeDetails
                ? (sheet.gradeDetails[locale] ?? sheet.gradeDetails.en)
                : null;
              const notice = sheet.importantNotice;
              const postNotice = sheet.postNoticeParagraphs
                ? (sheet.postNoticeParagraphs[locale] ??
                  sheet.postNoticeParagraphs.en)
                : null;

              const renderGradeList = () =>
                grades && grades.length > 0 ? (
                  <ul className="space-y-1.5 ps-1 text-xs sm:text-[13px] leading-relaxed">
                    {grades.map((item, idx) => {
                      const dashIdx = item.indexOf("–");
                      const altDashIdx =
                        dashIdx > 0 ? dashIdx : item.indexOf(" - ");
                      if (altDashIdx > 0) {
                        const sepLen = dashIdx > 0 ? 1 : 3;
                        const labelPart = item.slice(0, altDashIdx).trim();
                        const bodyPart = item
                          .slice(altDashIdx + sepLen)
                          .trim();
                        return (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--fw-flax-gold)] shrink-0"
                            />
                            <span>
                              <strong className="font-bold text-[var(--fw-text-main)]">
                                {labelPart}
                              </strong>
                              <span className="text-[var(--fw-text-muted)]">
                                {" – "}
                                {bodyPart}
                              </span>
                            </span>
                          </li>
                        );
                      }
                      return (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--fw-flax-gold)] shrink-0"
                          />
                          <span className="text-[var(--fw-text-muted)]">
                            {item}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                ) : null;

              return (
                <div className="mt-4 space-y-2.5 text-xs sm:text-sm leading-relaxed font-normal text-start">
                  {paras.map((para, idx) => (
                    <React.Fragment key={idx}>
                      <p className="text-[var(--fw-text-muted)]">{para}</p>
                      {idx === 0 && renderGradeList()}
                    </React.Fragment>
                  ))}
                  {paras.length === 0 && renderGradeList()}

                  {notice && (
                    <div className="my-3 rounded-xl border border-[var(--fw-flax-border)] bg-[var(--fw-surface-subtle)] px-4 py-3 text-xs sm:text-[13px] leading-relaxed shadow-xs">
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
                        <span className="shrink-0 font-bold uppercase tracking-wider text-[11px] text-[var(--fw-flax-gold)]">
                          {notice.label[locale] ?? notice.label.en}
                        </span>
                        <span className="font-medium text-[var(--fw-text-main)]">
                          {notice.text[locale] ?? notice.text.en}
                        </span>
                      </div>
                    </div>
                  )}

                  {postNotice?.map((para, idx) => (
                    <p
                      key={`post-${idx}`}
                      className="text-[var(--fw-text-muted)]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              );
            })()}

            {/* Specifications Table (Specification | Details) */}
            <div className="mt-5 text-start">
              <h4 className="font-serif text-sm sm:text-base font-bold text-[var(--fw-text-main)] mb-2.5 flex items-center gap-2">
                <Layers className="h-4 w-4 text-[var(--fw-flax-gold)] shrink-0" />
                <span>{ui.datasheetSpecHeading}</span>
              </h4>

              <div className="overflow-x-auto rounded-xl border border-[var(--fw-wood-border)] bg-[var(--fw-card-glass)] shadow-xs">
                <table className="w-full border-collapse text-start text-xs sm:text-[13px]">
                  <thead>
                    <tr className="bg-[var(--fw-surface-subtle)] border-b border-[var(--fw-wood-border)]">
                      <th
                        scope="col"
                        className="w-[38%] sm:w-[32%] px-3.5 py-2.5 font-bold text-[var(--fw-flax-gold)] uppercase tracking-wider text-[11px] border-e border-[var(--fw-wood-border)]"
                      >
                        {ui.specificationColLabel}
                      </th>
                      <th
                        scope="col"
                        className="px-3.5 py-2.5 font-bold text-[var(--fw-flax-gold)] uppercase tracking-wider text-[11px]"
                      >
                        {ui.detailsColLabel}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--fw-wood-border)]">
                    {selectedProductForPreview.detailSheet.specTable.map(
                      (row, idx) => (
                        <tr
                          key={idx}
                          className="transition-colors odd:bg-[var(--fw-surface-subtle)]/20 hover:bg-[var(--fw-surface-subtle)]/55"
                        >
                          <th
                            scope="row"
                            className="px-3.5 py-2.5 font-bold text-[var(--fw-text-main)] align-top border-e border-[var(--fw-wood-border)] bg-[var(--fw-surface-subtle)]/40"
                          >
                            {row.label[locale] ?? row.label.en}
                          </th>
                          <td className="px-3.5 py-2.5 text-[var(--fw-text-muted)] leading-snug align-top">
                            {row.value[locale] ?? row.value.en}
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Typical Use(s) Bulleted List */}
            {(() => {
              const usesList =
                selectedProductForPreview.detailSheet.typicalUses[locale] ??
                selectedProductForPreview.detailSheet.typicalUses.en;
              const orderingInfo =
                selectedProductForPreview.detailSheet.ordering;
              return (
                <>
                  <div className="mt-5 rounded-xl bg-[var(--fw-surface-subtle)]/75 p-4 border border-[var(--fw-wood-border)] text-start">
                    <h4 className="font-serif text-sm sm:text-base font-bold text-[var(--fw-text-main)] mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[var(--fw-flax-gold)] shrink-0" />
                      <span>
                        {usesList.length === 1
                          ? ui.typicalUseSingularLabel
                          : ui.typicalUsesLabel}
                      </span>
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-[13px] text-[var(--fw-text-muted)] font-medium">
                      {usesList.map((useItem, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--fw-flax-gold)] shrink-0"
                          />
                          <span>{useItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {orderingInfo && (
                    <div className="mt-4 rounded-xl bg-[var(--fw-surface-subtle)]/55 p-4 border border-[var(--fw-wood-border)] text-start">
                      <h4 className="font-serif text-sm sm:text-base font-bold text-[var(--fw-text-main)] mb-1.5 flex items-center gap-2">
                        <FileText className="h-4 w-4 text-[var(--fw-flax-gold)] shrink-0" />
                        <span>
                          {orderingInfo.heading[locale] ??
                            orderingInfo.heading.en}
                        </span>
                      </h4>
                      <div className="space-y-1.5 text-xs sm:text-[13px] text-[var(--fw-text-muted)] leading-relaxed">
                        {(
                          orderingInfo.paragraphs[locale] ??
                          orderingInfo.paragraphs.en
                        ).map((line, idx) => (
                          <p key={idx}>{line}</p>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              );
            })()}

            {/* Footer Action Buttons */}
            <div className="mt-5 pt-3.5 border-t border-[var(--fw-wood-border)] flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedProductForPreview(null)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[var(--fw-wood-border)] text-xs font-semibold text-[var(--fw-text-main)] hover:bg-[var(--fw-surface-subtle)] transition-colors cursor-pointer"
              >
                {ui.closeBtn}
              </button>

              <button
                type="button"
                onClick={() => handleOpenShipModal(selectedProductForPreview)}
                className="fw-wood-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl py-2.5 px-5 font-bold text-xs sm:text-sm text-[#FFFDF9] cursor-pointer"
              >
                <Package className="h-4 w-4" />
                <span className="text-[#FFFDF9]">{ui.shipProduct}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 8. COMMODITY SHIPPING & ORDERS INQUIRY MODAL                 */}
      {/* ============================================================ */}
      {shipModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ship-dialog-title"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md animate-in fade-in duration-200"
            onClick={handleCloseShipModal}
            aria-hidden="true"
          />

          <div
            className={cn(
              "relative z-10 w-full max-w-xl overflow-y-auto rounded-t-3xl sm:rounded-3xl p-5 sm:p-7 md:p-9",
              "max-h-[92vh]",
              "fw-card text-[var(--fw-text-main)] shadow-2xl",
              "animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200",
            )}
          >
            <div className="sm:hidden flex justify-center mb-3">
              <div className="w-10 h-1 rounded-full bg-[var(--fw-wood-border)]" />
            </div>

            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--fw-wood-border)] text-start">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[var(--fw-surface-subtle)] border border-[var(--fw-wood-border)] text-[var(--fw-flax-gold)]">
                  <Package
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    strokeWidth={1.75}
                  />
                </div>
                <div>
                  <h2
                    id="ship-dialog-title"
                    className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-[var(--fw-text-main)]"
                  >
                    {ui.shipModalTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--fw-text-muted)] mt-0.5">
                    {ui.shipModalDesc}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseShipModal}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--fw-text-muted)] hover:text-[var(--fw-text-main)] hover:bg-[var(--fw-surface-subtle)] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmitShipQuote}
              className="mt-5 space-y-4 text-start"
            >
              {/* Product Selector + Thumbnail Preview */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--fw-text-main)]">
                  <Package className="h-3.5 w-3.5 text-[var(--fw-flax-gold)]" />
                  <span>{ui.productLabel}</span>
                </label>
                <div className="relative">
                  <select
                    value={selectedShipProductId}
                    onChange={(e) => setSelectedShipProductId(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-[var(--fw-wood-border)] bg-[var(--fw-surface-subtle)] px-3.5 py-2.5 pe-9 text-sm text-[var(--fw-text-main)] focus:border-[var(--fw-flax-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--fw-flax-gold)]/30 transition-all font-medium cursor-pointer"
                  >
                    <option value="">{ui.generalFlaxInquiry}</option>
                    {CATALOG_PRODUCTS.map((prod) => (
                      <option key={prod.id} value={prod.id}>
                        {prod.pageNumber} —{" "}
                        {locale === "en"
                          ? prod.name
                          : (prod.translatedName[locale] ?? prod.name)}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center px-3 text-[var(--fw-text-muted)]">
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </div>

                {selectedProductForShip && (
                  <div className="mt-2.5 flex items-center gap-2.5 rounded-xl bg-[var(--fw-surface-subtle)] p-2.5 border border-[var(--fw-wood-border)]">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={selectedProductForShip.photo}
                        alt={selectedProductForShip.name}
                        fill
                        className="object-cover"
                        sizes="40px"
                        quality={70}
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase font-bold text-[var(--fw-flax-gold)] block truncate">
                        {ui.categoryFlaxAndLinen}
                      </span>
                      <p className="text-sm font-bold text-[var(--fw-text-main)] truncate">
                        {selectedProductForShip.translatedName[locale] ??
                          selectedProductForShip.name}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--fw-text-main)]">
                    <User className="h-3.5 w-3.5 text-[var(--fw-flax-gold)]" />
                    <span>{ui.buyerNameLabel}</span>
                    <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder={ui.buyerNamePlaceholder}
                    className="w-full rounded-xl border border-[var(--fw-wood-border)] bg-[var(--fw-surface-subtle)] px-3.5 py-2.5 text-sm text-[var(--fw-text-main)] placeholder:text-[var(--fw-text-soft)] focus:border-[var(--fw-flax-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--fw-flax-gold)]/30 transition-all"
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--fw-text-main)]">
                    <Mail className="h-3.5 w-3.5 text-[var(--fw-flax-gold)]" />
                    <span>{ui.buyerEmailLabel}</span>
                  </label>
                  <input
                    type="email"
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder={ui.buyerEmailPlaceholder}
                    className="w-full rounded-xl border border-[var(--fw-wood-border)] bg-[var(--fw-surface-subtle)] px-3.5 py-2.5 text-sm text-[var(--fw-text-main)] placeholder:text-[var(--fw-text-soft)] focus:border-[var(--fw-flax-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--fw-flax-gold)]/30 transition-all"
                  />
                </div>
              </div>

              {/* Row 2: Quantity and Destination */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--fw-text-main)]">
                    <Package className="h-3.5 w-3.5 text-[var(--fw-flax-gold)]" />
                    <span>{ui.quantityLabel}</span>
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder={ui.quantityPlaceholder}
                    className="w-full rounded-xl border border-[var(--fw-wood-border)] bg-[var(--fw-surface-subtle)] px-3.5 py-2.5 text-sm text-[var(--fw-text-main)] placeholder:text-[var(--fw-text-soft)] focus:border-[var(--fw-flax-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--fw-flax-gold)]/30 transition-all"
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--fw-text-main)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--fw-flax-gold)]" />
                    <span>{ui.destinationLabel}</span>
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder={ui.destinationPlaceholder}
                    className="w-full rounded-xl border border-[var(--fw-wood-border)] bg-[var(--fw-surface-subtle)] px-3.5 py-2.5 text-sm text-[var(--fw-text-main)] placeholder:text-[var(--fw-text-soft)] focus:border-[var(--fw-flax-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--fw-flax-gold)]/30 transition-all"
                  />
                </div>
              </div>

              {/* Row 3: Phone number */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--fw-text-main)]">
                  <Phone className="h-3.5 w-3.5 text-[var(--fw-flax-gold)]" />
                  <span>{ui.buyerPhoneLabel}</span>
                </label>
                <input
                  type="tel"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  placeholder={ui.buyerPhonePlaceholder}
                  className="w-full rounded-xl border border-[var(--fw-wood-border)] bg-[var(--fw-surface-subtle)] px-3.5 py-2.5 text-sm text-[var(--fw-text-main)] placeholder:text-[var(--fw-text-soft)] focus:border-[var(--fw-flax-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--fw-flax-gold)]/30 transition-all"
                />
              </div>

              {/* Row 4: Notes and Specifications */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--fw-text-main)]">
                  <FileText className="h-3.5 w-3.5 text-[var(--fw-flax-gold)]" />
                  <span>{ui.notesLabel}</span>
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={ui.notesPlaceholder}
                  className="w-full rounded-xl border border-[var(--fw-wood-border)] bg-[var(--fw-surface-subtle)] p-3 text-sm text-[var(--fw-text-main)] placeholder:text-[var(--fw-text-soft)] focus:border-[var(--fw-flax-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--fw-flax-gold)]/30 transition-all resize-none"
                />
              </div>

              {/* Row 5: Send Via Selector (WhatsApp or Email) */}
              <div>
                <label className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[var(--fw-text-main)]">
                  <span>{ui.sendViaLabel}</span>
                  <span className="text-[11px] text-[var(--fw-text-soft)] font-normal">
                    {sendVia === "email"
                      ? "imex@sarhanco.com"
                      : "+20 113 328 9251"}
                  </span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSendVia("whatsapp")}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl p-3 text-xs sm:text-sm font-bold border transition-all duration-200 cursor-pointer",
                      sendVia === "whatsapp"
                        ? "fw-wood-btn text-white border-transparent shadow-md"
                        : "bg-[var(--fw-surface-subtle)] text-(--fw-text-main) border-(--fw-wood-border) hover:border-[var(--fw-flax-gold)]",
                    )}
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span
                      className={
                        sendVia === "whatsapp" ? "text-[#FFFDF9]" : undefined
                      }
                    >
                      {ui.sendWhatsApp}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSendVia("email")}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl p-3 text-xs sm:text-sm font-bold border transition-all duration-200 cursor-pointer",
                      sendVia === "email"
                        ? "fw-wood-btn text-white border-transparent shadow-md"
                        : "bg-(--fw-surface-subtle) text-[var(--fw-text-main)] border-[var(--fw-wood-border)] hover:border-[var(--fw-flax-gold)]",
                    )}
                  >
                    <Mail className="h-4 w-4" />
                    <span
                      className={
                        sendVia === "email" ? "text-[#FFFDF9]" : undefined
                      }
                    >
                      {ui.sendEmail}
                    </span>
                  </button>
                </div>
              </div>

              {formError && (
                <p className="text-xs font-medium text-destructive animate-in fade-in">
                  {formError}
                </p>
              )}

              {submittedSuccess && (
                <div className="flex items-center gap-2 rounded-xl bg-[var(--fw-flax-gold)]/15 border border-[var(--fw-flax-gold)]/40 p-3 text-xs font-semibold text-(--fw-flax-gold) animate-in fade-in">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{ui.requestSuccess}</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="fw-wood-btn group relative w-full inline-flex items-center justify-center gap-3 rounded-2xl py-3.5 px-6 font-semibold text-sm sm:text-base text-[#FFFDF9] cursor-pointer"
                >
                  {sendVia === "whatsapp" ? (
                    <WhatsAppIcon className="h-5 w-5" />
                  ) : (
                    <Mail className="h-5 w-5" />
                  )}
                  <span className="font-bold tracking-wider uppercase text-sm sm:text-base text-[#FFFDF9]">
                    {sendVia === "whatsapp"
                      ? ui.sendWhatsApp
                      : `${ui.sendEmail} (imex@sarhanco.com)`}
                  </span>

                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 dark:bg-black/25 backdrop-blur-xs transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                  </div>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer
        id="contact-section"
        className="mt-auto w-full border-t border-border/40 bg-card/40 backdrop-blur-md z-10"
      >
        <ScrollReveal className="bs-container py-8 sm:py-12 md:py-14">
          {/* Top row: Brand & Quick Links & Modern Action Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-border/50">
            {/* Brand column */}
            <div className="flex flex-col items-center md:items-start text-center md:text-start gap-1.5">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-black dark:text-white">
                {t.logo.wordmark}
              </span>
              <p className="text-xs sm:text-sm text-black dark:text-white max-w-sm">
                {t.footer.tagline}
              </p>
            </div>

            {/* Modern Contact Buttons: Horizontal Icon Select Bar + Location */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {/* Modern Connect Us Select Bar (Horizontal Icons Only) */}
              <ConnectUs />

              {/* Modern Location Badge */}
              <a
                href={COMPANY_LOCATION}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.contact.locationAria}
                title={t.contact.locationLabel}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full px-4 sm:px-5",
                  "gf bg-card/90 text-black dark:text-white shadow-md",
                  "transition-all duration-300 ease-out",
                  "hover:-translate-y-0.5 hover:shadow-lg hover:text-primary",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                )}
              >
                <MapPin className="gi h-4 w-4" aria-hidden="true" />
                <span className="text-sm font-semibold tracking-tight">
                  {t.contact.locationLabel}
                </span>
              </a>
            </div>
          </div>

          {/* Bottom row: Subtle copyright & brand notice */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-black dark:text-white">
            <span className="inline-flex items-center gap-1.5">
              <span className="font-semibold tracking-[0.15em] text-black dark:text-white">
                {t.logo.wordmark}
              </span>
              <span aria-hidden="true">·</span>
              <span>{new Date().getFullYear()}</span>
              <span aria-hidden="true">·</span>
              <span>{t.footer.rights}</span>
            </span>

            <span className="text-[11px] text-black dark:text-white">
              {t.footer.subFooterNotice}
            </span>
          </div>
        </ScrollReveal>
      </footer>
    </div>
  );
}

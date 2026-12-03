export type PublishStatus = "published" | "draft";

export type ProductCategorySlug = "sebzeler" | "meyveler";

export interface CompanyInfo {
  name: string;
  owner: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappUrl: string;
  sector: string;
  slogan: string;
  mapsQueryUrl: string;
  siteUrl: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  desktopImage: string;
  mobileImage: string;
  imageAlt: string;
  isConceptImage: boolean;
  status: PublishStatus;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  isConceptImage: boolean;
  featuredOnHome: boolean;
  defaultUnit: "kg" | "kasa";
  supplyNotes: string[];
  status: PublishStatus;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  status: PublishStatus;
}

export interface SupplyStep {
  number: string;
  title: string;
  description: string;
}

export interface PreLaunchCheckItem {
  id: string;
  title: string;
  detail: string;
  category: "Görseller" | "Ürün & Fiyat" | "İletişim & Konum" | "Yasal";
  verified: boolean;
}

export interface SiteData {
  company: CompanyInfo;
  slides: HeroSlide[];
  products: ProductItem[];
  faqs: FaqItem[];
  supplySteps: SupplyStep[];
  checklist: PreLaunchCheckItem[];
}

export const INITIAL_COMPANY_INFO: CompanyInfo = {
  name: "Ağrı Dağı Komisyon Evi",
  owner: "Kemal Şarakman",
  address: "Adana Yüreğir Sebze Hali No: 61",
  phoneDisplay: "0541 808 72 64",
  phoneHref: "tel:+905418087264",
  whatsappNumber: "905418087264",
  whatsappUrl: "https://wa.me/905418087264",
  sector: "Sebze ve meyve toptan satışı, üretim, tedarik ve pazarlama.",
  slogan: "Tarladan direkt halka.",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Adana+Y%C3%BCre%C4%9Fir+Sebze+Hali+No+61",
  siteUrl: "https://agri-dagi-komisyon-evi.onizlememerkezi.com",
};

export const INITIAL_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    title: "Tarladan direkt halka.",
    subtitle: "Adana’da sebze ve meyve toptan tedariki.",
    ctaLabel: "Toptan Teklif Al",
    ctaHref: "/#toptan-teklif",
    desktopImage: "/images/hero-sebze-hali.webp",
    mobileImage: "/images/hero-sebze-hali-mobil.webp",
    imageAlt: "Adana Sebze Hali taze salatalık ve domates kasaları (Konsept görsel)",
    isConceptImage: true,
    status: "published",
  },
  {
    id: "slide-2",
    title: "Taze Sebze ve Meyve",
    subtitle: "Mevsimine göre sebze ve meyve gruplarında toptan tedarik.",
    ctaLabel: "Ürünleri İncele",
    ctaHref: "/urunler",
    desktopImage: "/images/hero-taze-urunler.webp",
    mobileImage: "/images/hero-taze-urunler-mobil.webp",
    imageAlt: "Taze sebze ve meyve çeşitleri (Konsept görsel)",
    isConceptImage: true,
    status: "published",
  },
  {
    id: "slide-3",
    title: "Üretimden Pazara",
    subtitle: "Üreticiden temin, hazırlık ve toptan tedarik süreçleri.",
    ctaLabel: "Tedarik Hizmetlerimiz",
    ctaHref: "/tedarik",
    desktopImage: "/images/hero-tarim-arazisi.webp",
    mobileImage: "/images/hero-tarim-arazisi-mobil.webp",
    imageAlt: "Tarım arazisi ve üretim süreci (Konsept görsel)",
    isConceptImage: true,
    status: "published",
  },
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: "prod-salatalik",
    slug: "salatalik",
    name: "Salatalık",
    category: "sebzeler",
    categoryLabel: "Sebzeler",
    shortDescription: "Adana Yüreğir Sebze Hali üzerinden toptan salatalık tedariki.",
    description:
      "Salatalık grubunda toptan alım talepleriniz için güncel hal durumu, mevsimsel çeşitlilik ve paketleme seçenekleri sipariş öncesinde doğrudan görüşülerek netleştirilir.",
    image: "/images/salatalik.webp",
    imageAlt: "Taze salatalık kasası (Konsept görsel)",
    isConceptImage: true,
    featuredOnHome: true,
    defaultUnit: "kg",
    supplyNotes: [
      "Toptan kilogram veya kasa bazında talep oluşturulabilir.",
      "Güncel fiyat, stok ve minimum sipariş miktarı WhatsApp veya telefon üzerinden teyit edilir.",
      "Ürün çeşitleri ve görselleri yayın öncesi işletme tarafından doğrulanır.",
    ],
    status: "published",
  },
  {
    id: "prod-domates",
    slug: "domates",
    name: "Domates",
    category: "sebzeler",
    categoryLabel: "Sebzeler",
    shortDescription: "Üreticiden toptan domates tedariki ve pazarlama.",
    description:
      "Domates grubunda toptan alım ihtiyaçlarınız için mevsimine uygun ürün temini ve sevkiyata uygun hazırlık süreçleri Adana Yüreğir Sebze Hali No: 61 merkezimizden yürütülür.",
    image: "/images/domates.webp",
    imageAlt: "Taze domates kasası (Konsept görsel)",
    isConceptImage: true,
    featuredOnHome: true,
    defaultUnit: "kg",
    supplyNotes: [
      "Toptan kilogram veya kasa bazında talep oluşturulabilir.",
      "Güncel hal fiyatı ve günlük stok bilgisi için doğrudan iletişime geçilir.",
      "Teslimat koşulları sipariş hacmine göre görüşülerek belirlenir.",
    ],
    status: "published",
  },
  {
    id: "prod-biber",
    slug: "biber",
    name: "Biber",
    category: "sebzeler",
    categoryLabel: "Sebzeler",
    shortDescription: "Toptan biber gruplarında doğrudan hal tedariki.",
    description:
      "Biber grubunda toptan alım talepleriniz için günlük temin ve kasa hazırlığı sağlanır. Mevcut biber çeşitleri ve günlük stok durumu için WhatsApp üzerinden bilgi alabilirsiniz.",
    image: "/images/biber.webp",
    imageAlt: "Taze yeşil biber kasası (Konsept görsel)",
    isConceptImage: true,
    featuredOnHome: true,
    defaultUnit: "kg",
    supplyNotes: [
      "Kilogram veya kasa bazlı toptan teklif talebi oluşturabilirsiniz.",
      "Güncel stok ve çeşit bilgisi sipariş günü teyit edilir.",
      "Fiyatlandırma günlük hal koşullarına göre paylaşılır.",
    ],
    status: "published",
  },
  {
    id: "prod-meyve",
    slug: "meyve",
    name: "Meyve",
    category: "meyveler",
    categoryLabel: "Meyveler",
    shortDescription: "Mevsim meyvelerinde toptan tedarik ve pazarlama.",
    description:
      "Mevsimsel meyve gruplarında üreticiden temin ve toptan satış hizmeti sunuyoruz. Döneme göre mevcut meyve çeşitleri, kasa seçenekleri ve güncel fiyatlar için doğrudan bilgi alabilirsiniz.",
    image: "/images/meyve.webp",
    imageAlt: "Mevsim meyveleri (Konsept görsel)",
    isConceptImage: true,
    featuredOnHome: true,
    defaultUnit: "kasa",
    supplyNotes: [
      "Mevsime göre değişen meyve çeşitleri için güncel liste WhatsApp üzerinden paylaşılır.",
      "Kilogram veya kasa bazında teklif talebi oluşturabilirsiniz.",
      "Minimum sipariş ve teslimat detayları karşılıklı görüşme ile belirlenir.",
    ],
    status: "published",
  },
];

export const INITIAL_SUPPLY_STEPS: SupplyStep[] = [
  {
    number: "01",
    title: "Temin",
    description: "Üreticiden taze ürünlerin tedariki.",
  },
  {
    number: "02",
    title: "Hazırlık",
    description: "Ürünlerin toptan sevkiyata uygun şekilde hazırlanması.",
  },
  {
    number: "03",
    title: "Teslimat koşullarının görüşülmesi",
    description:
      "Nakliye ve teslimat kapsamı sipariş öncesinde firma ile görüşülerek belirlenir.",
  },
];

export const INITIAL_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Hangi ürünleri tedarik ediyorsunuz?",
    answer:
      "Ağrı Dağı Komisyon Evi olarak sebze ve meyve gruplarında toptan satış, üretim, tedarik ve pazarlama hizmeti veriyoruz. Salatalık, domates, biber ve mevsim meyveleri başta olmak üzere güncel ürün listesi mevsime göre değişiklik gösterebilir; anlık stok ve çeşit bilgisi için WhatsApp üzerinden bizimle iletişime geçebilirsiniz.",
    status: "published",
  },
  {
    id: "faq-2",
    question: "Toptan alım süreci nasıl işliyor?",
    answer:
      "Web sitemizdeki Toptan Teklif Aracı üzerinden ihtiyacınız olan ürünleri ve miktarları seçerek tek tıkla WhatsApp üzerinden iletebilirsiniz. Talebiniz sonrasında güncel stok, fiyat ve teslimat koşulları Kemal Şarakman tarafından sizinle doğrudan paylaşılır.",
    status: "published",
  },
  {
    id: "faq-3",
    question: "Minimum sipariş miktarı nedir?",
    answer:
      "Minimum sipariş miktarı ürün grubuna, mevsime ve sevkiyat şekline göre değişiklik gösterebilir. Kesin bilgi için ihtiyacınız olan ürün ve miktarı WhatsApp hattımızdan ileterek teyit alabilirsiniz.",
    status: "published",
  },
  {
    id: "faq-4",
    question: "Güncel fiyatları nasıl öğrenebilirim?",
    answer:
      "Sebze ve meyve toptan fiyatları günlük hal ve piyasa koşullarına göre güncellendiği için web sitemizde sabit fiyat yayınlanmamaktadır. Güncel toptan fiyat bilgisi için Toptan Teklif Aracı'nı kullanabilir veya 0541 808 72 64 numaralı WhatsApp/telefon hattımızdan doğrudan ulaşabilirsiniz.",
    status: "published",
  },
  {
    id: "faq-5",
    question: "Teslimat koşulları nelerdir?",
    answer:
      "Adana Yüreğir Sebze Hali No: 61 adresimizden teslimat veya nakliye kapsamı, sipariş miktarı ve lokasyona göre görüşülerek belirlenmektedir. Detaylı teslimat koşulları için WhatsApp üzerinden iletişime geçebilirsiniz.",
    status: "published",
  },
];

export const INITIAL_CHECKLIST: PreLaunchCheckItem[] = [
  {
    id: "chk-1",
    title: "Gerçek İşletme ve Ürün Fotoğrafları",
    detail:
      "Sitedeki hero ve ürün görselleri 'Konsept görsel' olarak işaretlenmiştir. Yayın öncesi gerçek hal/ürün fotoğrafları ile güncellenebilir.",
    category: "Görseller",
    verified: false,
  },
  {
    id: "chk-2",
    title: "Logo Tasarım Onayı",
    detail:
      "logo.png yeni tasarım önerisidir; işletme sahibi tarafından onaylandığında nihai sürüm olarak kullanılır.",
    category: "Görseller",
    verified: false,
  },
  {
    id: "chk-3",
    title: "Ürün Listesi ve Alt Çeşit Doğrulaması",
    detail:
      "Salatalık, Domates, Biber ve Meyve grupları örnek başlangıç kataloğudur; firma tarafından onaylanan ürünler yayında tutulmalıdır.",
    category: "Ürün & Fiyat",
    verified: false,
  },
  {
    id: "chk-4",
    title: "Nakliye ve Teslimat Kapsamı Doğrulaması",
    detail:
      "İl içi / il dışı sevkiyat ve minimum sipariş detayları firma tarafından netleştirilmelidir.",
    category: "Ürün & Fiyat",
    verified: false,
  },
  {
    id: "chk-5",
    title: "Kesin Harita Konumu (Koordinat / Google Haritalar Pini)",
    detail:
      "Adana Yüreğir Sebze Hali No: 61 için tam Google Maps konumu yayın öncesi doğrulanmalıdır.",
    category: "İletişim & Konum",
    verified: false,
  },
  {
    id: "chk-6",
    title: "Yasal Bilgilendirme Metinleri",
    detail:
      "KVKK ve çerez bilgilendirme metinleri işletme ticari unvanı/vergi bilgileri ile yayın öncesi kontrol edilmelidir.",
    category: "Yasal",
    verified: false,
  },
];

export const INITIAL_SITE_DATA: SiteData = {
  company: INITIAL_COMPANY_INFO,
  slides: INITIAL_SLIDES,
  products: INITIAL_PRODUCTS,
  faqs: INITIAL_FAQS,
  supplySteps: INITIAL_SUPPLY_STEPS,
  checklist: INITIAL_CHECKLIST,
};

export function buildWhatsAppQuoteUrl(
  whatsappNumber: string,
  items: { productName: string; quantity: number; unit: "kg" | "kasa" }[]
): string {
  const lines = items.map(
    (item) => `- ${item.productName}: ${item.quantity} ${item.unit}`
  );
  const message = `Merhaba Kemal Bey, aşağıdaki ürünler için toptan fiyat ve stok bilgisi almak istiyorum:\n${lines.join(
    "\n"
  )}`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

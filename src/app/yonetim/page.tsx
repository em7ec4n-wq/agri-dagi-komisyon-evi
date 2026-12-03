"use client";

import React, { useEffect, useState } from "react";
import {
  CheckSquare,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Lock,
  LogOut,
  Package,
  Phone,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import {
  FaqItem,
  ProductCategorySlug,
  ProductItem,
  PublishStatus,
} from "@/data/site-data";

const AUTH_SESSION_KEY = "agridagi_admin_auth_v1";
const DEMO_USER = "admin";
const DEMO_PASS = "agridagi2026";

type AdminTab = "products" | "slides" | "faqs" | "contact" | "checklist";

function slugifyTurkish(text: string): string {
  return text
    .toLocaleLowerCase("tr-TR")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function AdminPanelPage() {
  const { data, updateData, resetData } = useSiteData();
  const [isAuthed, setIsAuthed] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [activeTab, setActiveTab] = useState<AdminTab>("products");
  const [savedNotice, setSavedNotice] = useState("");

  // New Product Form State
  const [newProdName, setNewProdName] = useState("");
  const [newProdCategory, setNewProdCategory] =
    useState<ProductCategorySlug>("sebzeler");
  const [newProdDesc, setNewProdDesc] = useState("");
  const [newProdImage, setNewProdImage] = useState("/images/salatalik.webp");
  const [newProdUnit, setNewProdUnit] = useState<"kg" | "kasa">("kg");
  const [newProdStatus, setNewProdStatus] = useState<PublishStatus>("draft");

  // New FAQ Form State
  const [newFaqQ, setNewFaqQ] = useState("");
  const [newFaqA, setNewFaqA] = useState("");
  const [newFaqStatus, setNewFaqStatus] = useState<PublishStatus>("draft");

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(AUTH_SESSION_KEY) === "1") {
        setIsAuthed(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const flashNotice = (msg: string) => {
    setSavedNotice(msg);
    window.setTimeout(() => setSavedNotice(""), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    if (username.trim() === DEMO_USER && password === DEMO_PASS) {
      setIsAuthed(true);
      try {
        window.sessionStorage.setItem(AUTH_SESSION_KEY, "1");
      } catch {
        // ignore
      }
    } else {
      setAuthError("Kullanıcı adı veya şifre hatalı.");
    }
  };

  const handleLogout = () => {
    setIsAuthed(false);
    setUsername("");
    setPassword("");
    try {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  if (!isAuthed) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 sm:py-24">
        <div className="rounded-2xl border border-[#E2DEC9] bg-white p-7 sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF2DF] text-[#173D27]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#173D27]">
            Yönetim Paneli Girişi
          </h1>
          <p className="mt-1.5 text-sm text-[#4A5D50]">
            Ürün, slayt, fotoğraf, iletişim ve SSS içeriklerini yönetmek için giriş yapın.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-user"
                className="block text-sm font-bold text-[#173D27] mb-1.5"
              >
                Kullanıcı Adı
              </label>
              <input
                id="admin-user"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full rounded-xl border border-[#D4CEB8] bg-[#FAF8EF] px-3.5 py-2.5 text-sm text-[#173D27] focus:border-[#173D27] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="block text-sm font-bold text-[#173D27] mb-1.5"
              >
                Şifre
              </label>
              <input
                id="admin-pass"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-[#D4CEB8] bg-[#FAF8EF] px-3.5 py-2.5 text-sm text-[#173D27] focus:border-[#173D27] focus:outline-none"
              />
            </div>

            {authError && (
              <p role="alert" className="text-xs font-bold text-red-700">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#173D27] px-5 py-3 text-sm font-bold text-white hover:bg-[#0F2B1B] transition-colors cursor-pointer"
            >
              Giriş Yap
            </button>
          </form>

          <div className="mt-6 rounded-xl bg-[#FAF8EF] p-3.5 text-xs text-[#4A5D50]">
            <p className="font-bold text-[#173D27]">Önizleme Giriş Bilgileri</p>
            <p className="mt-1">
              Kullanıcı: <code className="font-bold">{DEMO_USER}</code> • Şifre:{" "}
              <code className="font-bold">{DEMO_PASS}</code>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;
    const slug = slugifyTurkish(newProdName) || `urun-${Date.now()}`;
    const newItem: ProductItem = {
      id: `prod-${Date.now()}`,
      slug,
      name: newProdName.trim(),
      category: newProdCategory,
      categoryLabel: newProdCategory === "sebzeler" ? "Sebzeler" : "Meyveler",
      shortDescription:
        newProdDesc.trim() || `${newProdName.trim()} toptan tedarik grubu.`,
      description:
        newProdDesc.trim() ||
        `${newProdName.trim()} grubunda toptan alım ve güncel stok bilgisi için WhatsApp üzerinden iletişime geçebilirsiniz.`,
      image: newProdImage.trim() || "/images/salatalik.webp",
      imageAlt: `${newProdName.trim()} (Konsept görsel)`,
      isConceptImage: true,
      featuredOnHome: false,
      defaultUnit: newProdUnit,
      supplyNotes: [
        "Güncel fiyat, stok ve minimum sipariş miktarı sipariş öncesinde teyit edilir.",
      ],
      status: newProdStatus,
    };
    updateData((prev) => ({ ...prev, products: [...prev.products, newItem] }));
    setNewProdName("");
    setNewProdDesc("");
    flashNotice("Yeni ürün eklendi.");
  };

  const handleToggleProductStatus = (id: string) => {
    updateData((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "published" ? "draft" : "published" }
          : p
      ),
    }));
    flashNotice("Ürün yayın durumu güncellendi.");
  };

  const handleDeleteProduct = (id: string) => {
    updateData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
    flashNotice("Ürün kaldırıldı.");
  };

  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQ.trim() || !newFaqA.trim()) return;
    const faq: FaqItem = {
      id: `faq-${Date.now()}`,
      question: newFaqQ.trim(),
      answer: newFaqA.trim(),
      status: newFaqStatus,
    };
    updateData((prev) => ({ ...prev, faqs: [...prev.faqs, faq] }));
    setNewFaqQ("");
    setNewFaqA("");
    flashNotice("Yeni SSS maddesi eklendi.");
  };

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: "products", label: "Ürünler", icon: <Package className="h-4 w-4" /> },
    { id: "slides", label: "Hero Slaytlar", icon: <ImageIcon className="h-4 w-4" /> },
    { id: "faqs", label: "SSS", icon: <HelpCircle className="h-4 w-4" /> },
    { id: "contact", label: "İletişim & Firma", icon: <Phone className="h-4 w-4" /> },
    {
      id: "checklist",
      label: "Yayın Kontrol Listesi",
      icon: <CheckSquare className="h-4 w-4" />,
    },
  ];

  return (
    <div className="bg-[#FAF8EF] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col gap-4 rounded-2xl bg-[#173D27] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D4E83F]">
              İlay Ajans — İçerik Yönetimi
            </p>
            <h1 className="mt-1 text-2xl font-extrabold">
              Ağrı Dağı Komisyon Evi Yönetim Paneli
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                resetData();
                flashNotice("Tüm veriler başlangıç durumuna sıfırlandı.");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Varsayılana Sıfırla</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4E83F] px-4 py-2 text-xs font-bold text-[#173D27] hover:bg-[#C6DC2D] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Çıkış Yap</span>
            </button>
          </div>
        </div>

        {/* Notice Banner */}
        {savedNotice && (
          <div
            role="status"
            className="mt-4 rounded-xl border border-[#83A82E] bg-[#EBF2DF] px-4 py-3 text-sm font-bold text-[#173D27]"
          >
            {savedNotice}
          </div>
        )}

        {/* Policy Note */}
        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-[#E2DEC9] bg-white px-4 py-3 text-xs text-[#4A5D50]">
          <FileText className="h-4 w-4 shrink-0 text-[#83A82E]" />
          <span>
            Yayın İlkesi: Doğrulanmamış fiyat, stok, müşteri yorumu veya referans yayınlanmaz.
            İçerikler taslak olarak kaydedilip işletme onayı sonrası yayına alınabilir.
          </span>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#173D27] text-white"
                  : "border border-[#E2DEC9] bg-white text-[#173D27] hover:bg-[#F2EFE2]"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Add Product Form */}
            <form
              onSubmit={handleAddProduct}
              className="space-y-4 rounded-2xl border border-[#E2DEC9] bg-white p-6 lg:col-span-4 h-fit"
            >
              <h2 className="text-lg font-extrabold text-[#173D27]">Yeni Ürün Ekle</h2>
              <div>
                <label className="block text-xs font-bold text-[#173D27] mb-1">Ürün Adı</label>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="Örn: Patlıcan"
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#173D27] mb-1">Kategori</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) =>
                      setNewProdCategory(e.target.value as ProductCategorySlug)
                    }
                    className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                  >
                    <option value="sebzeler">Sebzeler</option>
                    <option value="meyveler">Meyveler</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#173D27] mb-1">
                    Varsayılan Birim
                  </label>
                  <select
                    value={newProdUnit}
                    onChange={(e) => setNewProdUnit(e.target.value as "kg" | "kasa")}
                    className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                  >
                    <option value="kg">Kilogram (kg)</option>
                    <option value="kasa">Kasa</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#173D27] mb-1">
                  Görsel Yolu
                </label>
                <input
                  type="text"
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#173D27] mb-1">
                  Kısa Açıklama
                </label>
                <textarea
                  rows={2}
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#173D27] mb-1">
                  Yayın Durumu
                </label>
                <select
                  value={newProdStatus}
                  onChange={(e) => setNewProdStatus(e.target.value as PublishStatus)}
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                >
                  <option value="draft">Taslak (Onay Bekliyor)</option>
                  <option value="published">Yayında</option>
                </select>
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#173D27] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0F2B1B] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Ürünü Ekle</span>
              </button>
            </form>

            {/* Product List */}
            <div className="space-y-3 lg:col-span-8">
              {data.products.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[#E2DEC9] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-16 w-20 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-extrabold text-[#173D27]">
                          {product.name}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            product.status === "published"
                              ? "bg-[#EBF2DF] text-[#173D27]"
                              : "bg-amber-100 text-amber-900"
                          }`}
                        >
                          {product.status === "published" ? "Yayında" : "Taslak"}
                        </span>
                      </div>
                      <p className="text-xs text-[#4A5D50]">
                        {product.categoryLabel} • /{product.slug} • Varsayılan:{" "}
                        {product.defaultUnit}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleProductStatus(product.id)}
                      className="rounded-lg border border-[#173D27] px-3 py-1.5 text-xs font-bold text-[#173D27] hover:bg-[#173D27] hover:text-white cursor-pointer"
                    >
                      {product.status === "published" ? "Taslağa Al" : "Yayınla"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(product.id)}
                      aria-label={`${product.name} sil`}
                      className="rounded-lg border border-red-200 p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SLIDES TAB */}
        {activeTab === "slides" && (
          <div className="mt-6 space-y-4">
            {data.slides.map((slide, idx) => (
              <div
                key={slide.id}
                className="rounded-2xl border border-[#E2DEC9] bg-white p-5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-[#173D27]">
                    Slayt #{idx + 1}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      updateData((prev) => ({
                        ...prev,
                        slides: prev.slides.map((s) =>
                          s.id === slide.id
                            ? {
                                ...s,
                                status: s.status === "published" ? "draft" : "published",
                              }
                            : s
                        ),
                      }));
                      flashNotice("Slayt durumu güncellendi.");
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                      slide.status === "published"
                        ? "bg-[#EBF2DF] text-[#173D27]"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {slide.status === "published" ? "Yayında" : "Taslak"}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-[#173D27] mb-1">
                      Başlık
                    </label>
                    <input
                      type="text"
                      value={slide.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateData((prev) => ({
                          ...prev,
                          slides: prev.slides.map((s) =>
                            s.id === slide.id ? { ...s, title: val } : s
                          ),
                        }));
                      }}
                      className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#173D27] mb-1">
                      Alt Metin
                    </label>
                    <input
                      type="text"
                      value={slide.subtitle}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateData((prev) => ({
                          ...prev,
                          slides: prev.slides.map((s) =>
                            s.id === slide.id ? { ...s, subtitle: val } : s
                          ),
                        }));
                      }}
                      className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#173D27] mb-1">
                      Masaüstü Görsel
                    </label>
                    <input
                      type="text"
                      value={slide.desktopImage}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateData((prev) => ({
                          ...prev,
                          slides: prev.slides.map((s) =>
                            s.id === slide.id ? { ...s, desktopImage: val } : s
                          ),
                        }));
                      }}
                      className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#173D27] mb-1">
                      Buton Metni
                    </label>
                    <input
                      type="text"
                      value={slide.ctaLabel}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateData((prev) => ({
                          ...prev,
                          slides: prev.slides.map((s) =>
                            s.id === slide.id ? { ...s, ctaLabel: val } : s
                          ),
                        }));
                      }}
                      className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FAQ TAB */}
        {activeTab === "faqs" && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddFaq}
              className="space-y-4 rounded-2xl border border-[#E2DEC9] bg-white p-6 lg:col-span-4 h-fit"
            >
              <h2 className="text-lg font-extrabold text-[#173D27]">Yeni Soru Ekle</h2>
              <div>
                <label className="block text-xs font-bold text-[#173D27] mb-1">Soru</label>
                <input
                  type="text"
                  required
                  value={newFaqQ}
                  onChange={(e) => setNewFaqQ(e.target.value)}
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#173D27] mb-1">Yanıt</label>
                <textarea
                  rows={4}
                  required
                  value={newFaqA}
                  onChange={(e) => setNewFaqA(e.target.value)}
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#173D27] mb-1">Durum</label>
                <select
                  value={newFaqStatus}
                  onChange={(e) => setNewFaqStatus(e.target.value as PublishStatus)}
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                >
                  <option value="draft">Taslak</option>
                  <option value="published">Yayında</option>
                </select>
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#173D27] px-4 py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Soruyu Ekle</span>
              </button>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {data.faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-[#E2DEC9] bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-extrabold text-[#173D27]">{faq.question}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4A5D50]">
                        {faq.answer}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          updateData((prev) => ({
                            ...prev,
                            faqs: prev.faqs.map((f) =>
                              f.id === faq.id
                                ? {
                                    ...f,
                                    status:
                                      f.status === "published" ? "draft" : "published",
                                  }
                                : f
                            ),
                          }));
                          flashNotice("SSS yayın durumu güncellendi.");
                        }}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold cursor-pointer ${
                          faq.status === "published"
                            ? "bg-[#EBF2DF] text-[#173D27]"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {faq.status === "published" ? "Yayında" : "Taslak"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateData((prev) => ({
                            ...prev,
                            faqs: prev.faqs.filter((f) => f.id !== faq.id),
                          }));
                          flashNotice("SSS silindi.");
                        }}
                        className="rounded-lg border border-red-200 p-1.5 text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACT TAB */}
        {activeTab === "contact" && (
          <div className="mt-6 max-w-2xl rounded-2xl border border-[#E2DEC9] bg-white p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[#173D27]">
              Firma ve İletişim Bilgileri
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#173D27] mb-1">
                  Firma Adı
                </label>
                <input
                  type="text"
                  value={data.company.name}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      company: { ...prev.company, name: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#173D27] mb-1">
                  İşletme Sahibi
                </label>
                <input
                  type="text"
                  value={data.company.owner}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      company: { ...prev.company, owner: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#173D27] mb-1">
                  Telefon (Görünen)
                </label>
                <input
                  type="text"
                  value={data.company.phoneDisplay}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      company: { ...prev.company, phoneDisplay: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#173D27] mb-1">
                  WhatsApp Numarası (905...)
                </label>
                <input
                  type="text"
                  value={data.company.whatsappNumber}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      company: {
                        ...prev.company,
                        whatsappNumber: e.target.value,
                        whatsappUrl: `https://wa.me/${e.target.value}`,
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#173D27] mb-1">Adres</label>
                <input
                  type="text"
                  value={data.company.address}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      company: { ...prev.company, address: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#D4CEB8] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => flashNotice("İletişim bilgileri kaydedildi.")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#173D27] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>Değişiklikleri Kaydet</span>
            </button>
          </div>
        )}

        {/* PRE-LAUNCH CHECKLIST TAB */}
        {activeTab === "checklist" && (
          <div className="mt-6 space-y-3">
            {data.checklist.map((item) => (
              <label
                key={item.id}
                className="flex cursor-pointer items-start gap-4 rounded-2xl border border-[#E2DEC9] bg-white p-5 hover:border-[#83A82E]"
              >
                <input
                  type="checkbox"
                  checked={item.verified}
                  onChange={() => {
                    updateData((prev) => ({
                      ...prev,
                      checklist: prev.checklist.map((c) =>
                        c.id === item.id ? { ...c, verified: !c.verified } : c
                      ),
                    }));
                  }}
                  className="mt-1 h-5 w-5 accent-[#173D27]"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#EBF2DF] px-2.5 py-0.5 text-[11px] font-bold text-[#173D27]">
                      {item.category}
                    </span>
                    <h3
                      className={`text-sm font-extrabold ${
                        item.verified ? "line-through text-[#6C7E71]" : "text-[#173D27]"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A5D50]">{item.detail}</p>
                </div>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

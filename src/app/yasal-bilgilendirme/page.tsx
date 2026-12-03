import type { Metadata } from "next";
import { INITIAL_COMPANY_INFO } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Yasal Bilgilendirme",
  description:
    "Ağrı Dağı Komisyon Evi yasal bilgilendirme, KVKK aydınlatma çerçevesi ve görsel kullanım bildirimi.",
};

export default function LegalPage() {
  return (
    <div className="bg-[#FAF8EF]">
      <section className="bg-[#173D27] text-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D4E83F]">
            Kurumsal Bildirim
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Yasal Bilgilendirme
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-8 rounded-2xl border border-[#E2DEC9] bg-white p-6 sm:p-10 text-sm leading-relaxed text-[#354E3E]">
          <div>
            <h2 className="text-lg font-extrabold text-[#173D27]">1. İşletme Bilgileri</h2>
            <p className="mt-2">
              <strong>İşletme Adı:</strong> {INITIAL_COMPANY_INFO.name}
              <br />
              <strong>İşletme Sahibi:</strong> {INITIAL_COMPANY_INFO.owner}
              <br />
              <strong>Adres:</strong> {INITIAL_COMPANY_INFO.address}
              <br />
              <strong>Telefon:</strong> {INITIAL_COMPANY_INFO.phoneDisplay}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-[#173D27]">
              2. Konsept Görsel ve İçerik Bilgilendirmesi
            </h2>
            <p className="mt-2">
              Bu web sitesinde &ldquo;Konsept görsel&rdquo; etiketiyle sunulan fotoğraflar tanıtım
              taslağı niteliğindedir ve gerçek işletme fotoğrafı olarak sunulmamaktadır. Ürün
              listesi, stok durumu, minimum sipariş miktarı, fiyatlandırma ve teslimat kapsamı
              günlük hal koşullarına göre değişebildiğinden kesin bilgiler yalnızca telefon veya
              WhatsApp üzerinden teyit edilir.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-[#173D27]">
              3. Kişisel Verilerin Korunması (KVKK) Bilgilendirmesi
            </h2>
            <p className="mt-2">
              Web sitemizdeki Toptan Teklif Aracı herhangi bir kişisel veriyi sunucularımızda
              depolamaz; seçtiğiniz ürün ve miktar bilgisi yalnızca sizin onayınızla WhatsApp
              uygulamasına aktarılır. İletişim kanalları üzerinden paylaştığınız bilgiler yalnızca
              toptan tedarik talebinize yanıt vermek amacıyla kullanılır.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-[#173D27]">4. Tasarım ve Geliştirme</h2>
            <p className="mt-2">
              Bu web sitesi <strong>İlay Ajans</strong> tarafından Ağrı Dağı Komisyon Evi için
              tasarlanmış ve geliştirilmiştir.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

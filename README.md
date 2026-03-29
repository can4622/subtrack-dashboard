# SubTrack 📊

SubTrack, kullanıcıların dijital aboneliklerini (Netflix, Spotify, yazılım lisansları vb.) ve günlük kişisel harcamalarını tek bir ekrandan kolayca yönetmesini sağlayan modern bir kişisel finans ve takip panelidir (dashboard).

## 🎯 Projenin Amacı

Günümüzde artan dijital abonelikler ve plansız harcamalar, bütçe kontrolünü zorlaştırmaktadır. SubTrack'in temel amacı;
- Kullanıcıların nereye, ne kadar harcadığını görsel grafiklerle açıkça görmesini sağlamak,
- Unutulan veya kullanılmayan aboneliklerin tespit edilerek iptal edilmesine (tasarruf edilmesine) yardımcı olmak,
- Aylık toplam giderleri kategoriler bazında ayırarak finansal farkındalığı artırmaktır.

## ✨ Temel Özellikler

- **Gelişmiş Gösterge Paneli (Dashboard):** Harcamaların ve aboneliklerin tek bakışta analiz edilebildiği, özet istatistik kartları.
- **Grafiksel Analiz:** Recharts ile oluşturulmuş, kategori bazlı pasta (pie) ve çubuk (bar) grafikleri ile bütçe analizi.
- **Abonelik Yönetimi:** Yenilenme tarihleri ve ücretleriyle birlikte aktif aboneliklerin takibi.
- **Harcama Takibi:** Günlük giderlerin kategorize edilerek sisteme işlenmesi.
- **Güvenli Kimlik Doğrulama:** Supabase altyapısıyla şifreli ve güvenli üye girişi / kayıt olma sistemi.
- **Çoklu Para Birimi (Döviz) Desteği:** Kullanıcıların TL, Dolar, Euro gibi farklı kurlarda harcamalarını izleyebilmesi.

## 🛠️ Kullanılan Teknolojiler ve Teknik Özellikler

Bu proje, modern web geliştirme standartlarına uygun olarak en güncel teknolojilerle inşa edilmiştir:

- **[Next.js 14 (App Router)](https://nextjs.org/):** Projenin temel iskeleti. Sunucu taraflı render (SSR) ve hızlı sayfa geçişleri için kullanıldı.
- **[Supabase](https://supabase.com/):** Arka uç (Backend) servisi olarak tercih edildi. PostgreSQL veritabanı mimarisi ve güvenli Auth (Kimlik doğrulama) işlemleri için kullanıldı.
- **[Tailwind CSS](https://tailwindcss.com/):** Modern, esnek ve tamamen duyarlı (responsive - mobil uyumlu) kullanıcı arayüzü tasarımı için kullanıldı.
- **[Shadcn UI](https://ui.shadcn.com/) & Radix UI:** Uygulamaya premium bir görünüm kazandıran, erişilebilir (accessible) ve özelleştirilebilir arayüz bileşenleri (modallar, butonlar, formlar).
- **[Recharts](https://recharts.org/):** Finansal verilerin grafiklere dönüştürülüp görselleştirilmesi işlemi için entegre edildi.
- **[React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/):** Kullanıcıdan alınan verilerin (yeni harcama ekleme, giriş yapma vb.) anında doğrulanması (validation) ve hata yönetimi için kullanıldı.
- **[Lucide React](https://lucide.dev/):** Uygulama genelindeki modern ve minimalist ikonlar için kullanıldı.

## 🚀 Kurulum ve Çalıştırma

Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyebilirsiniz:

1. **Projeyi klonlayın:**
   ```bash
   git clone https://github.com/can4622/subtrack-dashboard.git
   cd subtrack-dashboard

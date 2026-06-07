# İMDİ AI OS

Vercel'e deploy edilebilir Next.js, React ve Tailwind tabanlı AI sohbet
uygulamasının çalışan frontend aşaması.

## Özellikler

- Mock e-posta/şifre ve Google girişi
- 300 px macOS tarzı koyu sidebar
- Mobil drawer navigasyonu
- Sohbet oluşturma, silme ve yeniden adlandırma
- Mesaj baloncukları, loading ve empty state
- Kullanıcı ve sohbet bazlı token takibi
- Token eşik renkleri ve yetersiz bakiye uyarıları
- Starter, Pro, Business ve Enterprise paketleri
- Dokuz konuşma/uzmanlık modu
- Next.js API Route üzerinden OpenAI Responses API
- Sunucu tarafında korunan API anahtarı
- Gerçek model kullanım tokenı takibi
- Kalıcı localStorage demo verisi
- Açık/koyu sistem teması

## Yerel çalıştırma

```bash
npm install
npm run dev
```

Ardından `http://localhost:3000` adresini açın.

## Kontroller

```bash
npm run typecheck
npm run build
```

## Vercel

Vercel projesinin Root Directory değerini `web` yapın. Ortam değişkenlerini
`.env.example` dosyasına göre tanımlayın.

## OpenAI

Yerel çalıştırmada `.env.local` içine aşağıdaki değerleri ekleyin:

```bash
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-5.4-mini
```

Vercel'de aynı değerleri Project Settings > Environment Variables bölümüne
ekleyin. API anahtarı istemci koduna gönderilmez.

## Sonraki aşama

Auth.js, Prisma, PostgreSQL, Stripe, streaming cevaplar ve kalıcı hafıza
eklenecek. Domain ve güvenlik planı `docs/PRODUCT_ARCHITECTURE.md` içindedir.

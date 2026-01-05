# CUSTAVA - Jasa Styling Avatar Roblox

Website lengkap untuk layanan styling avatar Roblox dengan tema smoky minimalis.

## 🎯 Fitur Utama

### Landing Page
- **Hero Section** dengan particles smoky background
- **Before/After Showcase** dengan animasi glow-up
- **4 Feature Cards**: Slider Budget, Terima Beres, Manual Curated, W Rizz Guaranteed
- **Portfolio Carousel** menggunakan Swiper.js
- **Pricing Section** (Rp10.000)
- **Order Form** dengan React Hook Form + Zod validation

### Sistem Pesanan
Dua kategori layanan:

#### 1. Desain Referensi (Rp 10.000)
- User menentukan tema, warna, dan budget constraint (Robux)
- Tim mencarikan kombinasi item yang sesuai
- User menerima preview + link item untuk dibeli sendiri

#### 2. Terima Beres / Joki Pasang (Rp 10.000 + Budget Item)
- User transfer budget total (jasa + deposit item)
- User memberikan akun Roblox sementara via WhatsApp
- Tim top-up Robux dan memasang avatar
- User menerima laporan sisa Robux

### Alur Aplikasi

1. **Registrasi/Login**
   - Login dengan email atau Google (mock)
   - Input username Roblox & gender avatar

2. **Buat Pesanan** (`/order`)
   - Pilih kategori (Design/Terima Beres)
   - Input detail: tema, warna, referensi
   - Set budget (Robux untuk Design, Rupiah untuk Terima Beres)
   
3. **Pembayaran** (`/payment/:orderId`)
   - Pilih metode: QRIS atau E-Wallet
   - Simulasi pembayaran
   - Auto redirect ke WhatsApp (untuk Terima Beres)

4. **Dashboard** (`/dashboard`)
   - User: Lihat status pesanan
   - Admin: Kelola semua pesanan
   - Preview hasil, daftar item, rating & review

## 🛠️ Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **TailwindCSS v4** (smoky minimalis theme)
- **Framer Motion** (animasi 60fps)
- **React Hook Form** + **Zod** (form validation)
- **Swiper.js** (carousel)
- **React Router DOM** (routing)
- **Lucide React** (icons)

## 🎨 Design System

### Colors
- Background: `#FFFFFF` (putih)
- Text: `#000000` (hitam)
- Smoky Gray: `#9CA3AF`, `#6B7280`, `#D1D5DB`
- Gradient: `from-gray-100 to-white`

### Components
- Button: `bg-black text-white hover:bg-gray-800`
- Shadow: `shadow-lg shadow-black/5`
- Responsive: Mobile-first design

## 📁 Struktur File

```
src/
├── app/
│   ├── components/
│   │   ├── ui/              # Shadcn UI components
│   │   ├── BeforeAfterShowcase.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── OrderForm.tsx
│   │   ├── ParticlesBackground.tsx
│   │   ├── PortfolioCarousel.tsx
│   │   └── PricingSection.tsx
│   ├── context/
│   │   ├── AuthContext.tsx  # Mock authentication
│   │   └── OrderContext.tsx # Order management
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── OrderPage.tsx
│   │   ├── PaymentPage.tsx
│   │   ├── DashboardPage.tsx
│   │   └── LoginPage.tsx
│   ├── types/
│   │   └── index.ts         # TypeScript types
│   └── App.tsx
├── styles/
│   ├── index.css
│   ├── theme.css
│   └── fonts.css
└── main.tsx
```

## 🚀 Mock Features

Aplikasi ini menggunakan mock data untuk demo:

- **Authentication**: LocalStorage-based mock auth
- **Orders**: In-memory + LocalStorage persistence
- **Payment**: Simulasi QRIS/E-Wallet
- **Admin Access**: Login dengan email yang mengandung "admin"

## 💡 Cara Menggunakan

### Demo User Flow:
1. Klik "Order Now" atau "Login"
2. Registrasi dengan email/Google (mock)
3. Buat pesanan baru di `/order`
4. Pilih kategori dan isi form
5. Simulasi pembayaran di `/payment`
6. Lihat status di `/dashboard`

### Demo Admin:
1. Login dengan email: `admin@custava.com`
2. Akses dashboard untuk melihat semua pesanan
3. Update status pesanan

## 📝 Notes

- Semua data disimpan di localStorage (non-persistent)
- Payment gateway adalah simulasi
- WhatsApp redirect menggunakan nomor demo
- Untuk production, integrate dengan:
  - Supabase/Firebase untuk database
  - Payment gateway (Midtrans, Xendit)
  - WhatsApp Business API
  - Real authentication (Firebase Auth, Supabase Auth)

## 🎯 Next Steps

Untuk membuat ini production-ready:
1. **Backend Integration**: Connect ke Supabase untuk real database
2. **Payment Gateway**: Integrate Midtrans/Xendit
3. **File Upload**: Implement image upload untuk referensi
4. **Real-time Updates**: WebSocket untuk order status
5. **Email Notifications**: Order confirmation & updates
6. **Admin Tools**: Richer dashboard dengan analytics

# Nuôi Lê Trường - Landing Page Hài Hước

Dự án Landing Page cho chương trình gây quỹ vui vẻ "Nuôi Tôi" được xây dựng bằng **React + TypeScript + Vite + Tailwind CSS**.

## 📋 Cấu Trúc Thư Mục

```
NuoiLeTruong/
├── public/
│   └── (tài nguyên công khai)
├── src/
│   ├── components/
│   │   ├── Header.tsx       (Navigation header)
│   │   ├── Hero.tsx         (Hero section)
│   │   ├── Goals.tsx        (Mục tiêu hài hước)
│   │   ├── Benefits.tsx     (Phần thưởng)
│   │   └── Footer.tsx       (Footer)
│   ├── App.tsx              (Component chính)
│   ├── main.tsx             (Entry point)
│   └── index.css            (Tailwind + custom styles)
├── index.html               (HTML template)
├── package.json             (Dependencies)
├── tsconfig.json            (TypeScript config)
├── vite.config.ts           (Vite config)
├── tailwind.config.ts       (Tailwind config)
├── postcss.config.js        (PostCSS config)
├── .gitignore
└── README.md
```

## 🎨 Các Components

| Component | Mô Tả |
|-----------|-------|
| **Header** | Navigation bar với logo, menu, nút CTA |
| **Hero** | Section hero với tiêu đề lớn, mô tả, CTA buttons, ảnh placeholder |
| **Goals** | Grid các mục tiêu hài hước (trà sữa, ngủ trưa, pizza, v.v.) + progress bar |
| **Benefits** | Grid phần thưởng cho nhà tài trợ + special offer section |
| **Footer** | Footer với brand info, links, social, newsletter signup |

## ✨ Tính Năng

- ✅ Responsive Design (mobile, tablet, desktop)
- ✅ Dark Mode Footer
- ✅ Smooth animations & transitions
- ✅ Interactive buttons & hover effects
- ✅ Progress bar cho mục tiêu quỹ
- ✅ Mobile hamburger menu
- ✅ Newsletter signup form
- ✅ Social media links
- ✅ Tailwind CSS utility classes
- ✅ TypeScript support

## 🛠️ Cài Đặt & Chạy Local

### 1. Clone hoặc vào thư mục project
```bash
cd c:\CodeJs\NuoiLeTruong
```

### 2. Cài đặt dependencies
```bash
npm install
```

### 3. Chạy development server
```bash
npm run dev
```

Trình duyệt sẽ tự động mở tại `http://localhost:5173`

### 4. Build cho production
```bash
npm run build
```

Output sẽ ở thư mục `dist/`

### 5. Preview production build
```bash
npm run preview
```

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "tailwindcss": "^3.3.5",
  "typescript": "^5.3.0",
  "vite": "^5.0.0"
}
```

## 🚀 Deploy Lên Vercel

### Cách 1: Deploy từ GitHub (Khuyên dùng)

1. **Đẩy code lên GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Nuôi Lê Trường Landing Page"
   git branch -M main
   git remote add origin https://github.com/your-username/NuoiLeTruong.git
   git push -u origin main
   ```

2. **Truy cập Vercel:**
   - Vào [vercel.com](https://vercel.com)
   - Đăng nhập bằng GitHub
   - Click "New Project"
   - Select repository `NuoiLeTruong`

3. **Configure & Deploy:**
   - Framework: **Vite**
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Click **Deploy**

4. **Sau vài phút, project sẽ live!** 🎉
   - URL sẽ giống: `https://nuoi-le-truong.vercel.app`

### Cách 2: Deploy Trực Tiếp (CLI)

```bash
# Cài đặt Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel
```

### Cách 3: Deploy từ Build Folder

```bash
# Build project
npm run build

# Có thể drag & drop thư mục 'dist' trực tiếp lên Vercel Web UI
```

## 🎯 Tùy Chỉnh

### Thay đổi màu sắc
Chỉnh sửa trong `tailwind.config.ts`:
```typescript
colors: {
  primary: "#your-color",
  secondary: "#your-color",
}
```

### Thêm nội dung
Sửa text, emoji, và mục tiêu trong từng component

### Thêm ảnh thực
Thay placeholder image trong `Hero.tsx`:
```tsx
<img src="/your-image.jpg" alt="..." className="..." />
```

## 🌐 Domain Custom (Optional)

1. Mua domain từ providers như Namecheap, GoDaddy, etc.
2. Cấu hình DNS để trỏ tới Vercel
3. Trên Vercel: Project Settings → Domains → Add custom domain

## 📱 Mobile Responsive

- Header: Hamburger menu cho mobile
- Hero: Stack vertical trên mobile
- Cards: Grid 1 cột (mobile), 2 cột (tablet), 3 cột (desktop)
- Buttons: Full width trên mobile, inline trên desktop

## 🔒 Environment Variables (Nếu cần)

Tạo file `.env.local`:
```
VITE_API_URL=your_api_url
```

Dùng trong code:
```typescript
import.meta.env.VITE_API_URL
```

## 📞 Hỗ Trợ

- Xem tài liệu Vite: [vitejs.dev](https://vitejs.dev)
- Xem tài liệu Tailwind: [tailwindcss.com](https://tailwindcss.com)
- Xem tài liệu Vercel: [vercel.com/docs](https://vercel.com/docs)

## 📝 License

MIT License - Tự do sử dụng và sửa đổi

---

**Tạo bằng ❤️, trà sữa ☕ và rất nhiều chế độ "ngủ trưa" 😴**

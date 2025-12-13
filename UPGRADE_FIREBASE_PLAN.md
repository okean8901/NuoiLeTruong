# 🔥 Nâng Cấp Firebase Plan Để Sử Dụng Storage

## ❌ Vấn Đề

Firebase Console hiển thị: **"To use Storage, you need to change your project's plan."**

Điều này có nghĩa là project của bạn đang ở **Spark plan (free)** và cần nâng cấp lên **Blaze plan (pay-as-you-go)** để sử dụng Firebase Storage.

## ✅ Giải Pháp: Nâng Cấp Lên Blaze Plan

### ⚠️ QUAN TRỌNG: Blaze Plan Vẫn Có Free Tier!

- **Blaze plan KHÔNG có nghĩa là bạn phải trả tiền ngay**
- Firebase cung cấp **free tier rất hào phóng** cho Storage
- Bạn chỉ trả tiền khi **vượt quá** free tier
- Với dự án nhỏ, bạn có thể dùng **hoàn toàn miễn phí**

### Free Tier Cho Firebase Storage:
- **5GB storage** miễn phí
- **1GB download/day** miễn phí
- **20,000 uploads/day** miễn phí

### Các Bước Nâng Cấp:

1. **Vào Firebase Console:**
   - Truy cập [Firebase Console](https://console.firebase.google.com/)
   - Chọn project `nuoi-le-truong`

2. **Nâng Cấp Plan:**
   - Click vào **"Change the project package"** (nút màu cam trong thông báo)
   - Hoặc vào **Project Settings** → **Usage and billing** → **Upgrade project**

3. **Chọn Blaze Plan:**
   - Chọn **Blaze plan (pay-as-you-go)**
   - Đọc và chấp nhận điều khoản
   - **KHÔNG CẦN** thêm thẻ tín dụng ngay (có thể thêm sau)

4. **Kích Hoạt Storage:**
   - Sau khi nâng cấp, quay lại **Storage**
   - Click **"Get started"**
   - Chọn **"Start in test mode"**
   - Chọn location (ví dụ: `asia-southeast1`)
   - Click **"Done"**

5. **Cấu Hình Storage Rules:**
   - Vào tab **"Rules"**
   - Copy và paste:
   ```javascript
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /donations/{allPaths=**} {
         allow read: if true;
         allow write: if request.resource.size < 5 * 1024 * 1024
                      && request.resource.contentType.matches('image/.*');
       }
     }
   }
   ```
   - Click **"Publish"**

6. **Test Lại:**
   - Refresh trang web (F5)
   - Thử upload ảnh lại

## 💰 Chi Phí Thực Tế

Với dự án nhỏ như landing page:
- **Storage:** Ảnh QR code ~100KB mỗi ảnh → 10,000 ảnh = 1GB (vẫn trong free tier)
- **Download:** Mỗi lần xem ảnh ~100KB → 10,000 views = 1GB (vẫn trong free tier)
- **Upload:** 20,000 uploads/day miễn phí

**Kết luận:** Với dự án này, bạn sẽ **KHÔNG phải trả tiền** vì vẫn trong free tier!

## 🎯 Giải Pháp Tạm Thời (Nếu Chưa Muốn Nâng Cấp)

Code đã được cập nhật để **tự động fallback** sang lưu ảnh dưới dạng base64 vào Firestore nếu Storage không hoạt động.

- ✅ Hoạt động ngay, không cần cấu hình
- ⚠️ Giới hạn: Ảnh phải < 700KB
- ⚠️ Hiệu năng: Có thể chậm hơn một chút với ảnh lớn

## 📝 Lưu Ý

- Nâng cấp lên Blaze plan **KHÔNG có nghĩa là bạn phải trả tiền**
- Bạn chỉ trả tiền khi vượt quá free tier
- Có thể theo dõi usage trong Firebase Console → Usage and billing
- Có thể set budget alerts để cảnh báo khi gần hết free tier


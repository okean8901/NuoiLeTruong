import { useState, useEffect } from 'react';
import { collection, addDoc, query, orderBy, onSnapshot, Timestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase/config';

interface Donation {
  id: string;
  image: string; // URL từ Firebase Storage
  comment: string;
  timestamp: number;
  donorName: string;
}

export default function DonorsWall() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [comment, setComment] = useState('');
  const [donorName, setDonorName] = useState('');
  const [showThankYou, setShowThankYou] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  // Kiểm tra localStorage để xem có nên skip Storage không
  // Mặc định = true vì Storage chưa được bật (cần Blaze plan)
  const [useBase64Only, setUseBase64Only] = useState(() => {
    const stored = localStorage.getItem('useBase64Only');
    // Nếu chưa có trong localStorage, mặc định dùng base64 (vì Storage chưa được bật)
    const defaultValue = stored === null ? true : stored === 'true';
    console.log('🔧 Initial useBase64Only:', defaultValue, '(from localStorage:', stored, ')');
    return defaultValue;
  });

  // Load donations from Firestore on mount
  useEffect(() => {
    const q = query(collection(db, 'donations'), orderBy('timestamp', 'desc'));
    
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const donationsData: Donation[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          donationsData.push({
            id: doc.id,
            image: data.image,
            comment: data.comment,
            timestamp: data.timestamp?.toMillis() || data.timestamp || Date.now(),
            donorName: data.donorName || 'Người tốt bụng',
          });
        });
        setDonations(donationsData);
        setLoading(false);
      },
      (error) => {
        console.error('Error loading donations:', error);
        setError('Không thể tải donations. Vui lòng thử lại sau.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Handle image upload
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Vui lòng chọn file ảnh!');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Kích thước ảnh không được vượt quá 5MB!');
        return;
      }

      setSelectedFile(file);
      setError(null);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPreviewImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!selectedFile) {
      setError('Vui lòng chọn ảnh!');
      return;
    }

    if (!comment.trim()) {
      setError('Vui lòng nhập bình luận!');
      return;
    }

    setIsSubmitting(true);

    // Timeout để tránh treo mãi (60 giây cho Firestore write với base64)
    const timeoutId = setTimeout(() => {
      setIsSubmitting(false);
      setError('Lưu dữ liệu mất quá nhiều thời gian. Vui lòng kiểm tra:\n1. Firestore đã được bật chưa?\n2. Firestore Rules đã đúng chưa?\n3. Kết nối internet có ổn định không?\n\nMở Console (F12) để xem chi tiết lỗi.');
    }, 60000);

    try {
      console.log('🚀 Starting upload...');
      console.log('File:', selectedFile.name, 'Size:', (selectedFile.size / 1024 / 1024).toFixed(2), 'MB');
      
      let imageUrl: string;
      
      // Kiểm tra useBase64Only flag
      console.log('🔍 useBase64Only flag:', useBase64Only);
      console.log('🔍 previewImage exists:', !!previewImage);
      
      // Nếu useBase64Only = true hoặc không có previewImage, skip Storage
      if (useBase64Only || !previewImage) {
        console.log('📦 Using base64 mode (Storage disabled or no preview)');
        if (!previewImage) {
          throw new Error('Không có ảnh để upload. Vui lòng chọn ảnh lại.');
        }
        const base64Size = (previewImage.length * 3) / 4 / 1024;
        if (base64Size > 900) {
          throw new Error('Ảnh quá lớn để lưu. Vui lòng chọn ảnh nhỏ hơn (< 700KB).');
        }
        imageUrl = previewImage;
        console.log('✅ Using base64 (size:', base64Size.toFixed(2), 'KB)');
        console.log('✅ Skipping Storage upload - using base64 directly');
      } else {
        console.log('⚠️ Attempting Storage upload (useBase64Only = false)');
        // Thử upload lên Firebase Storage trước (với timeout)
        try {
        // 1. Upload image to Firebase Storage với timeout 10 giây
        const imageName = `donations/${Date.now()}_${selectedFile.name}`;
        console.log('📤 Attempting Storage upload:', imageName);
        const storageRef = ref(storage, imageName);
        
        console.log('⏳ Uploading bytes...');
        
        // Thêm timeout cho Storage upload
        const uploadPromise = uploadBytes(storageRef, selectedFile);
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Storage upload timeout')), 10000)
        );
        
        await Promise.race([uploadPromise, timeoutPromise]);
        console.log('✅ Upload to Storage successful!');
        
        // 2. Get download URL
        console.log('🔗 Getting download URL...');
        imageUrl = await getDownloadURL(storageRef);
        console.log('✅ Image URL from Storage:', imageUrl);
      } catch (storageError: any) {
        // Bắt mọi lỗi từ Storage (CORS, timeout, network, etc.)
        console.warn('⚠️ Storage upload failed, using base64 fallback');
        console.warn('Error details:', {
          code: storageError?.code,
          message: storageError?.message,
          name: storageError?.name
        });
        
        // Fallback: Lưu ảnh dưới dạng base64 vào Firestore
        if (previewImage) {
          // Kiểm tra kích thước base64 (Firestore limit ~1MB)
          const base64Size = (previewImage.length * 3) / 4 / 1024; // Approximate size in KB
          if (base64Size > 900) { // Leave some margin
            throw new Error('Ảnh quá lớn để lưu. Vui lòng chọn ảnh nhỏ hơn (< 700KB).');
          }
          imageUrl = previewImage;
          console.log('✅ Using base64 fallback (size:', base64Size.toFixed(2), 'KB)');
          console.log('ℹ️ Lưu ý: Đang dùng base64 thay vì Storage. Ảnh sẽ được lưu trực tiếp vào Firestore.');
          // Tự động enable base64-only mode cho lần sau để tránh thử Storage lại
          setUseBase64Only(true);
          localStorage.setItem('useBase64Only', 'true');
          console.log('💾 Đã lưu preference: Sử dụng base64 mode cho các lần upload sau');
        } else {
          // Nếu không có previewImage, throw error gốc
          console.error('❌ No preview image available for fallback');
          throw new Error('Không thể upload ảnh. Vui lòng thử lại hoặc chọn ảnh khác.');
        }
      }
      }

      // 3. Save donation data to Firestore
      console.log('💾 Saving to Firestore...');
      console.log('📊 Data size:', {
        imageLength: imageUrl.length,
        imageSizeKB: (imageUrl.length * 3 / 4 / 1024).toFixed(2),
        commentLength: comment.trim().length,
        donorNameLength: (donorName.trim() || 'Người tốt bụng').length
      });
      
      try {
        await addDoc(collection(db, 'donations'), {
          image: imageUrl,
          comment: comment.trim(),
          timestamp: Timestamp.now(),
          donorName: donorName.trim() || 'Người tốt bụng',
        });
        console.log('✅ Saved to Firestore successfully!');
      } catch (firestoreError: any) {
        console.error('❌ Firestore error:', firestoreError);
        console.error('Error code:', firestoreError?.code);
        console.error('Error message:', firestoreError?.message);
        throw firestoreError;
      }
      
      clearTimeout(timeoutId);

      // Reset form
      setPreviewImage(null);
      setSelectedFile(null);
      setComment('');
      setDonorName('');
      const fileInput = document.getElementById('donation-image') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

      // Show thank you popup
      setShowThankYou(true);
    } catch (error: any) {
      console.error('Error submitting donation:', error);
      console.error('Error code:', error?.code);
      console.error('Error message:', error?.message);
      
      // Hiển thị lỗi chi tiết hơn
      let errorMessage = 'Có lỗi xảy ra khi gửi donation. ';
      
      // Kiểm tra CORS error (nhưng fallback đã được xử lý ở trên)
      if (error?.message?.includes('CORS') || error?.message?.includes('preflight')) {
        // Nếu đến đây có nghĩa là cả fallback cũng fail, hoặc ảnh quá lớn
        if (error?.message?.includes('quá lớn')) {
          errorMessage = error.message; // Giữ nguyên message về kích thước
        } else {
          errorMessage = '❌ Lỗi khi lưu ảnh. ';
          errorMessage += 'Code đã tự động thử dùng base64 nhưng vẫn gặp lỗi. ';
          errorMessage += 'Vui lòng thử lại hoặc chọn ảnh nhỏ hơn (< 700KB).';
        }
      } else if (error?.code === 'permission-denied') {
        errorMessage = '❌ LỖI PERMISSION: Firestore Rules chưa đúng. ';
        errorMessage += 'Vui lòng:\n1. Vào Firebase Console → Firestore Database\n2. Vào tab "Rules"\n3. Đảm bảo có:\n';
        errorMessage += '   match /donations/{donationId} {\n';
        errorMessage += '     allow read: if true;\n';
        errorMessage += '     allow create: if true;\n';
        errorMessage += '   }\n';
        errorMessage += '4. Click "Publish"';
      } else if (error?.code === 'unavailable' || error?.code === 'deadline-exceeded') {
        errorMessage = '❌ LỖI KẾT NỐI: Firestore không khả dụng hoặc timeout. ';
        errorMessage += 'Vui lòng:\n1. Kiểm tra Firestore đã được bật chưa (Firebase Console → Firestore Database)\n';
        errorMessage += '2. Kiểm tra kết nối internet\n3. Thử lại sau vài giây';
      } else if (error?.code === 'failed-precondition') {
        errorMessage = '❌ LỖI: Firestore chưa được bật. ';
        errorMessage += 'Vui lòng vào Firebase Console → Firestore Database → "Create database"';
      } else if (error?.code === 'storage/unauthorized') {
        errorMessage += 'Lỗi: Storage chưa được cấu hình đúng. Vui lòng kiểm tra Firebase Storage Rules.';
      } else if (error?.code === 'storage/object-not-found') {
        errorMessage += 'Lỗi: Storage bucket không tìm thấy. Vui lòng kiểm tra Firebase Storage đã được bật chưa.';
      } else if (error?.message) {
        errorMessage += `Chi tiết: ${error.message}`;
      } else {
        errorMessage += 'Vui lòng mở Console (F12) để xem chi tiết lỗi.';
      }
      
      setError(errorMessage);
      clearTimeout(timeoutId);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="donors-wall" className="py-16 px-4 bg-gradient-to-br from-purple-50 via-pink-50 to-red-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            💝 BỨC TƯỜNG CẢM ƠN
          </h2>
          <p className="text-lg text-gray-600">
            Chia sẻ khoảnh khắc và lời nhắn của bạn sau khi donate
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-6">
            <div className="bg-red-50 border-2 border-red-300 text-red-700 px-6 py-4 rounded-lg shadow-md">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div className="flex-1">
                  <p className="font-semibold mb-2">Có lỗi xảy ra:</p>
                  <div className="text-sm whitespace-pre-line leading-relaxed">{error}</div>
                  {error.includes('CORS') && (
                    <div className="mt-4 p-3 bg-white rounded border border-red-200">
                      <p className="font-semibold text-xs mb-2">📋 Hoặc xem hướng dẫn chi tiết trong file:</p>
                      <code className="text-xs text-gray-600">FIX_CORS_ERROR.md</code>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Form Section */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              📸 Chia sẻ của bạn
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Donor Name (Optional) */}
              <div>
                <label htmlFor="donor-name" className="block text-sm font-medium text-gray-700 mb-2">
                  Tên của bạn (tùy chọn)
                </label>
                <input
                  type="text"
                  id="donor-name"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Để trống nếu muốn ẩn danh"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label htmlFor="donation-image" className="block text-sm font-medium text-gray-700 mb-2">
                  Ảnh chứng minh donate <span className="text-red-500">*</span>
                </label>
                <div className="space-y-4">
                  <input
                    type="file"
                    id="donation-image"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  {previewImage && (
                    <div className="relative">
                      <img
                        src={previewImage}
                        alt="Preview"
                        className="w-full max-h-64 object-contain rounded-lg border border-gray-300"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewImage(null);
                          const fileInput = document.getElementById('donation-image') as HTMLInputElement;
                          if (fileInput) fileInput.value = '';
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition"
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Hỗ trợ: JPG, PNG, GIF (tối đa 5MB)
                </p>
              </div>

              {/* Comment */}
              <div>
                <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
                  Lời nhắn của bạn <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Chia sẻ suy nghĩ, lời chúc, hoặc bất kỳ điều gì bạn muốn nói..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || !previewImage || !comment.trim()}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-6 rounded-lg hover:from-green-600 hover:to-emerald-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    Đang gửi...
                  </>
                ) : (
                  <>
                    💌 Gửi lời cảm ơn
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Donations Display */}
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
              <p className="text-xl text-gray-500">
                Đang tải donations... ⏳
              </p>
            </div>
          ) : donations.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
              <p className="text-xl text-gray-500">
                Chưa có ai chia sẻ. Hãy là người đầu tiên! 🎉
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {donations.map((donation) => (
                <div
                  key={donation.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="relative">
                    <img
                      src={donation.image}
                      alt={`Donation from ${donation.donorName}`}
                      className="w-full h-48 object-cover cursor-pointer"
                      onClick={() => setSelectedImage(donation.image)}
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">🙏</span>
                      <h4 className="font-bold text-gray-900">
                        {donation.donorName}
                      </h4>
                    </div>
                    <p className="text-gray-700 text-sm mb-3 line-clamp-3">
                      {donation.comment}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(donation.timestamp).toLocaleDateString('vi-VN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl max-w-4xl w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition z-10"
            >
              ✕
            </button>
            <img
              src={selectedImage}
              alt="Donation Image"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Thank You Popup */}
      {showThankYou && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowThankYou(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowThankYou(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
            >
              ✕
            </button>
            
            <div className="mb-6">
              <div className="text-6xl mb-4">🙏</div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Cảm ơn bạn rất nhiều!
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Lời nhắn và ảnh của bạn đã được gửi thành công. 
                Lê Trường vô cùng biết ơn sự hỗ trợ và tấm lòng của bạn. 
                Mọi đóng góp, dù lớn hay nhỏ, đều có ý nghĩa rất lớn với tôi.
              </p>
            </div>
            
            <div className="space-y-3">
              <p className="text-base text-gray-600">
                💝 Chúc bạn luôn may mắn và hạnh phúc!
              </p>
              <button
                onClick={() => setShowThankYou(false)}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-6 rounded-lg hover:from-green-600 hover:to-emerald-700 transition duration-200"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


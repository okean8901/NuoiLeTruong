import { useState } from 'react';

export default function Hero() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const downloadImage = (imageSrc: string, bankName: string) => {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = `${bankName}-QR-Code.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="py-16 md:py-32 px-4">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8 animate-fade-in-up">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900 mb-4">
              Dự án <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">Nuôi Lê Trường</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-semibold mb-6">
              Hỗ trợ tài chính cho một dự án có ý nghĩa
            </p>
          </div>

          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Chúng tôi đang thực hiện một dự án đặc biệt và cần sự hỗ trợ từ cộng đồng. Mọi đóng góp của bạn sẽ giúp chúng tôi tiến bước và đạt được mục tiêu.
          </p>

          <p className="text-base md:text-lg text-gray-600">
            Cảm ơn bạn đã quan tâm và hỗ trợ dự án của chúng tôi.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-4">
            <a href="#donate" className="btn-primary inline-block text-center">
              Góp tiền ngay
            </a>
            <a href="#why-support" className="btn-secondary inline-block text-center">
              Tìm hiểu thêm
            </a>
          </div>
        </div>

        {/* QR Codes */}
        <div className="flex justify-center items-center">
          <div className="grid grid-cols-2 gap-6">
            {/* OCB QR */}
            <div className="text-center">
              <img 
                src="/image-1765508445001.png" 
                alt="OCB Bank QR Code" 
                className="w-48 h-48 md:w-56 md:h-56 rounded-xl shadow-lg object-cover cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => setSelectedImage('/image-1765508445001.png')}
              />
              <p className="text-sm font-semibold text-gray-700 mt-3">Ngân hàng OCB</p>
            </div>
            
            {/* Vietcombank QR */}
            <div className="text-center">
              <img 
                src="/image-1765508459511.png" 
                alt="Vietcombank QR Code" 
                className="w-48 h-48 md:w-56 md:h-56 rounded-xl shadow-lg object-cover cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => setSelectedImage('/image-1765508459511.png')}
              />
              <p className="text-sm font-semibold text-gray-700 mt-3">Ngân hàng Vietcombank</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal hiển thị ảnh phóng to */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="bg-white rounded-lg shadow-2xl max-w-2xl w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Nút đóng */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition"
            >
              ✕
            </button>

            {/* Ảnh phóng to */}
            <img 
              src={selectedImage} 
              alt="QR Code Enlarged" 
              className="w-full h-auto rounded-t-lg"
            />

            {/* Nút tải xuống */}
            <div className="p-6 bg-white rounded-b-lg flex gap-4">
              <button
                onClick={() => {
                  const bankName = selectedImage.includes('1765508445001') ? 'OCB' : 'Vietcombank';
                  downloadImage(selectedImage, bankName);
                }}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2"
              >
                ⬇️ Tải ảnh xuống
              </button>
              <button
                onClick={() => setSelectedImage(null)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-4 rounded-lg transition duration-200"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

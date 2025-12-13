import { useState } from 'react';

export default function DonateQR() {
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
    <section id="donate" className="py-16 px-4 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            💳 DONATE NGAY ĐI, NẾU BẠN ĐANG CƯỜI!
          </h2>
          <p className="text-lg text-gray-600">
            Quét mã QR bên dưới để nuôi tôi
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* OCB QR */}
          <div className="flex flex-col items-center">
            <img 
              src="/image-1765508445001.png" 
              alt="OCB Bank QR Code - Pham Le Truong" 
              className="w-48 h-48 md:w-56 md:h-56 rounded-lg shadow-lg object-cover mb-4 cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => setSelectedImage('/image-1765508445001.png')}
            />
            <h3 className="text-lg font-bold text-gray-900">Ngân Hàng OCB</h3>
            <p className="text-sm text-gray-600 text-center">
              <span className="block font-semibold">Phạm Lê Trường</span>
              <span className="block">0823369604</span>
            </p>
          </div>

          {/* Vietcombank QR */}
          <div className="flex flex-col items-center">
            <img 
              src="/image-1765508459511.png" 
              alt="Vietcombank QR Code - Pham Le Truong" 
              className="w-48 h-48 md:w-56 md:h-56 rounded-lg shadow-lg object-cover mb-4 cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => setSelectedImage('/image-1765508459511.png')}
            />
            <h3 className="text-lg font-bold text-gray-900">Ngân Hàng Vietcombank</h3>
            <p className="text-sm text-gray-600 text-center">
              <span className="block font-semibold">Phạm Lê Trường</span>
              <span className="block">ORG0052100073273801</span>
            </p>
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

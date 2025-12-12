export default function Hero() {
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
                className="w-48 h-48 md:w-56 md:h-56 rounded-xl shadow-lg object-cover"
              />
              <p className="text-sm font-semibold text-gray-700 mt-3">Ngân hàng OCB</p>
            </div>
            
            {/* Vietcombank QR */}
            <div className="text-center">
              <img 
                src="/image-1765508459511.png" 
                alt="Vietcombank QR Code" 
                className="w-48 h-48 md:w-56 md:h-56 rounded-xl shadow-lg object-cover"
              />
              <p className="text-sm font-semibold text-gray-700 mt-3">Ngân hàng Vietcombank</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

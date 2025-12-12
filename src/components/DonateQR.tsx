export default function DonateQR() {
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
              className="w-48 h-48 md:w-56 md:h-56 rounded-lg shadow-lg object-cover mb-4"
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
              className="w-48 h-48 md:w-56 md:h-56 rounded-lg shadow-lg object-cover mb-4"
            />
            <h3 className="text-lg font-bold text-gray-900">Ngân Hàng Vietcombank</h3>
            <p className="text-sm text-gray-600 text-center">
              <span className="block font-semibold">Phạm Lê Trường</span>
              <span className="block">ORG0052100073273801</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

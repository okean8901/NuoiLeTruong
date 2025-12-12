export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="font-bold text-xl">Nuôi Lê Trường</div>
            </div>
            <p className="text-gray-400">
              Dự án có mục tiêu rõ ràng, xây dựng cộng đồng hỗ trợ và phát triển bền vững.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Liên kết</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#goals" className="hover:text-white transition-colors">
                  Mục tiêu
                </a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-white transition-colors">
                  Phần thưởng
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Về chúng tôi
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-lg mb-4">Theo dõi</h4>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                title="Facebook"
              >
                f
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
                title="Instagram"
              >
                📷
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-black transition-colors"
                title="TikTok"
              >
                🎵
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                title="YouTube"
              >
                🎥
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-4">Nhận tin tức</h4>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Email của bạn"
                className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                Đăng ký
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>
            &copy; {currentYear} Dự án Nuôi Tôi. Tất cả các quyền được bảo lưu.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Điều khoản sử dụng
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Chính sách riêng tư
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Liên hệ hỗ trợ
            </a>
          </div>
        </div>

        {/* Fun Message */}
        <div className="mt-8 text-center text-gray-500">
          <p>
            © {currentYear} Dự án Nuôi Lê Trường. Mọi quyền được bảo lưu.
          </p>
        </div>
      </div>
    </footer>
  )
}

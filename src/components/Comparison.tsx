export default function Comparison() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="container mx-auto">
        <h2 className="section-title">So Sánh Với "Người Khác"</h2>
        <p className="section-subtitle">
          Tôi khác biệt ở chỗ tôi thực sự minh bạch
        </p>

        <div className="max-w-3xl mx-auto">
          <div className="card bg-red-50 border-2 border-red-200">
            <h3 className="text-2xl font-bold text-red-700 mb-6">
              ❌ Người Khác
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-xl mt-1">✗</span>
                <span>Sao kê sau 3 năm (hoặc không bao giờ)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl mt-1">✗</span>
                <span>File Excel blur mờ như ảnh ma</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl mt-1">✗</span>
                <span>Số liệu "làm tròn" theo kiểu 1 + 1 = 3</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl mt-1">✗</span>
                <span>Block người hỏi nhanh như chớp</span>
              </li>
            </ul>
          </div>

          <div className="text-center my-8">
            <p className="text-xl font-bold text-gray-900">
              VS
            </p>
          </div>

          <div className="card bg-green-50 border-2 border-green-200">
            <h3 className="text-2xl font-bold text-green-700 mb-6">
              ✅ Tôi (Lê Trường)
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-xl mt-1">✓</span>
                <span>Sao kê hàng ngày lúc 6h sáng</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl mt-1">✓</span>
                <span>File Excel rõ ràng, dễ đọc, có ảnh hóa đơn</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl mt-1">✓</span>
                <span>Đúng số tiền, không làm tròn, không chênh lệch</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl mt-1">✓</span>
                <span>Trả lời mọi câu hỏi, 24/7, không block ai</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

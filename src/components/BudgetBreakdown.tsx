export default function BudgetBreakdown() {
  const budget = [
    { percentage: 40, label: 'Ăn uống', description: 'Cơm, mì tôm, trứng, rau. KHÔNG có tôm hùm!' },
    { percentage: 20, label: 'Điện nước internet', description: 'Để sao kê cho anh chị' },
    { percentage: 15, label: 'Thuê nhà', description: 'Phòng trọ 15m², không phải penthouse' },
    { percentage: 10, label: 'Y tế', description: 'Thuốc cảm, vitamin C, khẩu trang' },
    { percentage: 10, label: 'Học tập', description: 'Sách, khóa học online để sao kê tốt hơn' },
    { percentage: 5, label: 'Giải trí', description: 'Youtube miễn phí thôi, không Netflix!' }
  ]

  const colors = [
    'from-blue-500 to-blue-600',
    'from-green-500 to-green-600',
    'from-purple-500 to-purple-600',
    'from-red-500 to-red-600',
    'from-yellow-500 to-yellow-600',
    'from-pink-500 to-pink-600'
  ]

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="section-title">Tôi Sẽ Dùng Tiền Vào Đâu?</h2>
        <p className="section-subtitle">
          Phân bổ ngân sách hàng tháng của tôi
        </p>

        <div className="max-w-4xl mx-auto">
          {/* Budget Breakdown */}
          <div className="space-y-4 mb-12">
            {budget.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-gray-900">{item.label}</h3>
                  <span className="text-lg font-bold text-green-600">{item.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-8">
                  <div
                    className={`bg-gradient-to-r ${colors[index]} h-8 rounded-full flex items-center justify-end pr-3 text-white font-semibold`}
                    style={{ width: `${item.percentage}%` }}
                  >
                    {item.percentage > 10 && `${item.percentage}%`}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-1">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6 text-center">
            <p className="text-gray-700 font-semibold mb-2">Tổng cộng</p>
            <p className="text-4xl font-bold text-green-600">100%</p>
          </div>
        </div>
      </div>
    </section>
  )
}

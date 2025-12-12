export default function Goals() {
  const goals = [
    {
      emoji: '💻',
      title: 'Nâng cấp công nghệ',
      description: 'Đầu tư vào những công cụ và thiết bị cần thiết để cải thiện năng suất công việc.',
      target: 'Mục tiêu: 5,000,000 VNĐ'
    },
    {
      emoji: '📚',
      title: 'Đào tạo và phát triển',
      description: 'Tham gia các khóa học, workshop để nâng cao kỹ năng chuyên môn.',
      target: 'Mục tiêu: 3,000,000 VNĐ'
    },
    {
      emoji: '🏢',
      title: 'Mở rộng không gian làm việc',
      description: 'Nâng cấp văn phòng, mua đồ dùng làm việc chất lượng cao hơn.',
      target: 'Mục tiêu: 10,000,000 VNĐ'
    },
    {
      emoji: '🌟',
      title: 'Cải thiện chất lượng dịch vụ',
      description: 'Đầu tư vào việc cung cấp dịch vụ tốt hơn cho khách hàng.',
      target: 'Mục tiêu: 8,000,000 VNĐ'
    },
    {
      emoji: '🤝',
      title: 'Xây dựng đội ngũ',
      description: 'Tuyển dụng và đào tạo nhân viên tài năng để phát triển dự án.',
      target: 'Mục tiêu: 15,000,000 VNĐ'
    },
    {
      emoji: '🎯',
      title: 'Tiếp thị và quảng bá',
      description: 'Tăng cường hoạt động quảng bá để tiếp cận nhiều người hơn.',
      target: 'Mục tiêu: 6,000,000 VNĐ'
    }
  ]

  return (
    <section id="goals" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="section-title">Mục tiêu của dự án</h2>
        <p className="section-subtitle">
          Chúng tôi tập trung vào những mục tiêu cụ thể để phát triển bền vững
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {goals.map((goal, index) => (
            <div
              key={index}
              className="card group hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-6xl mb-4 group-hover:scale-125 transition-transform">
                {goal.emoji}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {goal.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {goal.description}
              </p>
              <div className="pt-4 border-t border-gray-200 text-sm font-semibold text-green-600">
                {goal.target}
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-16 bg-gray-100 rounded-2xl p-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl font-bold text-gray-900">Tiến độ chung</h3>
            <span className="text-3xl font-bold text-green-600">47,000,000 / 47,000,000 VNĐ</span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-6">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 h-6 rounded-full w-full"></div>
          </div>
          <p className="text-center text-green-600 font-bold mt-4 text-lg">
            Tổng mục tiêu quỹ đã được đặt ra cho dự án
          </p>
        </div>
      </div>
    </section>
  )
}

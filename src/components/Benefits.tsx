export default function Benefits() {
  const benefits = [
    {
      emoji: '😓',
      title: 'Gánh nặng công việc',
      description: 'Lê Trường đang làm việc rất vất vả với mức lương chỉ vừa đủ qua ngày, cần hỗ trợ để giảm áp lực tài chính'
    },
    {
      emoji: '💰',
      title: 'Chi phí sinh hoạt cao',
      description: 'Tiền thuê nhà, điện nước, thực phẩm ngày càng đắt đỏ khiến anh ta khó cân bằng chi tiêu'
    },
    {
      emoji: '🎓',
      title: 'Mong muốn học hỏi',
      description: 'Lê Trường muốn nâng cao kỹ năng nhưng không có điều kiện tài chính để tham gia các khóa học'
    },
    {
      emoji: '✨',
      title: 'Có ước mơ và hoài bão',
      description: 'Anh ấy có những dự định tốt đẹp nhưng cần sự giúp đỡ từ cộng đồng để thực hiện'
    },
    {
      emoji: '⚡',
      title: 'Tinh thần kiên cường',
      description: 'Mặc dù khó khăn nhưng Lê Trường vẫn luôn cố gắng và không bao giờ từ bỏ ước mơ của mình'
    },
    {
      emoji: '🙏',
      title: 'Xứng đáng được giúp đỡ',
      description: 'Lê Trường là một người tốt, chăm chỉ và xứng đáng nhận được sự hỗ trợ từ xã hội'
    }
  ]

  return (
    <section id="why-support" className="py-20 px-4 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto">
        <h2 className="section-title">Vì sao nên hỗ trợ Lê Trường</h2>
        <p className="section-subtitle">
          Nhà tài trợ sẽ nhận được những lợi ích độc quyền từ chúng tôi
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="card transform hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-4">{benefit.emoji}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Special Offer */}
        <div className="mt-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Cùng nhau giúp Lê Trường
          </h3>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Mỗi khoản hỗ trợ từ bạn đều có ý nghĩa to lớn. Dù là số tiền nhỏ hay lớn, chúng ta cùng nhau tạo nên một cộng đồng yêu thương.
          </p>
          <button className="bg-white text-green-600 font-bold px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-lg">
            Hỗ trợ ngay
          </button>
        </div>
      </div>
    </section>
  )
}

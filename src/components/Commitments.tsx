export default function Commitments() {
  const commitments = [
    {
      title: 'Sao kê mỗi ngày',
      description: 'Cập nhật lúc 6h sáng, đều như vắt tranh! (Kể cả Chủ Nhật & Lễ)'
    },
    {
      title: 'Không giấu giếm',
      description: 'Từ tô phở 50k đến hộp sữa chua 8k đều được ghi chép tỉ mỉ!'
    },
    {
      title: 'Có hóa đơn chứng từ',
      description: 'Chụp hình bill, quét mã vạch, lưu biên lai đầy đủ!'
    },
    {
      title: 'Video unboxing',
      description: 'Mở từng gói mì tôm live trên Facebook cho anh chị xem!'
    },
    {
      title: 'Hotline 24/7',
      description: 'Gọi hỏi tôi ăn gì bất cứ lúc nào, kể cả 3h sáng!'
    },
    {
      title: 'Không block',
      description: 'Hỏi khó đến mấy cũng trả lời, không "đã xem" rồi im lặng!'
    }
  ]

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="section-title">Cam Kết Vàng Của Tôi</h2>
        <p className="section-subtitle">
          Tôi sẽ minh bạch 100% trong việc sử dụng tiền từ bạn
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {commitments.map((item, index) => (
            <div key={index} className="card">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

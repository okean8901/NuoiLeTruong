export default function Disclaimer() {
  return (
    <section className="py-12 px-4 bg-gray-100">
      <div className="container mx-auto max-w-3xl">
        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-8">
          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0">⚠️</div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">DISCLAIMER</h3>
              <p className="text-gray-700 leading-relaxed">
                Đây là trang web mang tính chất <span className="font-bold">HÀI HƯỚC</span>. Mọi nội dung đều mang tính <span className="font-bold">giải trí</span>, không nhằm mục đích xúc phạm hay chỉ trích bất kỳ cá nhân/tổ chức nào.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

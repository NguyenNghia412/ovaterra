import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";

export default function Page2() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header />

      {/* First Section - Story Content */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-start">
          {/* Left - Image */}
          <div className="flex justify-center">
            <Image
              src="/story-image-1.jpg"
              alt="Woman exercising"
              width={460}
              height={600}
              className="object-cover"
            />
          </div>

          {/* Right - Text Content */}
          <div className="space-y-6 text-black">
            <h1 className="text-3xl font-bold text-black mb-6">
              Câu chuyện về Ovaterra
            </h1>
            <p className="leading-relaxed">
              Câu chuyện bắt đầu từ năm 2011, khi Bác sĩ{" "}
              <strong>Dr. Gleicher</strong> tại{" "}
              <strong>CHR (Trung tâm sinh sản và con người)</strong>, nhận thấy
              kết quả khả quan từ việc áp dụng <strong>DHEA</strong> hiệu quả
              trong việc nâng cao sức khỏe sinh lý của phụ nữ. Sự phát hiện này
              đã thúc đẩy <strong>Dr. Gleicher</strong> tiến hành nghiên cứu sâu
              rộng về <strong>DHEA</strong> và khả năng sinh lý và sinh sản. Kết
              quả là việc phát triển công thức <strong>DHEA</strong> chuyên biệt
              và được cấp bằng sáng chế mang tên Fertinatal®{" "}
              <strong>DHEA</strong>. Với sứ mệnh mang những sản phẩm bổ sung
              được chứng minh làm sáng này— bao gồm <strong>Fertinatal®</strong>{" "}
              cùng các vitamin tiền sản và chất chống oxy hóa khác—đến với đông
              đảo phụ nữ hơn, <strong>Dr. Gleicher</strong> đã dồng sáng lập{" "}
              <strong>Ovaterra.</strong> Thương hiệu cam kết cung cấp các giải
              pháp hỗ trợ sinh lý chất lượng, dựa trên cơ sở nghiên cứu tiên
              tiến.
            </p>
          </div>
        </div>
        </div>
      </section>

      {/* Second Section - Natural Ingredients */}
      <section className="py-16" style={{ backgroundColor: '#f0edff' }}>
        <div className="mx-auto max-w-7xl px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-start">
            {/* Left - Text Content */}
            <div className="space-y-6 text-black">
              <h2 className="text-3xl font-bold text-black mb-6">
                Chất lượng sản phẩm
              </h2>
              <p className="leading-relaxed">
                <strong>Ovaterra</strong> sử dụng nguyên liệu là các thành phần{" "}
                <strong>tự nhiên</strong>. Từng bước trong chuỗi cung ứng của
                chúng tôi – từ thành phần, đối tác sản xuất, đến đóng gói và lưu
                trữ, đến vận chuyển – đều đạt mức{" "}
                <strong>chất lượng và an toàn cao nhất.</strong>
              </p>
              <p className="leading-relaxed">
                Tất cả các sản phẩm đều làm từ thực vật, không chứa gluten,
                không biến đổi gen, không chứa các loại hạt, không chứa phẩm
                màu, hương liệu, chất làm ngọt hay chất bảo quản.
              </p>
            </div>

            {/* Right - Image */}
            <div className="flex justify-center">
              <Image
                src="/story-image-2.jpg"
                alt="Natural ingredients dropper"
                width={460}
                height={460}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-between bg-black px-8 py-4 text-xs text-white">
        <div className="flex gap-6">
          <Link href="#" className="hover:text-gray-300 transition-colors">
            Terms & Support
          </Link>
          <Link href="#" className="hover:text-gray-300 transition-colors">
            Privacy Policy
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <span>Designed with</span>
          <span className="font-semibold">Canva</span>
        </div>
      </footer>
    </div>
  );
}

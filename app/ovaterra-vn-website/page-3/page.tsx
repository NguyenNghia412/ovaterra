import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";

export default function Page3() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header />

      {/* Product Section 1 - FERTINATAL DHEA */}
      <section className="py-12" style={{ backgroundColor: '#f0edff' }}>
        <div className="mx-auto max-w-7xl px-8">
          <h2 className="text-3xl font-bold text-black text-center mb-8">
            FERTINATAL® DHEA
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Product Image */}
            <div className="flex flex-col items-center">
              <Image
                src="/fertinatal.png"
                alt="Fertinatal DHEA"
                width={200}
                height={300}
                className="object-contain mb-4"
              />
              <p className="text-sm text-gray-600 mb-2">DHEA</p>
              <p className="text-xs text-gray-500">Dehydroepiandrosterone</p>
              {/* DHEA Molecular Structure */}
              <svg viewBox="0 0 200 150" className="w-40 h-32 mt-4">
                <text x="20" y="30" fontSize="10" fill="#333">H₃C</text>
                <line x1="40" y1="28" x2="60" y2="45" stroke="#333" strokeWidth="1"/>
                <line x1="60" y1="45" x2="60" y2="75" stroke="#333" strokeWidth="1"/>
                <line x1="60" y1="75" x2="40" y2="95" stroke="#333" strokeWidth="1"/>
                <line x1="40" y1="95" x2="60" y2="115" stroke="#333" strokeWidth="1"/>
                <text x="65" y="120" fontSize="10" fill="#333">O</text>
                <line x1="60" y1="45" x2="90" y2="45" stroke="#333" strokeWidth="1"/>
                <line x1="90" y1="45" x2="110" y2="65" stroke="#333" strokeWidth="1"/>
                <line x1="110" y1="65" x2="90" y2="85" stroke="#333" strokeWidth="1"/>
                <line x1="90" y1="85" x2="60" y2="75" stroke="#333" strokeWidth="1"/>
                <line x1="110" y1="65" x2="140" y2="65" stroke="#333" strokeWidth="1"/>
                <line x1="140" y1="65" x2="160" y2="85" stroke="#333" strokeWidth="1"/>
                <text x="165" y="90" fontSize="10" fill="#333">OH</text>
                <text x="100" y="30" fontSize="10" fill="#333">H</text>
                <text x="130" y="50" fontSize="10" fill="#333">H</text>
                <text x="75" y="100" fontSize="10" fill="#333">H</text>
              </svg>
            </div>

            {/* Middle Column - Description */}
            <div className="text-sm text-gray-700">
              <h3 className="font-bold text-lg mb-4">Về Fertinatal và DHEA</h3>
              <p className="mb-4">
                Fertinatal® là thực phẩm bổ sung DHEA đã được cấp bằng sáng chế, hỗ trợ sức khỏe
                sinh sản, buồng trứng, trứ còng như chỉ giảm. S thành phần tỉm nhất, viên nang
                Fertinatal® DHEA 25 mg được thiết kế để hỗ trợ sức khỏe sinh lý của phụ nữ và nam giới.
              </p>
              <p className="mb-4">
                Thực phẩm bổ sung DHEA hỗ trợ sinh sản có thể giúp duy trì nồng độ androgen khỏe mạnh
                và hỗ trợ sức khỏe sinh lý và sinh sản.
              </p>

              <div className="bg-white p-4 rounded-lg shadow-sm mt-4">
                <h4 className="font-bold mb-2">DHEA</h4>
                <p className="text-xs text-gray-600 mb-2">Dehydroepiandrosterone - 25mg</p>
                <p className="text-xs text-gray-600">
                  DHEA được chuyển đổi từ thành testosterone, thúc nơ sự kết nối các thụ thể androgen trên tế bào các thể hạt (granulosa cells), cần sử để hạt phát triển và nuôi dưỡng trong dạng phát triển.
                </p>
              </div>
            </div>

            {/* Right Column - Benefits */}
            <div>
              <Image
                src="/dhea_fertinental.jpg"
                alt="Woman health"
                width={250}
                height={180}
                className="object-cover rounded-lg mb-6"
              />
              <h3 className="font-bold text-lg mb-4">Công dụng của DHEA trong Fertinatal</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Hỗ trợ sức khỏe xương khớp và cơ bắp</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Chống lão hóa</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Cải thiện chức năng sinh lý và sinh sản</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Tăng cường hệ miễn dịch</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Cải thiện trí nhớ và tâm trạng</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Tăng cường sức khỏe sinh lý và sinh sản cho phụ nữ</span>
                </li>
              </ul>
              <Link href="#" className="text-purple-600 text-sm mt-4 inline-block hover:underline">
                Xem thêm chi tiết sản phẩm tại đây.
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Section 2 - Advanced Prenatal */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-8">
          <div className="flex flex-col items-center text-center">
            <Image
              src="/product-advanced-prenatal.png"
              alt="Advanced Prenatal"
              width={180}
              height={280}
              className="object-contain mb-4"
            />
            {/* Molecular Structure */}
            <svg viewBox="0 0 120 80" className="w-24 h-16 mt-2">
              <line x1="20" y1="60" x2="40" y2="40" stroke="#333" strokeWidth="1"/>
              <line x1="40" y1="40" x2="60" y2="60" stroke="#333" strokeWidth="1"/>
              <line x1="60" y1="60" x2="80" y2="40" stroke="#333" strokeWidth="1"/>
              <text x="85" y="35" fontSize="8" fill="#333">N</text>
              <line x1="40" y1="40" x2="40" y2="20" stroke="#333" strokeWidth="1"/>
              <text x="35" y="15" fontSize="8" fill="#333">OH</text>
              <text x="5" y="65" fontSize="8" fill="#333">HO</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Product Section 3 - OvoEnergen */}
      <section className="py-12" style={{ backgroundColor: '#f0edff' }}>
        <div className="mx-auto max-w-7xl px-8">
          <h2 className="text-2xl font-bold text-black text-center mb-8">
            OvoEnergen™ Ubiquinol CoQ10 |<br />
            100 mg cho nữ với VESIsorb®
          </h2>
          <div className="flex flex-col items-center">
            <div className="flex gap-8 items-end justify-center">
              <Image
                src="/product-ovoenergen.png"
                alt="OvoEnergen"
                width={160}
                height={250}
                className="object-contain"
              />
              <Image
                src="/product-ovoenergen-2.png"
                alt="OvoEnergen Bottle"
                width={120}
                height={200}
                className="object-contain"
              />
            </div>
            {/* CoQ10 Molecular Structure */}
            <svg viewBox="0 0 200 80" className="w-48 h-20 mt-6">
              <text x="10" y="30" fontSize="8" fill="#333">CH₃O</text>
              <line x1="40" y1="28" x2="60" y2="28" stroke="#333" strokeWidth="1"/>
              <rect x="60" y="18" width="40" height="30" fill="none" stroke="#333" strokeWidth="1"/>
              <line x1="100" y1="28" x2="120" y2="28" stroke="#333" strokeWidth="1"/>
              <text x="125" y="32" fontSize="8" fill="#333">O</text>
              <text x="75" y="60" fontSize="8" fill="#333">CH₃</text>
              <text x="155" y="32" fontSize="8" fill="#333">CH₃</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Product Section 4 - AndroEnergen */}
      <section className="py-12" style={{ backgroundColor: '#f5ead5' }}>
        <div className="mx-auto max-w-7xl px-8">
          <h2 className="text-2xl font-bold text-black text-center mb-8">
            Vitamin bổ sung cho nam |<br />
            AndroEnergen™ Ubiquinol CoQ10 với Vitamin D
          </h2>
          <div className="flex flex-col items-center">
            <div className="flex gap-8 items-end justify-center">
              <Image
                src="/product-androenergen.png"
                alt="AndroEnergen"
                width={160}
                height={250}
                className="object-contain"
              />
              <Image
                src="/product-androenergen-2.png"
                alt="AndroEnergen Bottle"
                width={120}
                height={200}
                className="object-contain"
              />
            </div>
            {/* Molecular Structure */}
            <svg viewBox="0 0 200 80" className="w-48 h-20 mt-6">
              <text x="10" y="25" fontSize="8" fill="#333">CH₃</text>
              <line x1="30" y1="22" x2="50" y2="35" stroke="#333" strokeWidth="1"/>
              <line x1="50" y1="35" x2="70" y2="22" stroke="#333" strokeWidth="1"/>
              <line x1="70" y1="22" x2="90" y2="35" stroke="#333" strokeWidth="1"/>
              <line x1="90" y1="35" x2="110" y2="22" stroke="#333" strokeWidth="1"/>
              <text x="115" y="25" fontSize="8" fill="#333">CH₃</text>
              <line x1="50" y1="35" x2="50" y2="55" stroke="#333" strokeWidth="1"/>
              <text x="45" y="65" fontSize="8" fill="#333">OH</text>
              <text x="145" y="25" fontSize="8" fill="#333">CH₃</text>
              <text x="175" y="45" fontSize="8" fill="#333">CH₃</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Product Section 5 - Vitamin D3 K2 */}
      <section className="py-12" style={{ backgroundColor: '#f0edff' }}>
        <div className="mx-auto max-w-7xl px-8">
          <h2 className="text-3xl font-bold text-black text-center mb-8">
            Vitamin D3 với K2
          </h2>
          <div className="flex flex-col items-center">
            <Image
              src="/product-vitamin-d3-k2.png"
              alt="Vitamin D3 K2"
              width={140}
              height={280}
              className="object-contain"
            />
            {/* Vitamin D3 Molecular Structure */}
            <svg viewBox="0 0 180 120" className="w-44 h-28 mt-4">
              <text x="70" y="15" fontSize="8" fill="#333">H₃C</text>
              <line x1="85" y1="18" x2="85" y2="35" stroke="#333" strokeWidth="1"/>
              <polygon points="60,50 85,35 110,50 110,75 85,90 60,75" fill="none" stroke="#333" strokeWidth="1"/>
              <line x1="110" y1="50" x2="130" y2="40" stroke="#333" strokeWidth="1"/>
              <text x="135" y="38" fontSize="8" fill="#333">CH₃</text>
              <line x1="85" y1="90" x2="85" y2="110" stroke="#333" strokeWidth="1"/>
              <text x="80" y="120" fontSize="8" fill="#333">H</text>
              <text x="35" y="65" fontSize="8" fill="#333">HO</text>
              <line x1="50" y1="62" x2="60" y2="62" stroke="#333" strokeWidth="1"/>
            </svg>
          </div>
        </div>
      </section>

      {/* Product Section 6 - Advanced Preconception */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-8">
          <h2 className="text-3xl font-bold text-black text-center mb-8">
            Advanced Preconception
          </h2>
          <div className="flex flex-col items-center">
            <Image
              src="/product-advanced-preconception.png"
              alt="Advanced Preconception"
              width={180}
              height={280}
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* Product Section 7 - Ovamune */}
      <section className="py-12" style={{ backgroundColor: '#f0edff' }}>
        <div className="mx-auto max-w-7xl px-8">
          <h2 className="text-3xl font-bold text-black text-center mb-8">
            Ovamune™ Anti-Inflammatory Supplements
          </h2>
          <div className="flex flex-col items-center">
            <Image
              src="/product-ovamune.png"
              alt="Ovamune"
              width={180}
              height={280}
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* Product Section 8 - Vivo */}
      <section className="py-12" style={{ backgroundColor: '#f0edff' }}>
        <div className="mx-auto max-w-7xl px-8">
          <h2 className="text-3xl font-bold text-black text-center mb-8">
            Vivo® Sexual Health for Women
          </h2>
          <div className="flex flex-col items-center">
            <Image
              src="/product-vivo.png"
              alt="Vivo"
              width={180}
              height={280}
              className="object-contain"
            />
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

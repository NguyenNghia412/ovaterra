import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";

export default function LienHe() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#f5f0e8' }}>
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 px-8 py-16">
        <div className="mx-auto max-w-5xl">
          {/* Logo */}
          <div className="mb-16 flex justify-center">
            <div className="h-28 w-full max-w-md overflow-hidden">
              <Image
                src="/logo_ovaterra.png"
                alt="Ovaterra Logo"
                width={400}
                height={100}
                priority
                className="h-auto w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Contact Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
            {/* Left Column - Contact */}
            <div>
              <h2 className="text-3xl font-bold text-black mb-6" style={{ fontFamily: 'serif' }}>
                Liên hệ
              </h2>
              <div className="text-gray-800 space-y-1">
                <p className="font-bold">Công ty Cổ phần Dược đồng hành sáng tạo</p>
                <p>27 Hàng Bài, p. Cửa Nam, Hà Nội</p>
                <p>Tel: +84 868106880</p>
                <p>office@ippcro.com</p>
              </div>
            </div>

            {/* Right Column - Working Hours */}
            <div>
              <h2 className="text-3xl font-bold text-black mb-6" style={{ fontFamily: 'serif' }}>
                Giờ làm việc
              </h2>
              <div className="text-gray-800 space-y-1">
                <p>Thứ Hai - Thứ Sáu: 8:30 – 5:30</p>
                <p>Thứ Bảy - Chủ Nhật: Nghỉ</p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-400 mb-8"></div>

          {/* Social Media */}
          <div className="flex items-center gap-6 mb-8">
            <h3 className="text-2xl text-black" style={{ fontFamily: 'serif' }}>
              Theo dõi
            </h3>
            <div className="flex gap-4">
              {/* Facebook Icon */}
              <Link href="#" className="text-gray-800 hover:text-gray-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </Link>
              {/* Instagram Icon */}
              <Link href="#" className="text-gray-800 hover:text-gray-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-400"></div>
        </div>
      </main>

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

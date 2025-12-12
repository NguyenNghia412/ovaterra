import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";

export default function OvaterraVNWebsite() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-linear-to-br from-blue-100 via-pink-50 to-blue-50">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-linear-to-br from-blue-100 via-pink-50 to-blue-50"></div>
        <Image
          src="/ovaterra-bg.jpg"
          alt="Mother and baby at beach"
          fill
          className="object-cover"
          priority
          quality={100}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Navigation */}
        <Header />

        {/* Main Content - positioned slightly above center */}
        <div className="flex flex-1 flex-col items-center pt-40 px-8 pb-24 text-center">
          {/* Logo */}
          <div className="mb-8 h-28 w-full max-w-md overflow-hidden">
            <Image
              src="/logo_ovaterra.png"
              alt="Ovaterra Logo"
              width={400}
              height={100}
              priority
              className="h-auto w-full object-cover object-top"
            />
          </div>

          {/* Tagline with underline */}
          <div className="flex flex-col items-center gap-6">
            <h1 className="text-2xl font-normal text-black md:text-3xl">
              Nền tảng sức khỏe vững chắc cho hành trình làm mẹ
            </h1>
            {/* Underline */}
            <div className="h-0.5 w-[424px] bg-black mt-5"></div>
          </div>
        </div>

        {/* Footer - at bottom of screen/image */}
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
    </div>
  );
}

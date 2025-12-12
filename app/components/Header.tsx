"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-end gap-8 bg-[#e5dff1] px-8 py-6 text-sm">
      <Link
        href="/ovaterra-vn-website"
        className={`transition-colors ${
          pathname === "/ovaterra-vn-website"
            ? "font-semibold text-gray-900"
            : "text-gray-700 hover:text-gray-900"
        }`}
      >
        Ovaterra - Trang chủ
      </Link>
      <Link
        href="/ovaterra-vn-website/page-2"
        className={`transition-colors ${
          pathname === "/ovaterra-vn-website/page-2"
            ? "font-semibold text-gray-900"
            : "text-gray-700 hover:text-gray-900"
        }`}
      >
        Câu chuyện về Ovaterra
      </Link>
      <Link
        href="/ovaterra-vn-website/page-3"
        className={`transition-colors ${
          pathname === "/ovaterra-vn-website/page-3"
            ? "font-semibold text-gray-900"
            : "text-gray-700 hover:text-gray-900"
        }`}
      >
        Giới thiệu sản phẩm
      </Link>
      <Link
        href="/ovaterra-vn-website/lien-he"
        className={`transition-colors ${
          pathname === "/ovaterra-vn-website/lien-he"
            ? "font-semibold text-gray-900"
            : "text-gray-700 hover:text-gray-900"
        }`}
      >
        Liên hệ
      </Link>
    </nav>
  );
}

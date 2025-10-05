"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLink {
  name: string;
  href: string;
}

export default function Navbar() {
  const pathname = usePathname();

  const links: NavLink[] = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Noshaba’s Site</h1>
        <div className="space-x-6">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-lg font-medium hover:text-blue-600 transition ${
                pathname === link.href ? "text-blue-600" : "text-gray-700"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

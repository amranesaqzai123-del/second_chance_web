import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Second Chance Logo"
              width={50}
              height={50}
              className="mr-2"
            />
            <span className="text-xl font-bold text-pink-600">
              Second Chance
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <a href="#about" className="text-gray-700 hover:text-pink-600">
              About
            </a>
            <a href="#contact" className="text-gray-700 hover:text-pink-600">
              Contact
            </a>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-pink-600 focus:outline-none"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-3 space-y-2 shadow-md">
          <a href="#about" className="block text-gray-700 hover:text-pink-600">
            About
          </a>
          <a href="#contact" className="block text-gray-700 hover:text-pink-600">
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}

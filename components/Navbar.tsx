/*
 * File  : Navbar.tsx
 * Created on Tue Sep 09 2025
 * Galuh Kurnia
 * Copyright (c) 2025 Your Company
 */

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const pathname = usePathname();

  // Fungsi Scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close semua dropdown ketika route berubah
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setIsUserMenuOpen(false);
  }, [pathname]);

  // Fungsi Navigasi
  const navItems = [
    { name: "Beranda", href: "/" },
    { name: "Tentang", href: "/about" },
    { name: "Eksperimen", href: "/experiments" },
    { name: "Materi", href: "/resources" },
  ];

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg py-3 border-b border-gray-200/50"
            : "bg-white/80 backdrop-blur-lg py-4"
        }
      `}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section - Kiri */}
          <Link href="/" className="flex items-center space-x-3">
            {/* Logo */}
            <div
              className={`
                relative flex items-center justify-center transition-all duration-300
                ${
                  isScrolled
                    ? "w-8 h-8 md:w-10 md:h-10"
                    : "w-10 h-10 md:w-12 md:h-12"
                }
              `}
            >
              <img
                src="/assets/logo/00-labtronika-logo.png"
                alt="LABTRONIKA Logo"
                className={`
                  object-contain transition-all duration-300
                  ${
                    isScrolled
                      ? "w-8 h-8 md:w-10 md:h-10"
                      : "w-10 h-10 md:w-12 md:h-12"
                  }
                `}
              />
            </div>

            {/* Nama Brand */}
            <div className="flex flex-col">
              <span
                className={`
                  font-bold transition-all duration-300 tracking-tight
                  ${
                    isScrolled
                      ? "text-sm md:text-lg text-blue-900"
                      : "text-base md:text-xl text-blue-900"
                  }
                  font-sans
                `}
              >
                LABTRONIKA
              </span>
              <span
                className={`
                  font-medium transition-all duration-300
                  ${
                    isScrolled
                      ? "text-xs md:text-sm text-blue-600"
                      : "text-xs md:text-sm text-blue-700"
                  }
                  tracking-wide
                `}
              >
                Electronics Lab
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Tengah */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className={`
        relative px-4 py-2 font-medium transition-all duration-300
        ${
          isScrolled
            ? "text-gray-700 hover:text-blue-600"
            : "text-gray-600 hover:text-blue-500"
        }
        ${pathname === item.href ? "text-blue-600" : ""}
      `}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {item.name}
                <span
                  className={`
          absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 
          transform origin-left transition-transform duration-300
          ${
            pathname === item.href
              ? "scale-x-100"
              : "scale-x-0 hover:scale-x-100"
          }
        `}
                ></span>
              </Link>
            ))}
          </div>

          {/* Right Section - Pencarian dan User */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Search Bar - Hidden di mobile kecil */}
            <div className="hidden xs:block relative">
              <button
                onClick={() => {
                  setIsSearchOpen(!isSearchOpen);
                  setIsUserMenuOpen(false);
                  setIsMobileMenuOpen(false);
                }}
                className={`
                  p-2 rounded-lg transition-all duration-300 hover:bg-gray-100
                  ${isScrolled ? "text-gray-600" : "text-gray-700"}
                  ${isSearchOpen ? "bg-gray-100 text-blue-600" : ""}
                `}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>

              {/* Search Expanded */}
              {isSearchOpen && (
                <div className="absolute right-0 top-12 bg-white rounded-xl shadow-xl border border-gray-200 p-2 min-w-64 z-50">
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder="Cari eksperimen..."
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      autoFocus
                    />
                    <button
                      onClick={() => setIsSearchOpen(false)}
                      className="p-2 text-gray-500 hover:text-blue-600 transition-colors"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsUserMenuOpen(!isUserMenuOpen);
                  setIsSearchOpen(false);
                  setIsMobileMenuOpen(false);
                }}
                className={`
    flex items-center space-x-2 p-2 rounded-lg transition-colors duration-200
    ${isScrolled ? "text-gray-600" : "text-gray-700"}
    ${isUserMenuOpen ? "text-blue-600" : "hover:text-blue-600"}
  `}
              >
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">GK</span>
                </div>
                <span className="hidden sm:block text-sm font-medium">
                  Akun
                </span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isUserMenuOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* User Dropdown Menu */}
              {isUserMenuOpen && (
                <div className="absolute right-0 top-12 bg-white rounded-lg shadow-xl border border-gray-200 py-2 w-56 z-50">
                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-medium text-gray-900">Galuh Kurnia</p>
                    <p className="text-sm text-gray-500 mt-1">
                      galh@example.com
                    </p>
                  </div>

                  {/* Menu Items */}
                  <div className="py-2">
                    <Link
                      href="/account"
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/account/profile"
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Profil
                    </Link>
                    <Link
                      href="/account/experiments"
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Eksperimen Saya
                    </Link>
                  </div>

                  {/* Logout */}
                  <div className="border-t border-gray-100 pt-2">
                    <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      Keluar
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* CTA Button - Desktop */}
            <Link
              href="/experiments"
              className={`
                hidden md:flex items-center space-x-2 px-4 py-2 rounded-lg font-medium
                transition-all duration-200
                bg-blue-600 text-white 
                hover:bg-blue-700 text-sm
              `}
            >
              <span>Mulai</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => {
                setIsMobileMenuOpen(!isMobileMenuOpen);
                setIsSearchOpen(false);
                setIsUserMenuOpen(false);
              }}
            >
              <div className="relative w-5 h-5">
                <div
                  className={`absolute top-1/2 left-0 w-5 h-0.5 bg-gray-700 transition-all transform ${
                    isMobileMenuOpen
                      ? "rotate-45 translate-y-0"
                      : "-translate-y-1.5"
                  }`}
                ></div>
                <div
                  className={`absolute top-1/2 left-0 w-5 h-0.5 bg-gray-700 transition-all ${
                    isMobileMenuOpen ? "opacity-0" : ""
                  }`}
                ></div>
                <div
                  className={`absolute top-1/2 left-0 w-5 h-0.5 bg-gray-700 transition-all transform ${
                    isMobileMenuOpen
                      ? "-rotate-45 translate-y-0"
                      : "translate-y-1.5"
                  }`}
                ></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white rounded-xl shadow-xl border border-gray-200 p-4 z-[60]">
            {/* Mobile Navigation */}
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 font-medium hover:bg-blue-50 rounded-lg"
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}

        {(isSearchOpen || isUserMenuOpen || isMobileMenuOpen) && (
          <div
            className="fixed inset-0 bg-black/10 z-10"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
        )}
      </div>

      {/* Background Overlay ketika dropdown terbuka */}
      {(isSearchOpen || isUserMenuOpen || isMobileMenuOpen) && (
        <div
          className="fixed inset-0 bg-black/10 z-30"
          onClick={() => {
            setIsSearchOpen(false);
            setIsUserMenuOpen(false);
            setIsMobileMenuOpen(false);
          }}
        ></div>
      )}
    </nav>
  );
}

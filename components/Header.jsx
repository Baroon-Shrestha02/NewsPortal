"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  User,
  X,
  Menu,
  Home,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

// ── Nav config ──────────────────────────────────────────────
const navLinks = [
  { label: "Home", to: "/", icon: true },
  { label: "समाचार", to: "/samachar" },
  { label: "एक्सक्लुसिभ", to: "/exclusive" },
  { label: "प्रदेश", to: "/pradesh" },
  {
    label: "अर्थतन्त्र",
    to: "/arthatantra",
    dropdown: [
      { label: "बजार", to: "/arthatantra/bajar" },
      { label: "बैंकिङ", to: "/arthatantra/banking" },
      { label: "उद्योग", to: "/arthatantra/udyog" },
      { label: "कृषि", to: "/arthatantra/krishi" },
    ],
  },
  {
    label: "विचार",
    to: "/bichar",
    dropdown: [
      { label: "सम्पादकीय", to: "/bichar/sampadakiya" },
      { label: "अन्तर्वार्ता", to: "/bichar/antarwarta" },
      { label: "ब्लग", to: "/bichar/blog" },
    ],
  },
  { label: "स्वास्थ्य", to: "/swasthya" },
  { label: "मनोरञ्जन", to: "/manoranjan" },
  {
    label: "खेलकुद",
    to: "/khelkud",
    dropdown: [
      { label: "फुटबल", to: "/khelkud/football" },
      { label: "क्रिकेट", to: "/khelkud/cricket" },
      { label: "अन्य", to: "/khelkud/others" },
    ],
  },
  {
    label: "शिक्षा",
    to: "/shiksha",
    dropdown: [
      { label: "विश्वविद्यालय", to: "/shiksha/university" },
      { label: "छात्रवृत्ति", to: "/shiksha/scholarship" },
      { label: "परीक्षा", to: "/shiksha/exam" },
    ],
  },
  { label: "स्पेसल", to: "/special" },
  { label: "अन्य", to: "/anya" },
];

// ── Desktop Dropdown ─────────────────────────────────────────
function DesktopDropdown({ items, isActiveFn }) {
  return (
    <div className="absolute left-0 top-full z-50 min-w-[180px] pt-1 pointer-events-auto">
      <div className="rounded-lg shadow-2xl overflow-hidden border border-gray-100 bg-white">
        {items.map((item) => (
          <Link
            key={item.to}
            href={item.to}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
              isActiveFn(item.to)
                ? "bg-[#c0392b] text-white"
                : "text-gray-700 hover:bg-gray-50 hover:text-[#c0392b]"
            }`}
          >
            <ChevronRight size={13} className="opacity-50" />
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  const searchRef = useRef(null);
  const pathname = usePathname();

  const isActive = (to) => pathname === to;

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchRef.current?.querySelector("input")?.focus(), 100);
    }
  }, [searchOpen]);

  return (
    <>
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      <header className="w-full shadow-md font-[Mukta,sans-serif] relative z-30 bg-white">
        <div className="bg-white border-b border-gray-100">
          <div className="container mx-auto flex items-center justify-between px-4 py-2 gap-4">
            <Link
              href="/"
              className="flex items-center shrink-0 bg-white p-4 rounded-full border border-gray-100 shadow-sm"
            >
              <img src="/next.svg" alt="KhelLive24" className="h-14" />
            </Link>

            <div className="hidden md:flex items-center justify-center flex-1 max-w-[600px] ml-auto">
              <div className="w-full h-[70px] rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center bg-gray-50 overflow-hidden relative">
                <span className="text-xs text-gray-400 font-medium tracking-widest uppercase select-none">
                  Advertisement · 728×90
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <div className="relative" ref={searchRef}>
                <button
                  onClick={() => setSearchOpen((p) => !p)}
                  className={`p-2 rounded-full transition-colors duration-150 ${
                    searchOpen
                      ? "bg-[#c0392b]/10 text-[#c0392b]"
                      : "text-gray-500 hover:bg-gray-100 hover:text-[#c0392b]"
                  }`}
                  title="खोज्नुहोस्"
                >
                  <Search size={17} />
                </button>

                {searchOpen && (
                  <div
                    className="absolute right-0 top-full mt-2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl shadow-2xl bg-white border border-gray-200"
                    style={{ width: "280px" }}
                  >
                    <Search size={14} className="text-gray-400 shrink-0" />
                    <input
                      type="text"
                      placeholder="समाचार खोज्नुहोस्..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent text-sm outline-none flex-1 placeholder-gray-400 text-gray-800"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <X size={13} />
                      </button>
                    )}
                  </div>
                )}
              </div>

              <button
                className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-[#c0392b] transition-colors duration-150"
                title="प्रोफाइल"
              >
                <User size={17} />
              </button>

              <button
                onClick={() => setMenuOpen((p) => !p)}
                className="md:hidden p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors"
                aria-label="Toggle menu"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-[#c0392b]">
          <div className="container mx-auto flex items-center px-2">
            <ul className="hidden md:flex items-center flex-wrap">
              {navLinks.map((link) => (
                <li
                  key={link.to}
                  className="relative"
                  onMouseEnter={() => link.dropdown && setOpenDropdown(link.to)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  {link.dropdown ? (
                    <>
                      <button
                        className={`inline-flex items-center gap-1 text-sm font-semibold tracking-wide px-4 py-4 transition-all duration-200 whitespace-nowrap border-b-2 cursor-pointer ${
                          isActive(link.to) ||
                          pathname.startsWith(link.to + "/")
                            ? "bg-white/15 text-white border-white"
                            : "text-white/90 hover:bg-white/10 hover:text-white border-transparent"
                        }`}
                      >
                        {link.label}
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-200 ${
                            openDropdown === link.to ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {openDropdown === link.to && (
                        <DesktopDropdown
                          items={link.dropdown}
                          isActiveFn={isActive}
                        />
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.to}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold tracking-wide px-4 py-4 transition-all duration-200 whitespace-nowrap border-b-2 ${
                        isActive(link.to)
                          ? "bg-white/15 text-white border-white"
                          : "text-white/90 hover:bg-white/10 hover:text-white border-transparent"
                      }`}
                    >
                      {link.icon ? <Home size={16} /> : link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <div
        className={`fixed top-0 right-0 h-full z-50 w-[85vw] max-w-[360px] flex flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center bg-blackjustify-between px-5 py-4 border-b border-gray-100 shrink-0">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            <img src="/next.svg" alt="news" className="h-10" />
          </Link>

          <button
            onClick={() => setMenuOpen(false)}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pt-4 pb-3 shrink-0">
          <div className="flex items-center rounded-xl px-4 py-3 gap-2 bg-gray-100">
            <Search size={14} className="text-gray-400 shrink-0" />
            <input
              type="text"
              placeholder="समाचार खोज्नुहोस्..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm placeholder-gray-400 outline-none w-full text-gray-800"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-6">
          {navLinks.map((link) => (
            <div key={link.to}>
              {link.dropdown ? (
                <>
                  <button
                    onClick={() =>
                      setMobileExpanded((p) => (p === link.to ? null : link.to))
                    }
                    className={`w-full flex items-center justify-between text-sm font-semibold py-3.5 px-4 rounded-xl my-0.5 transition-colors duration-200 ${
                      pathname.startsWith(link.to)
                        ? "bg-[#c0392b] text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-200 ${
                        mobileExpanded === link.to ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      mobileExpanded === link.to ? "max-h-64" : "max-h-0"
                    }`}
                  >
                    <div className="ml-4 border-l-2 border-[#c0392b]/30 pl-3 py-1 flex flex-col gap-0.5">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.to}
                          href={sub.to}
                          onClick={() => setMenuOpen(false)}
                          className={`flex items-center gap-2 text-sm py-2.5 px-3 rounded-lg transition-colors duration-150 ${
                            isActive(sub.to)
                              ? "bg-[#c0392b]/10 text-[#c0392b] font-semibold"
                              : "text-gray-600 hover:text-[#c0392b] hover:bg-gray-50"
                          }`}
                        >
                          <ChevronRight
                            size={12}
                            className="opacity-50 shrink-0"
                          />
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  href={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2.5 text-sm font-semibold py-3.5 px-4 rounded-xl my-0.5 transition-colors duration-200 ${
                    isActive(link.to)
                      ? "bg-[#c0392b] text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {link.icon && <Home size={15} className="shrink-0" />}
                  {link.icon ? "Home" : link.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="px-5 py-4 border-t border-gray-100 shrink-0">
          <span className="text-xs text-gray-400">© KhelLive24</span>
        </div>
      </div>
    </>
  );
}

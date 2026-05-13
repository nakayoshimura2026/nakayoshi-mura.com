"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-nakayoshi-green tracking-wide">
          仲良し村
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/columns" className="text-nakayoshi-text hover:text-nakayoshi-green transition-colors">
            コラム
          </Link>
          <Link href="/#characters" className="text-nakayoshi-text hover:text-nakayoshi-green transition-colors">
            キャラクター
          </Link>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-nakayoshi-text hover:text-nakayoshi-green transition-colors"
          >
            noteへ
          </a>
          <Link
            href="/join"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-nakayoshi-green text-white px-4 py-1.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
          >
            村に入る
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニューを開く"
        >
          <span
            className={`block w-6 h-0.5 bg-nakayoshi-text transition-transform duration-200 ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-nakayoshi-text transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-nakayoshi-text transition-transform duration-200 ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-t border-nakayoshi-beige px-4 py-4 flex flex-col gap-4 text-sm">
          <Link
            href="/columns"
            className="text-nakayoshi-text hover:text-nakayoshi-green transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            コラム
          </Link>
          <Link
            href="/#characters"
            className="text-nakayoshi-text hover:text-nakayoshi-green transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            キャラクター
          </Link>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-nakayoshi-text hover:text-nakayoshi-green transition-colors"
          >
            noteへ
          </a>
          <Link
            href="/join"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-nakayoshi-green text-white px-4 py-2 rounded-full text-sm font-medium text-center hover:opacity-90 transition-opacity"
            onClick={() => setMenuOpen(false)}
          >
            村に入る
          </Link>
        </nav>
      )}
    </header>
  );
}

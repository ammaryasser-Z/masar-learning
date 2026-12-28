"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { BookOpen, LayoutDashboard, LogIn, Menu, Moon, Sun, X } from "lucide-react";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("masar-theme", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("masar-theme", callback);
  };
}

function getTheme() {
  return localStorage.getItem("masar-theme") === "dark";
}

export default function SiteHeader() {
  const dark = useSyncExternalStore(subscribeTheme, getTheme, () => false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("masar-theme", next ? "dark" : "light");
    window.dispatchEvent(new Event("masar-theme"));
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="مسار، الصفحة الرئيسية">
          <span className="brand-mark">م</span>
          <span>مسار<span className="brand-dot">.</span></span>
        </Link>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="التنقل الرئيسي">
          <Link href="/courses" onClick={() => setMenuOpen(false)}><BookOpen size={17} /> المسارات</Link>
          <Link href="/dashboard" onClick={() => setMenuOpen(false)}><LayoutDashboard size={17} /> لوحة التعلّم</Link>
          <Link className="mobile-login" href="/login" onClick={() => setMenuOpen(false)}><LogIn size={17} /> تسجيل الدخول</Link>
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label={dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"} title={dark ? "الوضع الفاتح" : "الوضع الداكن"}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link className="button button-dark header-login" href="/login">دخول <LogIn size={16} /></Link>
          <button className="icon-button menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import Logo from "./Logo";
import s from "./Navbar.module.css";

const links = [["/", "Home"], ["/tools", "All Tools"], ["/#categories", "Categories"], ["/about", "About"], ["/contact", "Contact"]];

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
}

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  const active = (h) => (h === "/" ? path === "/" : !h.includes("#") && path.startsWith(h));
  return (
    <header className={s.header}>
      <div className={`wrap ${s.bar}`}>
        <Logo />
        <nav id="main-nav" aria-label="Main" className={`${s.nav} ${open ? s.open : ""}`}>
          {links.map(([h, label]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} aria-current={active(h) ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <button className={s.icon} onClick={toggleTheme} aria-label="Toggle light or dark theme">
          <Moon className="only-light" size={19} /><Sun className="only-dark" size={19} />
        </button>
        <button className={`${s.icon} ${s.menu}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

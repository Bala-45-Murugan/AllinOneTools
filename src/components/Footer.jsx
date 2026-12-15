import Link from "next/link";
import Logo from "./Logo";
import { categories } from "@/data/categories";
const Col = ({ title, items }) => (
  <nav aria-label={title}><h3>{title}</h3>{items.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</nav>
);
export default function Footer() {
  return (
    <footer>
      <div className="wrap cols">
        <div><Logo /><p>Your everyday digital tools, beautifully brought together.</p></div>
        <Col title="Explore" items={[["/", "Home"], ["/tools", "All Tools"], ["/about", "About"], ["/contact", "Contact"]]} />
        <Col title="Categories" items={categories.map((c) => [`/tools?category=${c.id}`, c.name])} />
        <Col title="Legal" items={[["/privacy", "Privacy Policy"], ["/terms", "Terms and Conditions"]]} />
      </div>
      <p className="wrap copy">© {new Date().getFullYear()} AllinOneTools. All rights reserved.</p>
    </footer>
  );
}

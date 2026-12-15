import Link from "next/link";
import Image from "next/image";
import { Compass, LayoutGrid, MonitorSmartphone, Sparkles } from "lucide-react";
import Icon from "./Icon";
import { categories } from "@/data/categories";
import { tools } from "@/data/tools";

export function Categories() {
  return (
    <section id="categories" className="wrap section">
      <h2>Browse by category</h2>
      <div className="cats">
        {categories.map((c) => {
          const n = tools.filter((t) => t.category === c.id).length;
          return (
            <Link key={c.id} href={`/tools?category=${c.id}`} className="cat reveal">
              <Icon name={c.icon} size={30} />
              <h3>{c.name}</h3>
              <p>{c.description}</p>
              <strong>Explore {n} {n === 1 ? "tool" : "tools"}</strong>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

const features = [
  [Compass, "Easy to Explore", "Discover the right utility without complicated navigation."],
  [LayoutGrid, "Multiple Tools in One Place", "Find different types of digital utilities on one platform."],
  [Sparkles, "Simple Experience", "Enjoy a clean and intuitive interface."],
  [MonitorSmartphone, "Accessible Anywhere", "Experience the platform across desktop, tablet and mobile."],
];
export function Features() {
  return (
    <section className="band">
      <div className="wrap section">
        <h2>Why choose AllinOneTools</h2>
        <div className="features">
          {features.map(([F, title, text]) => (
            <div key={title} className="reveal"><F size={32} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About({ as: H = "h2" }) {
  return (
    <section className="wrap section split">
      <div>
        <H>About AllinOneTools</H>
        <p className="lead">AllinOneTools brings useful digital utilities together in one convenient destination. Our goal is to make everyday digital tasks easier by creating a growing collection of accessible, simple and user-friendly tools.</p>
        <Link className="btn" href="/tools">See all tools</Link>
      </div>
      <Image className="art reveal" src="/illustrations/about.svg" alt="Layered tool panels stacked together" width={480} height={360} />
    </section>
  );
}

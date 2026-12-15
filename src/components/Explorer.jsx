"use client";
import { useState } from "react";
import Image from "next/image";
import { Search, SearchX, X } from "lucide-react";
import ToolCard from "./ToolCard";
import { tools } from "@/data/tools";
import { categories } from "@/data/categories";

export default function Explorer({ hero = false, initial = "all" }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState(initial);
  const q = query.trim().toLowerCase();
  const found = tools.filter((t) => {
    const name = categories.find((c) => c.id === t.category)?.name || "";
    return (cat === "all" || t.category === cat) && `${t.name} ${name}`.toLowerCase().includes(q);
  });

  const search = (
    <form role="search" className="search" onSubmit={(e) => { e.preventDefault(); document.getElementById("results")?.scrollIntoView(); }}>
      <Search aria-hidden="true" />
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tools or categories" aria-label="Search tools or categories" />
      {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={18} /></button>}
    </form>
  );

  return (
    <>
      {hero ? (
        <section className="hero">
          <div className="blob" aria-hidden="true" />
          <div className="wrap split">
            <div className="intro">
              <h1>Everything you need. One place.</h1>
              <p className="lead">Discover a smarter collection of everyday digital tools. From documents and images to text and productivity, find the right tool for every task.</p>
              {search}
              <p aria-live="polite" className="note">{q ? <a href="#results">{found.length} matching {found.length === 1 ? "tool" : "tools"}. View results</a> : "Your everyday digital tools, beautifully brought together."}</p>
              <a className="btn" href="#results">Explore Tools</a>
            </div>
            <Image className="art" src="/illustrations/hero.svg" alt="Document, image, code and calculator tiles gathering around one hub" width={560} height={500} priority />
          </div>
        </section>
      ) : (
        <div className="wrap head">
          <h1>All tools</h1>
          <p className="lead">Search by name or pick a category.</p>
          {search}
        </div>
      )}
      <section id="results" className="wrap section" aria-label="Tools">
        {hero && <h2>Pick a tool</h2>}
        <div className="chips" role="group" aria-label="Filter by category">
          {[{ id: "all", name: "All" }, ...categories].map((c) => (
            <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.name}</button>
          ))}
        </div>
        {found.length ? (
          <div className="grid">{found.map((t) => <ToolCard key={t.id} tool={t} />)}</div>
        ) : (
          <div className="empty">
            <SearchX size={40} aria-hidden="true" />
            <h3>No tools match your search</h3>
            <p>Try another name or show every category.</p>
            <button className="btn" onClick={() => { setQuery(""); setCat("all"); }}>Show all tools</button>
          </div>
        )}
      </section>
    </>
  );
}

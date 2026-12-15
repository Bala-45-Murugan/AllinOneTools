import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Icon from "./Icon";
import { categories } from "@/data/categories";
import s from "./ToolCard.module.css";

export default function ToolCard({ tool }) {
  return (
    <Link href={tool.route} className={`${s.card} reveal`}>
      <span className={s.icon}><Icon name={tool.icon} size={26} /></span>
      <ArrowUpRight className={s.arrow} aria-hidden="true" />
      <h3>{tool.name}</h3>
      <p>{tool.description}</p>
      <small>{categories.find((c) => c.id === tool.category)?.name}{tool.status !== "live" && <em>Coming soon</em>}</small>
    </Link>
  );
}

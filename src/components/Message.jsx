import Link from "next/link";
export default function Message({ title, children }) {
  return (
    <div className="wrap message">
      <div className="orb" aria-hidden="true" />
      <h1>{title}</h1>
      <p className="lead">{children}</p>
      <Link className="btn" href="/tools">Browse all tools</Link>
    </div>
  );
}

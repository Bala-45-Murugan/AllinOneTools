import Link from "next/link";
export default function Logo() {
  return (
    <Link href="/" className="logo">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect width="15" height="15" rx="5" fill="#E76F51" /><rect x="19" width="15" height="15" rx="7.5" fill="#F4A261" />
        <rect y="19" width="15" height="15" rx="7.5" fill="#F4A261" /><rect x="19" y="19" width="15" height="15" rx="5" fill="#E76F51" />
        <path d="M17 8l9 9-9 9-9-9z" fill="#563047" stroke="#FFF8F0" strokeWidth="2" />
      </svg>
      AllinOneTools
    </Link>
  );
}

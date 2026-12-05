import { Link } from "react-router-dom";

function Mark() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#4e1c1c" />
      <path
        d="M8 18c3-7 5-7 8-2 3-5 5-5 8 2"
        fill="none"
        stroke="#f3efe6"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="16" cy="20.5" r="1.3" fill="#e4c7a4" />
    </svg>
  );
}

export function BrandLink({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="brand">
      <Mark />
      Koodal
    </Link>
  );
}

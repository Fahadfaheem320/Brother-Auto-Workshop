import { Link } from "react-router-dom";

export default function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Brother EFI & Hybrid Auto Workshop home">
      <span className="brand-mark" aria-hidden="true">
        B
      </span>
      <span className="brand-copy">
        <strong>BROTHER</strong>
        <span>EFI & HYBRID</span>
      </span>
    </Link>
  );
}

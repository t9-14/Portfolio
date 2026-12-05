import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell detail-main" id="main" tabIndex={-1}>
      <h1 className="not-found-title">Page not found<span>.</span></h1>
      <Link className="text-link mono" href="/#project-index"><ArrowLeft size={16} aria-hidden="true" /> View the project index</Link>
    </main>
  );
}

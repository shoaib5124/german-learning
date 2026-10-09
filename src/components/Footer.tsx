import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>Daily Deutsch © 2026</p>
        <nav aria-label="Footer">
          <ul className="footer__links">
            <li>
              <Link href="/a1">A1 Course</Link>
            </li>
            <li>
              <Link href="/dashboard">Dashboard</Link>
            </li>
            <li>
              <Link href="/login">Sign In</Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
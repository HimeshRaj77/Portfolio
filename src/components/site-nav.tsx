import Link from "next/link";

import styles from "./site.module.css";

const links = [
  { href: "/#projects", label: "Work", phone: true },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#systems", label: "Systems" },
  { href: "/#contact", label: "Contact", phone: true },
];

export function SiteNav() {
  return (
    <nav className={styles.nav} aria-label="Main" data-nav="">
      <Link href="/#top">Himesh Raj</Link>
      <ul>
        {links.map(({ href, label, phone }) => (
          <li key={href} className={phone ? undefined : styles.wide}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

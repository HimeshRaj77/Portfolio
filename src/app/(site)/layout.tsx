import { ResonanceStage } from "@/components/resonance/resonance-stage";
import { SiteNav } from "@/components/site-nav";
import styles from "@/components/site.module.css";

// The threads live here, above the pages, so they keep moving from one page to the next.
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a className={styles.skip} href="#content">Skip to content</a>
      <ResonanceStage />
      <SiteNav />
      <main id="content" className={styles.main} tabIndex={-1}>{children}</main>
    </>
  );
}

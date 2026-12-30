import styles from "./project-preview.module.css";

type ProjectPreviewProps = { slug: string };

function SampleBadge() {
  return <span className={styles.sample}>Sample <i aria-hidden="true" /></span>;
}

function ManufacturingPreview() {
  return (
    <div className={`${styles.frame} ${styles.erp}`} role="img" aria-label="Illustrative paint production dashboard with active batch counts, a quality queue and batch flow">
      <aside className={styles.rail} aria-hidden="true"><b>R</b><span>01</span><span>02</span><span>03</span><span>04</span><span>05</span></aside>
      <div className={styles.erpBody}>
        <div className={styles.topline}><span>Paint production</span><SampleBadge /></div>
        <div className={styles.titleRow}><h4>Floor overview</h4><span className={styles.live}><i /> Live</span></div>
        <div className={styles.stats}>
          <div><span>Batches</span><strong>08</strong><small>+2 today</small></div>
          <div><span>QC queue</span><strong>03</strong><small>1 needs review</small></div>
          <div><span>Packing</span><strong>12</strong><small>orders staged</small></div>
        </div>
        <div className={styles.flowHead}><span>Today · batch flow</span><span>View all →</span></div>
        <ul className={styles.batchList}>
          <li><i className={styles.greenDot} /><span><b>RC-2408</b><small>Ivory Matt · 20L</small></span><em>QC PASS</em><strong>SEMI-FINISHED</strong></li>
          <li><i className={styles.orangeDot} /><span><b>RC-2411</b><small>Slate Blue · 10L</small></span><em>MIXING</em><strong>QC CHECK</strong></li>
          <li><i className={styles.blueDot} /><span><b>RC-2414</b><small>Primer White · 20L</small></span><em>PACKING</em><strong>READY</strong></li>
        </ul>
      </div>
    </div>
  );
}

function LoanPreview() {
  return (
    <div className={`${styles.frame} ${styles.loan}`} role="img" aria-label="Illustrative application review panel showing three documents and their review statuses">
      <div className={styles.topline}><span>Application review</span><SampleBadge /></div>
      <h4>Trustee approval</h4>
      <p className={styles.subline}>Borrower file · 03 documents</p>
      <ul className={styles.documents}>
        <li><span className={styles.docNumber}>01</span><span>Identity proof<small>PDF · recent</small></span><b>Verified</b></li>
        <li><span className={styles.docNumber}>02</span><span>Income statement<small>PDF · recent</small></span><b className={styles.review}>Retry ready</b></li>
        <li><span className={styles.docNumber}>03</span><span>Property record<small>PDF · recent</small></span><b>Verified</b></li>
      </ul>
      <div className={styles.decision}>Reviewer decision <span aria-hidden="true">↗</span></div>
    </div>
  );
}

const waveform = [12, 22, 15, 33, 18, 40, 24, 14, 29, 20, 37, 17, 26, 12, 31, 19, 36, 22, 14, 28, 17, 32, 13, 24];

function SpeechPreview() {
  return (
    <div className={`${styles.frame} ${styles.speech}`} role="img" aria-label="Illustrative real-time speech session with an audio waveform and worker pool status">
      <div className={styles.topline}><span>Voice pool</span><SampleBadge /></div>
      <h4>Session stream</h4>
      <p className={styles.subline}>Reconnect guarded · finalized audio only</p>
      <div className={styles.wavePanel}>
        <span>Live transcript</span>
        <div aria-hidden="true" className={styles.wave}>{waveform.map((height, index) => <i key={index} style={{ height }} />)}</div>
      </div>
      <p className={styles.poolLabel}>Pool status</p>
      <ul className={styles.workers}>
        <li><span>Worker 01</span><b>Ready</b></li>
        <li><span>Worker 02</span><b>In session</b></li>
        <li><span>Worker 03</span><b className={styles.review}>Recovering</b></li>
      </ul>
    </div>
  );
}

export function ProjectPreview({ slug }: ProjectPreviewProps) {
  if (slug === "manufacturing-erp") return <ManufacturingPreview />;
  if (slug === "loan-verification") return <LoanPreview />;
  if (slug === "real-time-speech") return <SpeechPreview />;
  return null;
}

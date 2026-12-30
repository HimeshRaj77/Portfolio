import Image from "next/image";

export function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-copy">
        <div className="about-heading-row">
          <p className="eyebrow">About</p>
          <Image src="/images/headshot.jpg" width={220} height={220} alt="Portrait of Himesh Raj" className="about-avatar" />
        </div>
        <h2 id="about-title">Curious about<br />the whole system.</h2>
        <p className="about-description">I study Computer Science and Engineering at IPS Academy in Indore and expect to graduate in June 2027. My current CGPA is 8.3/10. I build backend services and AI tools for teams working with orders, financial documents and speech.</p>
      </div>
    </section>
  );
}

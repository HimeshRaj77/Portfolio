import styles from "./site.module.css";

type RingTitleProps = {
  as?: "h1" | "h2" | "p";
  /** Each entry starts on its own line; words inside a line wrap as usual. */
  lines: string[];
  className?: string;
  children?: React.ReactNode;
};

/** A title whose letters can move with the threads. Assistive tech reads the plain text. */
export function RingTitle({ as: Tag = "h2", lines, className = "", children }: RingTitleProps) {
  return (
    <Tag className={`${styles.title} ${className}`}>
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span key={line}>
            {lineIndex > 0 && <br />}
            {line.split(" ").map((word, wordIndex) => (
              <span key={wordIndex}>
                {wordIndex > 0 && " "}
                <span className={styles.word}>
                  {[...word].map((letter, letterIndex) => (
                    <span key={letterIndex} className={styles.letter} data-letter="">{letter}</span>
                  ))}
                </span>
              </span>
            ))}
          </span>
        ))}
        {children}
      </span>
    </Tag>
  );
}

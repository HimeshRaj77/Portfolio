import { getImageProps } from "next/image";

type ProductScreenProps = {
  slug: string;
  alt: string;
  /** 2 for the project's second screen. */
  number?: 1 | 2;
  /** Width the image takes on wide screens, as a `sizes` value. */
  wide: string;
};

/** The whole screen on wide displays, a closer crop on phones. */
export function ProductScreen({ slug, alt, number = 1, wide }: ProductScreenProps) {
  const src = `/work/shot-${slug}${number === 2 ? "-2" : ""}`;
  const { props: { srcSet: close } } = getImageProps({ src: `${src}-m.jpg`, alt, width: 1440, height: 900, sizes: "92vw", quality: 85 });
  const { props } = getImageProps({ src: `${src}.jpg`, alt, width: 2880, height: 1800, sizes: wide, quality: 85 });
  return (
    <picture>
      <source media="(max-width: 760px)" srcSet={close} sizes="92vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- props come from next/image, alt included */}
      <img {...props} />
    </picture>
  );
}

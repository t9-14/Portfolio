import Image, { type StaticImageData } from "next/image";

export type CaseScreen = {
  image: StaticImageData;
  alt: string;
  caption: string;
};

export default function CaseScreens({ screens, portrait = false }: { screens: readonly CaseScreen[]; portrait?: boolean }) {
  return (
    <div className="case-screens" data-layout={portrait ? "portrait" : screens.length === 1 ? "wide" : "pair"}>
      {screens.map(({ image, alt, caption }) => (
        <figure key={alt}>
          <Image src={image} alt={alt} sizes={portrait ? "(max-width: 480px) 90vw, 350px" : screens.length === 1 ? "(max-width: 1360px) 94vw, 1240px" : "(max-width: 680px) 94vw, 610px"} />
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

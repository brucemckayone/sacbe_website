import Image, { type StaticImageData } from "next/image";

/** A photograph in the site's frame. On the home page it opens outwards from the drawing the river wakes. */
export default function Photo({ src, alt, shape = "arch", sizes = "(max-width: 45rem) 80vw, 25rem", focus }: { src: StaticImageData; alt: string; shape?: "arch" | "plain"; sizes?: string; focus?: string }) {
  return (
    <figure className={`photo ${shape}`}>
      <span className="open"><Image src={src} alt={alt} fill placeholder="blur" sizes={sizes} style={{ objectFit: "cover", objectPosition: focus }} /></span>
    </figure>
  );
}

"use client";

import Image from "next/image";
import { useRef } from "react";

type ScreenshotProps = {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

const WIDTH = 2100;
const HEIGHT = 1139;

// Prints reais da Nureal Database IDE (public/screenshots, 2100x1139, já com moldura).
// Clicar abre a imagem em tela cheia; fecha com clique, Esc ou no botão.
export function Screenshot({
  src,
  alt,
  caption,
  priority = false,
  sizes = "(min-width: 1152px) 1152px, 100vw",
  className = "",
}: ScreenshotProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <figure className={className}>
      <button
        type="button"
        onClick={open}
        aria-label={`Ampliar imagem: ${alt}`}
        className="group block w-full cursor-zoom-in rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green"
      >
        <Image
          src={src}
          alt={alt}
          width={WIDTH}
          height={HEIGHT}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full rounded-lg border border-border shadow-soft-lg transition-transform duration-150 group-hover:scale-[1.01]"
        />
      </button>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}

      <dialog
        ref={dialogRef}
        onClick={close}
        aria-label={alt}
        className="m-0 h-dvh max-h-none w-dvw max-w-none cursor-zoom-out bg-transparent p-4 backdrop:bg-black/85 sm:p-8"
      >
        <div className="flex h-full w-full items-center justify-center">
          <Image
            src={src}
            alt={alt}
            width={WIDTH}
            height={HEIGHT}
            sizes="100vw"
            quality={90}
            className="h-auto max-h-full w-auto max-w-full rounded-lg"
          />
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Fechar"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl leading-none text-white hover:bg-white/20"
        >
          ×
        </button>
      </dialog>
    </figure>
  );
}

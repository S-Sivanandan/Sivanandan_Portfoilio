/// <reference types="astro/client" />

declare namespace astroHTML.JSX {
  interface IntrinsicElements {
    'astro-island': astroHTML.JSX.HTMLAttributes<HTMLElement> & {
      'client:load'?: boolean;
      'client:idle'?: boolean;
      'client:visible'?: boolean;
      'client:media'?: string;
      'client:only'?: string;
    };
  }
}

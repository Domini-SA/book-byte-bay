import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// O tailwind-merge precisa conhecer a escala de texto própria, senão trata text-body-m como cor.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'hero',
            'h2',
            'h3',
            'logo',
            'cart-l',
            'cart-m',
            'bay',
            'mono',
            'note',
            'body-l',
            'body-m',
            'body-s',
            'label',
            'nav',
            'button',
            'button-s',
            'price-l',
            'price-s',
          ],
        },
      ],
      shadow: [{ shadow: ['hard', 'hard-ink'] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

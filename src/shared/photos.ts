/*
 * Fotos reais (CC0, via Openverse; créditos em src/assets/photos/CREDITS.md). Importadas como módulo para o Vite
 * versionar o arquivo. Uma foto por área do catálogo, usada na página do título e no filtro do catálogo.
 */
import familyAlbum from '@/assets/photos/family-photo-album.jpg';
import handsPhone from '@/assets/photos/hands-phone.jpg';
import padlock from '@/assets/photos/brass-padlock.jpg';
import walletCards from '@/assets/photos/wallet-cards.jpg';

import { photoAlt } from './content';

export type Photo = { src: string; alt: string; width: number; height: number; position?: string };

const areaPhotos: Record<string, Omit<Photo, 'alt'>> = {
  'getting-started': { src: handsPhone, width: 1024, height: 821 },
  safety: { src: padlock, width: 1024, height: 768, position: 'object-[60%_55%]' },
  cloud: { src: familyAlbum, width: 1024, height: 688 },
  'money-online': { src: walletCards, width: 1024, height: 683 },
};

export function areaPhoto(slug: string): Photo | undefined {
  const p = areaPhotos[slug];
  const alt = photoAlt.areas[slug];
  return p && alt ? { ...p, alt } : undefined;
}

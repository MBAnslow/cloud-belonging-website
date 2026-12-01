import type { ImageMetadata } from 'astro';
import teaFront from '../assets/alpha/tea-front.jpg';
import reading from '../assets/photos/poetry/reading-microphone.jpg';

export interface Installation {
  /** Address of the installation page, under /installations/. */
  slug: string;
  title: string;
  /** Short label above the title, such as the edition or the occasion. */
  kicker: string;
  /** The point of the installation, in one or two sentences. */
  point: string;
  place: string;
  date: string;
  image: ImageMetadata;
  imageAlt: string;
  /** Accent colour for the card glow and highlights. */
  tone: string;
  /** Shape of the cloud crop around the photo. */
  seed: number;
  /** Three-colour background from the top of the card to the title, then fading out. */
  wash: { top: string; topAlpha: number; mid: string; midAlpha: number; end: string; endAlpha: number; fade: string };
}

/** Listed in the order they happened. */
export const installations: Installation[] = [
  {
    slug: 'cloud-interbeing',
    title: 'Cloud Interbeing',
    kicker: 'The pilot',
    point: 'A cloud you lie under. Daylight fades, a storm passes, and your breath brings the dawn.',
    place: 'Sony CSL Paris',
    date: 'July 2026',
    image: teaFront,
    imageAlt: 'The pilot cloud glowing warm white above white sheets, with a small tea table beneath it.',
    tone: '#f6b89c',
    seed: 4,
    wash: { top: '246 184 156', topAlpha: 0.15, mid: '3 0 42', midAlpha: 0.4, end: '121 93 130', endAlpha: 0.19, fade: '77%' },
  },
  {
    slug: 'poetry',
    title: 'Poetry at Nuit de l’ENS',
    kicker: 'Nuit de l’ENS',
    point: 'The same cloud, carried through the streets to the ENS, then used for a night of reading.',
    place: 'École Normale Supérieure',
    date: 'November 2026',
    image: reading,
    imageAlt: 'Someone reading from a phone into a microphone, lit red, with the cloud glowing behind them.',
    tone: '#ff6a5c',
    seed: 9,
    wash: { top: '236 231 232', topAlpha: 0.09, mid: '51 27 22', midAlpha: 0.64, end: '229 36 11', endAlpha: 0.11, fade: '68%' },
  },
];

/** Shown after the installations as a quieter card. Set to null to hide it. */
export const nextInstallation: { label: string; date: string; text: string } | null = {
  label: 'Next installation',
  date: 'January 2027',
  text: 'Our next event is planned for January.',
};

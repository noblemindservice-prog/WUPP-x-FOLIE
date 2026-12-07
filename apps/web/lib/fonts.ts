import { Archivo, Archivo_Black, JetBrains_Mono } from 'next/font/google';

export const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
});

export const archivoBlack = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-archivo-black',
  display: 'swap',
});

/** Replaces the source build's handwriting face: a wrapping studio reads technical, not warm. */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const fontClassName = `${archivo.variable} ${archivoBlack.variable} ${jetbrainsMono.variable}`;

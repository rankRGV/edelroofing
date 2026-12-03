// Edel's core values, in Edel's own words (Kassie's 2026-10-22 design).
// One home for this list: /about-us (MissionValues.astro) and the home page
// (HomeBody.astro) both read it. Edel asked for the values on the home page
// on 2026-12-03. The four words spell EDEL, so they stay in English on the
// Spanish pages; the line under each one is translated.
export interface CoreValue { word: string; text: string }

export const coreValues: Record<'en' | 'es', CoreValue[]> = {
  en: [
    { word: 'Educate', text: 'the customer' },
    { word: 'Do', text: 'the right thing' },
    { word: 'Elevate', text: 'the customer experience' },
    { word: 'Leave', text: 'a lasting impression for continued relationships &amp; friendships' },
  ],
  es: [
    { word: 'Educate', text: 'Educar al cliente' },
    { word: 'Do', text: 'Hacer lo correcto' },
    { word: 'Elevate', text: 'Mejorar la experiencia del cliente' },
    { word: 'Leave', text: 'Dejar una impresión duradera para seguir con relaciones y amistades' },
  ],
};

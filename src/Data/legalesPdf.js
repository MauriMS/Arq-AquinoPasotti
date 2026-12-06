// PDF de términos legales según el idioma.
// Los archivos van en la carpeta /public:
//   public/terminos-legales.pdf      (español)
//   public/terminos-legales-en.pdf   (inglés)
const PDF_LEGALES = {
  es: './terminos-legales.pdf',
  en: './terminos-legales-en.pdf',
};

export function pdfLegales(lang) {
  return PDF_LEGALES[lang] || PDF_LEGALES.es;
}

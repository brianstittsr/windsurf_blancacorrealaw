// Type shims for pdfkit 0.21 APIs missing from @types/pdfkit
declare module 'pdfkit' {
  export function registerStdFonts(...fonts: unknown[]): void;
}

declare module 'pdfkit/standard-fonts/*' {
  const font: unknown;
  export default font;
}

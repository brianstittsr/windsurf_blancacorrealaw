// Root passthrough layout — localized routes render their own <html>
// in [locale]/layout.tsx. This layout only serves non-localized
// fallbacks like not-found.tsx.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

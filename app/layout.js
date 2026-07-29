import "./globals.css";

export const metadata = {
  title: "Creator Intelligence OS — Dashboard",
  description: "Dashboard Inteligente v1 — datos reales de Instagram",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Product CRUD",
  description: "Manage products with a FastAPI backend",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "読書記録",
  description: "読んだ本を記録するアプリ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>
        <header style={{
          backgroundColor: "#2563eb",
          color: "#ffffff",
          padding: "16px 24px",
        }}>
          <a href="/" style={{ fontSize: "20px", fontWeight: "bold" }}>
            📚 読書記録
          </a>
        </header>
        <main style={{ maxWidth: "800px", margin: "0 auto", padding: "32px 24px" }}>
          {children}
        </main>
      </body>
    </html>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [books, setBooks] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("books");
    if (stored) {
      setBooks(JSON.parse(stored));
    }
  }, []);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>本の一覧</h1>
        <button
          onClick={() => router.push("/add")}
          style={{
            backgroundColor: "#2563eb",
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            padding: "10px 20px",
            fontSize: "15px",
            cursor: "pointer",
          }}
        >
          ＋ 本を追加
        </button>
      </div>

      {books.length === 0 ? (
        <p style={{ color: "#888", textAlign: "center", marginTop: "60px" }}>
          まだ本が登録されていません。
        </p>
      ) : (
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
          {books.map((book) => (
            <li
              key={book.id}
              onClick={() => router.push(`/books/${book.id}`)}
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "16px 20px",
                cursor: "pointer",
                backgroundColor: "#f9fafb",
                transition: "background-color 0.15s",
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#eff6ff"}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#f9fafb"}
            >
              <div style={{ fontWeight: "bold", fontSize: "17px", marginBottom: "4px" }}>
                {book.title}
              </div>
              <div style={{ color: "#555", fontSize: "14px" }}>
                著者：{book.author}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

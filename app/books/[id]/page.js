"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function BookDetailPage() {
  const [book, setBook] = useState(null);
  const router = useRouter();
  const { id } = useParams();

  useEffect(() => {
    const stored = localStorage.getItem("books");
    if (stored) {
      const books = JSON.parse(stored);
      const found = books.find((b) => b.id === id);
      setBook(found || null);
    }
  }, [id]);

  const handleDelete = () => {
    if (!confirm("この本を削除しますか？")) return;

    const stored = localStorage.getItem("books");
    const books = stored ? JSON.parse(stored) : [];
    const updated = books.filter((b) => b.id !== id);
    localStorage.setItem("books", JSON.stringify(updated));

    router.push("/");
  };

  if (book === null) {
    return <p style={{ color: "#888", textAlign: "center", marginTop: "60px" }}>本が見つかりません。</p>;
  }

  return (
    <div>
      <button
        onClick={() => router.push("/")}
        style={{
          background: "none",
          border: "none",
          color: "#2563eb",
          cursor: "pointer",
          fontSize: "14px",
          marginBottom: "20px",
          padding: "0",
        }}
      >
        ← 一覧に戻る
      </button>

      <div style={{
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        padding: "28px",
        backgroundColor: "#f9fafb",
      }}>
        <h1 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "12px" }}>
          {book.title}
        </h1>

        <div style={{ marginBottom: "24px" }}>
          <span style={{
            display: "inline-block",
            backgroundColor: "#dbeafe",
            color: "#1d4ed8",
            borderRadius: "4px",
            padding: "3px 10px",
            fontSize: "13px",
            fontWeight: "bold",
          }}>
            著者
          </span>
          <span style={{ marginLeft: "10px", fontSize: "16px" }}>{book.author}</span>
        </div>

        <div>
          <div style={{ fontWeight: "bold", marginBottom: "8px", color: "#444" }}>感想</div>
          <p style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e5e7eb",
            borderRadius: "6px",
            padding: "14px",
            fontSize: "15px",
            lineHeight: "1.7",
            whiteSpace: "pre-wrap",
            minHeight: "80px",
            color: book.memo ? "#333" : "#aaa",
          }}>
            {book.memo || "感想は登録されていません。"}
          </p>
        </div>
      </div>

      <button
        onClick={handleDelete}
        style={{
          marginTop: "24px",
          backgroundColor: "#ef4444",
          color: "#ffffff",
          border: "none",
          borderRadius: "6px",
          padding: "10px 24px",
          fontSize: "15px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        削除
      </button>
    </div>
  );
}

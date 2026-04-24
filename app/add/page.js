"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddPage() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [memo, setMemo] = useState("");
  const router = useRouter();

  const handleSave = () => {
    if (!title.trim() || !author.trim()) {
      alert("タイトルと著者は必須です。");
      return;
    }

    const newBook = {
      id: Date.now().toString(),
      title: title.trim(),
      author: author.trim(),
      memo: memo.trim(),
    };

    const stored = localStorage.getItem("books");
    const books = stored ? JSON.parse(stored) : [];
    books.push(newBook);
    localStorage.setItem("books", JSON.stringify(books));

    router.push("/");
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    fontSize: "15px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    fontWeight: "bold",
    marginBottom: "6px",
    fontSize: "14px",
  };

  return (
    <div>
      <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "28px" }}>本を追加</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div>
          <label style={labelStyle}>タイトル <span style={{ color: "#ef4444" }}>*</span></label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例：坊っちゃん"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>著者 <span style={{ color: "#ef4444" }}>*</span></label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="例：夏目漱石"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>感想</label>
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="読んだ感想を書いてください（任意）"
            rows={5}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>

        <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
          <button
            onClick={handleSave}
            style={{
              backgroundColor: "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              padding: "11px 28px",
              fontSize: "15px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            保存
          </button>
          <button
            onClick={() => router.push("/")}
            style={{
              backgroundColor: "#ffffff",
              color: "#555",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              padding: "11px 28px",
              fontSize: "15px",
              cursor: "pointer",
            }}
          >
            キャンセル
          </button>
        </div>
      </div>
    </div>
  );
}

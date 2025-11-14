"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./lib/firebase"; // NOTE: ./lib (isang dot lang)

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setError(null);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      router.push("/dashboard"); // redirect sa dashboard
    } catch (err: any) {
      console.error(err);
      setError("Invalid email or password");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f3f4f6",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          background: "white",
          padding: "32px 40px",
          borderRadius: 16,
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          minWidth: 360,
        }}
      >
        <h1
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "#7c3aed",
            textAlign: "center",
            marginBottom: 4,
          }}
        >
          Bridge for Learning
        </h1>
        <p style={{ textAlign: "center", marginBottom: 24, color: "#4b5563" }}>
          LMS Login
        </p>

        <label style={{ fontSize: 14 }}>Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "8px 10px",
            marginTop: 4,
            marginBottom: 16,
            borderRadius: 8,
            border: "1px solid #d1d5db",
          }}
        />

        <label style={{ fontSize: 14 }}>Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "8px 10px",
            marginTop: 4,
            marginBottom: 16,
            borderRadius: 8,
            border: "1px solid #d1d5db",
          }}
        />

        {error && (
          <p style={{ color: "red", fontSize: 13, marginBottom: 12 }}>{error}</p>
        )}

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px 12px",
            background: "#7c3aed",
            color: "white",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

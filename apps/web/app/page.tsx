import Link from "next/link";
import { Logo, fonts, tokens } from "./_components/ui";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: tokens.bg,
      }}
    >
      <header style={{ padding: "28px 32px" }}>
        <Logo />
      </header>
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 24px 64px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontFamily: fonts.serif,
            fontSize: 64,
            lineHeight: 1.05,
            letterSpacing: -1.2,
            color: tokens.text,
            margin: 0,
            marginBottom: 16,
            maxWidth: 720,
          }}
        >
          Learn, one session at a time.
        </h1>
        <p
          style={{
            fontFamily: fonts.sans,
            fontSize: 17,
            color: tokens.textMuted,
            margin: 0,
            marginBottom: 36,
            maxWidth: 520,
            lineHeight: 1.55,
          }}
        >
          A calmer place to study with a tutor who actually listens.
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <Link
            href="/signup"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: 44,
              padding: "0 22px",
              borderRadius: 10,
              background: tokens.accent,
              color: tokens.bg,
              fontFamily: fonts.sans,
              fontSize: 14,
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Get started
          </Link>
          <Link
            href="/signin"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: 44,
              padding: "0 22px",
              borderRadius: 10,
              background: "transparent",
              color: tokens.text,
              border: `1px solid ${tokens.border}`,
              fontFamily: fonts.sans,
              fontSize: 14,
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Sign in
          </Link>
        </div>
      </main>
    </div>
  );
}

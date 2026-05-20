"use client";

import * as React from "react";
import Link from "next/link";
import { Field, PasswordField, PrimaryButton, fonts, tokens } from "../../_components/ui";

export default function SignInPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up auth
    console.log("signin", { email, password });
  };

  return (
    <div style={{ width: "100%", maxWidth: 380 }}>
      <h1
        style={{
          fontFamily: fonts.serif,
          fontSize: 40,
          lineHeight: 1.1,
          letterSpacing: -0.8,
          color: tokens.text,
          margin: 0,
          marginBottom: 8,
        }}
      >
        Welcome back.
      </h1>
      <p
        style={{
          fontFamily: fonts.sans,
          fontSize: 15,
          color: tokens.textMuted,
          margin: 0,
          marginBottom: 28,
        }}
      >
        Sign in to pick up where you left off.
      </p>

      <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Field
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="you@school.edu"
          autoComplete="email"
          autoFocus
        />
        <div>
          <PasswordField
            label="Password"
            value={password}
            onChange={setPassword}
            placeholder="••••••••"
            autoComplete="current-password"
          />
          <div style={{ marginTop: 8, textAlign: "right" }}>
            <Link
              href="/forgot-password"
              style={{
                fontFamily: fonts.sans,
                fontSize: 12,
                color: tokens.textMuted,
                textDecoration: "none",
              }}
            >
              Forgot password?
            </Link>
          </div>
        </div>
        <PrimaryButton type="submit" style={{ marginTop: 4 }}>
          Sign in
        </PrimaryButton>
      </form>

      <div
        style={{
          marginTop: 28,
          paddingTop: 20,
          borderTop: `1px solid ${tokens.border}`,
          textAlign: "center",
          fontFamily: fonts.sans,
          fontSize: 13,
          color: tokens.textMuted,
        }}
      >
        New to tutor?{" "}
        <Link
          href="/signup"
          style={{ color: tokens.accent, fontWeight: 500, textDecoration: "none" }}
        >
          Create an account
        </Link>
      </div>
    </div>
  );
}

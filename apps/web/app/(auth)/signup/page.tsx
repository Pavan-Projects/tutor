"use client";

import * as React from "react";
import Link from "next/link";
import { Field, PasswordField, PrimaryButton, fonts, tokens } from "../../_components/ui";

export default function SignUpPage() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up auth
    console.log("signup", { name, email, password });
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
        Start learning.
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
        Create an account to begin your first session.
      </p>

      <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Field
          label="Name"
          value={name}
          onChange={setName}
          placeholder="Your name"
          autoComplete="name"
          autoFocus
        />
        <Field
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="you@school.edu"
          autoComplete="email"
        />
        <PasswordField
          label="Password"
          value={password}
          onChange={setPassword}
          placeholder="At least 8 characters"
          autoComplete="new-password"
        />
        <PrimaryButton type="submit" style={{ marginTop: 4 }}>
          Create account
        </PrimaryButton>
      </form>

      <p
        style={{
          marginTop: 16,
          fontFamily: fonts.sans,
          fontSize: 11,
          color: tokens.textMuted,
          lineHeight: 1.5,
          textAlign: "center",
        }}
      >
        By creating an account you agree to our{" "}
        <Link href="/terms" style={{ color: tokens.textMuted, textDecoration: "underline" }}>
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" style={{ color: tokens.textMuted, textDecoration: "underline" }}>
          Privacy Policy
        </Link>
        .
      </p>

      <div
        style={{
          marginTop: 20,
          paddingTop: 20,
          borderTop: `1px solid ${tokens.border}`,
          textAlign: "center",
          fontFamily: fonts.sans,
          fontSize: 13,
          color: tokens.textMuted,
        }}
      >
        Already have an account?{" "}
        <Link
          href="/signin"
          style={{ color: tokens.accent, fontWeight: 500, textDecoration: "none" }}
        >
          Sign in
        </Link>
      </div>
    </div>
  );
}

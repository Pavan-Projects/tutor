"use client";

import * as React from "react";

export const tokens = {
  bg: "#FBF7EF",
  text: "#1A1814",
  textMuted: "#6B6258",
  accent: "#C75A2A",
  accentHover: "#B14E22",
  border: "#E5DDD0",
  borderFocus: "#C75A2A",
  card: "#FFFFFF",
};

const serif = "var(--font-instrument-serif), 'Instrument Serif', Georgia, serif";
const sans = "var(--font-geist), Geist, system-ui, sans-serif";

export function Logo({ size = 22 }: { size?: number }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        fontFamily: serif,
        fontSize: size,
        color: tokens.text,
        letterSpacing: -0.3,
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: size + 6,
          height: size + 6,
          borderRadius: "50%",
          background: tokens.accent,
          color: tokens.bg,
          fontFamily: serif,
          fontSize: size - 4,
          fontStyle: "italic",
          lineHeight: 1,
          paddingBottom: 2,
        }}
      >
        t
      </span>
      <span style={{ fontStyle: "italic" }}>tutor</span>
    </div>
  );
}

type FieldProps = {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete?: string;
  autoFocus?: boolean;
  right?: React.ReactNode;
};

export function Field({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  autoFocus,
  right,
}: FieldProps) {
  const [focused, setFocused] = React.useState(false);
  return (
    <label style={{ display: "block" }}>
      <div
        style={{
          fontSize: 12,
          color: tokens.textMuted,
          fontFamily: sans,
          fontWeight: 500,
          marginBottom: 6,
          letterSpacing: 0.1,
        }}
      >
        {label}
      </div>
      <div style={{ position: "relative" }}>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            boxSizing: "border-box",
            height: 44,
            padding: "0 14px",
            paddingRight: right ? 64 : 14,
            border: `1px solid ${focused ? tokens.borderFocus : tokens.border}`,
            borderRadius: 10,
            background: tokens.card,
            fontFamily: sans,
            fontSize: 14,
            color: tokens.text,
            outline: "none",
            boxShadow: focused ? `0 0 0 3px ${tokens.accent}22` : "none",
            transition: "border-color .15s, box-shadow .15s",
          }}
        />
        {right && (
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 8,
              height: 44,
              display: "flex",
              alignItems: "center",
            }}
          >
            {right}
          </div>
        )}
      </div>
    </label>
  );
}

type PasswordFieldProps = Omit<FieldProps, "type" | "right">;

export function PasswordField(props: PasswordFieldProps) {
  const [shown, setShown] = React.useState(false);
  return (
    <Field
      {...props}
      type={shown ? "text" : "password"}
      right={
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          style={{
            border: "none",
            background: "transparent",
            color: tokens.textMuted,
            fontFamily: sans,
            fontSize: 12,
            fontWeight: 500,
            padding: "6px 8px",
            cursor: "pointer",
            borderRadius: 6,
          }}
        >
          {shown ? "Hide" : "Show"}
        </button>
      }
    />
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function PrimaryButton({ children, style, ...rest }: ButtonProps) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <button
      {...rest}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "100%",
        height: 44,
        border: "none",
        borderRadius: 10,
        background: hovered ? tokens.accentHover : tokens.accent,
        color: tokens.bg,
        fontFamily: sans,
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: 0.1,
        cursor: "pointer",
        transition: "background .15s",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export const fonts = { serif, sans };

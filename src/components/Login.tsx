import React from "react";
import "../styles/auth.css";
import type { AuthAdapter } from "../hooks/useAuth";

// Text configuration interface
export type LoginTexts = {
  title?: string;
  submitButton?: string;
  submitButtonLoading?: string;
  rememberMe?: string;
  errorPrefix?: string;
  // Additional text options
  subtitle?: string;
  footer?: string;
  loadingText?: string;
};

// Style configuration interface
export type AuthStyles = {
  container?: React.CSSProperties;
  title?: React.CSSProperties;
  subtitle?: React.CSSProperties;
  field?: React.CSSProperties;
  label?: React.CSSProperties;
  input?: React.CSSProperties;
  button?: React.CSSProperties;
  error?: React.CSSProperties;
  checkbox?: React.CSSProperties;
  footer?: React.CSSProperties;
};

export type LoginProps = {
  authAdapter: AuthAdapter;
  onSuccess?: (res: any) => void;
  className?: string;
  showRemember?: boolean;
  fields?: {
    name: string;
    label: string;
    type: string;
    required?: boolean;
    placeholder?: string; // Add placeholder support
  }[];
  styles?: AuthStyles; // Style customization
  texts?: LoginTexts; // Text customization
  children?: (props: {
    form: Record<string, any>;
    onChange: (name: string, value: any) => void;
  }) => React.ReactNode;
};

export const Login: React.FC<LoginProps> = ({
  authAdapter,
  onSuccess,
  className,
  showRemember = true,
  fields = [
    {
      name: "email",
      label: "Email",
      type: "email",
      required: true,
      placeholder: "Enter your email",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      required: true,
      placeholder: "Enter your password",
    },
  ],
  styles = {},
  texts = {},
  children,
}) => {
  const [form, setForm] = React.useState<Record<string, any>>({});
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  // Default texts
  const defaultTexts: Required<LoginTexts> = {
    title: "Sign in",
    submitButton: "Sign in",
    submitButtonLoading: "Signing in...",
    rememberMe: "Remember me",
    errorPrefix: "",
    subtitle: "",
    footer: "",
    loadingText: "Loading...",
  };

  // Merge default texts with custom texts
  const finalTexts = { ...defaultTexts, ...texts };

  const onChange = (name: string, value: any) =>
    setForm((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await authAdapter.login(form);
      setLoading(false);
      onSuccess?.(res);
    } catch (err: any) {
      setLoading(false);
      const errorMessage = finalTexts.errorPrefix
        ? `${finalTexts.errorPrefix} ${err?.message ?? "Login failed"}`
        : err?.message ?? "Login failed";
      setError(errorMessage);
    }
  };

  return (
    <form
      className={`${className ?? ""} auth-card`}
      onSubmit={handleSubmit}
      style={styles.container}
    >
      {/* Title */}
      <h3 style={styles.title}>{finalTexts.title}</h3>

      {/* Subtitle (if provided) */}
      {finalTexts.subtitle && (
        <p style={styles.subtitle}>{finalTexts.subtitle}</p>
      )}

      {/* Error display */}
      {error && (
        <div
          style={{
            color: "red",
            marginBottom: 8,
            ...styles.error,
          }}
        >
          {error}
        </div>
      )}

      {/* Form fields */}
      {children
        ? children({ form, onChange })
        : fields.map((field) => (
            <label key={field.name} className="auth-field" style={styles.field}>
              <div style={styles.label}>{field.label}</div>
              <input
                type={field.type}
                required={field.required}
                value={form[field.name] || ""}
                onChange={(e) => onChange(field.name, e.target.value)}
                placeholder={field.placeholder}
                style={styles.input}
                disabled={loading}
              />
            </label>
          ))}

      {/* Remember me checkbox */}
      {showRemember && (
        <label
          style={{
            display: "block",
            marginBottom: 12,
            ...styles.checkbox,
          }}
        >
          <input type="checkbox" disabled={loading} /> {finalTexts.rememberMe}
        </label>
      )}

      {/* Submit button */}
      <button
        className="auth-button"
        type="submit"
        disabled={loading}
        style={styles.button}
      >
        {loading ? finalTexts.submitButtonLoading : finalTexts.submitButton}
      </button>

      {/* Footer text (if provided) */}
      {finalTexts.footer && (
        <div
          style={{ textAlign: "center", marginTop: "1rem", ...styles.footer }}
        >
          {finalTexts.footer}
        </div>
      )}
    </form>
  );
};

export default Login;

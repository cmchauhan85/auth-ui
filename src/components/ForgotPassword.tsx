import React from "react";
import "../styles/auth.css";
import type { AuthAdapter } from "../hooks/useAuth";

export type ForgotProps = {
  authAdapter: AuthAdapter;
  onSuccess?: (res: any) => void;
  className?: string;
  fields?: { name: string; label: string; type: string; required?: boolean }[];
  children?: (props: {
    form: Record<string, any>;
    onChange: (name: string, value: any) => void;
  }) => React.ReactNode;
};

export const ForgotPassword: React.FC<ForgotProps> = ({
  authAdapter,
  onSuccess,
  className,
  fields = [{ name: "email", label: "Email", type: "email", required: true }],
  children,
}) => {
  const [form, setForm] = React.useState<Record<string, any>>({});
  const [loading, setLoading] = React.useState(false);
  const [msg, setMsg] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const onChange = (name: string, value: any) =>
    setForm((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await authAdapter.forgotPassword(form);
      setLoading(false);
      setMsg("If this email exists, we sent reset instructions.");
      onSuccess?.(res);
    } catch (err: any) {
      setLoading(false);
      setError(err?.message ?? "Request failed");
    }
  };

  return (
    <form className={`${className ?? ""} auth-card`} onSubmit={handleSubmit}>
      <h3>Reset password</h3>
      {msg && <div style={{ color: "green", marginBottom: 8 }}>{msg}</div>}
      {error && <div style={{ color: "red", marginBottom: 8 }}>{error}</div>}

      {children
        ? children({ form, onChange })
        : fields.map((field) => (
            <label key={field.name} className="auth-field">
              <div>{field.label}</div>
              <input
                type={field.type}
                required={field.required}
                value={form[field.name] || ""}
                onChange={(e) => onChange(field.name, e.target.value)}
              />
            </label>
          ))}

      <button className="auth-button" type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send reset link"}
      </button>
    </form>
  );
};

export default ForgotPassword;

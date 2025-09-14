import React from "react";
import "../styles/auth.css";
import type { AuthAdapter } from "../hooks/useAuth";

export type FieldConfig = {
  name: string;
  label: string;
  type: string;
  required?: boolean;
  placeholder?: string;
};

// Text configuration interface for Register
export type RegisterTexts = {
  title?: string;
  submitButton?: string;
  submitButtonLoading?: string;
  errorPrefix?: string;
  subtitle?: string;
  footer?: string;
  loadingText?: string;
  // Register-specific texts
  passwordConfirmLabel?: string;
  termsText?: string;
  alreadyHaveAccount?: string;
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
  footer?: React.CSSProperties;
  checkbox?: React.CSSProperties;
  link?: React.CSSProperties;
};

export type RegisterProps = {
  authAdapter: AuthAdapter;
  fields?: FieldConfig[];
  onSuccess?: (res: any) => void;
  className?: string;
  styles?: AuthStyles;
  texts?: RegisterTexts;
  showTermsCheckbox?: boolean;
  onLoginRedirect?: () => void; // For "Already have account?" link
  children?: (props: {
    form: Record<string, any>;
    onChange: (name: string, value: any) => void;
  }) => React.ReactNode;
};

const DEFAULT_FIELDS: FieldConfig[] = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    required: true,
    placeholder: "Enter your first name",
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    required: true,
    placeholder: "Enter your last name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    placeholder: "Enter your email address",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    required: true,
    placeholder: "Create a password",
  },
  {
    name: "confirmPassword",
    label: "Confirm Password",
    type: "password",
    required: true,
    placeholder: "Confirm your password",
  },
];

export const Register: React.FC<RegisterProps> = ({
  authAdapter,
  onSuccess,
  className,
  styles = {},
  texts = {},
  showTermsCheckbox = false,
  onLoginRedirect,
  children,
  ...props
}) => {
  // Derive effective fields from props
  const effectiveFields =
    Array.isArray(props.fields) && props.fields.length > 0
      ? props.fields
      : DEFAULT_FIELDS;

  // Default texts
  const defaultTexts: Required<RegisterTexts> = {
    title: "Create Account",
    subtitle: "Join us today",
    submitButton: "Create Account",
    submitButtonLoading: "Creating...",
    errorPrefix: "",
    footer: "",
    loadingText: "Loading...",
    passwordConfirmLabel: "Confirm Password",
    termsText: "I agree to the Terms of Service and Privacy Policy",
    alreadyHaveAccount: "Already have an account? Sign in",
  };

  // Merge default texts with custom texts
  const finalTexts = { ...defaultTexts, ...texts };

  const [form, setForm] = React.useState<Record<string, any>>({});
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [termsAccepted, setTermsAccepted] = React.useState(false);

  const onChange = (name: string, value: any) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear specific field errors when user starts typing
    if (error && error.includes(name)) {
      setError(null);
    }
  };

  const validateForm = (): string | null => {
    // Check if passwords match (if both password and confirmPassword exist)
    if (
      form.password &&
      form.confirmPassword &&
      form.password !== form.confirmPassword
    ) {
      return "Passwords do not match";
    }

    // Check required fields
    for (const field of effectiveFields) {
      if (field.required && !form[field.name]?.trim()) {
        return `${field.label} is required`;
      }
    }

    // Check terms acceptance if shown
    if (showTermsCheckbox && !termsAccepted) {
      return "You must accept the terms and conditions";
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate form
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const res = await authAdapter.register(form);
      setLoading(false);
      onSuccess?.(res);
    } catch (err: any) {
      setLoading(false);
      const errorMessage = finalTexts.errorPrefix
        ? `${finalTexts.errorPrefix} ${err?.message ?? "Registration failed"}`
        : err?.message ?? "Registration failed";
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

      {/* Subtitle */}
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
        : effectiveFields.map((field) => (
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

      {/* Terms and conditions checkbox */}
      {showTermsCheckbox && (
        <label
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "8px",
            marginBottom: 12,
            fontSize: "14px",
            ...styles.checkbox,
          }}
        >
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
            disabled={loading}
            style={{ marginTop: "2px" }}
          />
          <span>{finalTexts.termsText}</span>
        </label>
      )}

      {/* Submit button */}
      <button
        className="auth-button"
        type="submit"
        disabled={loading || (showTermsCheckbox && !termsAccepted)}
        style={styles.button}
      >
        {loading ? finalTexts.submitButtonLoading : finalTexts.submitButton}
      </button>

      {/* Login redirect link */}
      {onLoginRedirect && (
        <div
          style={{
            textAlign: "center",
            marginTop: "1rem",
            ...styles.link,
          }}
        >
          <button
            type="button"
            onClick={onLoginRedirect}
            style={{
              background: "none",
              border: "none",
              color: "#3b82f6",
              textDecoration: "underline",
              cursor: "pointer",
              fontSize: "14px",
              ...styles.link,
            }}
          >
            {finalTexts.alreadyHaveAccount}
          </button>
        </div>
      )}

      {/* Footer text */}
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

export default Register;

import { useState } from "react";

export type AuthState = {
  loading: boolean;
  error?: string | null;
};

export type AuthAdapter = {
  login: (payload: Record<string, any>) => Promise<any>;
  register: (payload: Record<string, any>) => Promise<any>;
  forgotPassword: (payload: Record<string, any>) => Promise<any>;
};

export function useAuth(adapter: AuthAdapter) {
  const [state, setState] = useState<AuthState>({
    loading: false,
    error: null,
  });

  const call = async <T>(fn: () => Promise<T>) => {
    try {
      setState({ loading: true, error: null });
      const res = await fn();
      setState({ loading: false, error: null });
      return res;
    } catch (err: any) {
      const msg = err?.message ?? "Something went wrong";
      setState({ loading: false, error: msg });
      throw err;
    }
  };

  return {
    state,
    login: (payload: Record<string, any>) => call(() => adapter.login(payload)),
    register: (payload: Record<string, any>) =>
      call(() => adapter.register(payload)),
    forgotPassword: (payload: Record<string, any>) =>
      call(() => adapter.forgotPassword(payload)),
  };
}

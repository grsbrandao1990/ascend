"use client";
import { useState } from "react";
import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const { signIn } = useAuthActions();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await signIn("password", {
        email,
        password,
        flow: isSignUp ? "signUp" : "signIn",
      });
      router.push("/today");
    } catch {
      setError(
        isSignUp
          ? "Não consegui criar a conta. Tenta de novo."
          : "E-mail ou senha errados. Tenta de novo."
      );
    } finally {
      setIsLoading(false);
    }
  }

  const inputClass =
    "w-full px-3.5 py-3 rounded-sm border border-[#5F5F5F] bg-surface text-on-surface placeholder:text-[#8A8A8A] text-[13px] focus:outline-none focus:border-primary";
  const labelClass =
    "block text-[10px] font-bold uppercase tracking-[0.16em] text-on-surface-variant mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="email"
          className={labelClass}
        >
          E-mail
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          className={inputClass}
          placeholder="voce@exemplo.com"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className={labelClass}
        >
          Senha
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          autoComplete={isSignUp ? "new-password" : "current-password"}
          className={inputClass}
          placeholder="Mínimo 8 caracteres"
        />
      </div>

      {error && <p className="text-sm text-error">{error}</p>}

      <button
        type="submit"
        disabled={isLoading || !email || !password}
        className="w-full py-3.5 px-4 rounded-sm bg-primary text-on-primary text-[11px] font-bold uppercase tracking-[0.2em] disabled:opacity-50 hover:bg-primary-hover transition-colors cursor-pointer"
      >
        {isLoading ? "Aguarda..." : isSignUp ? "Criar conta" : "Entrar"}
      </button>

      <button
        type="button"
        onClick={() => {
          setIsSignUp(!isSignUp);
          setError(null);
        }}
        className="text-xs text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
      >
        {isSignUp ? (
          <>Já tem conta? <b className="font-semibold text-primary">Entrar</b></>
        ) : (
          <>Primeira vez? <b className="font-semibold text-primary">Criar conta</b></>
        )}
      </button>
    </form>
  );
}

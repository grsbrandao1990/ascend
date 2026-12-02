import { ChevronsUp } from "lucide-react";
import { LoginForm } from "@/components/auth/LoginForm";
import { Orbs } from "@/components/backgrounds/Orbs";
import { LOGIN_ORBS } from "@/lib/orbs";

export const metadata = {
  title: "Entrar — Ascend",
};

export default function LoginPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Em telas estreitas os orbes ficam mais discretos para não competir com o formulário */}
      <Orbs orbs={LOGIN_ORBS} className="opacity-60 md:opacity-100" />

      <div className="relative z-10 flex min-h-screen flex-col px-6 md:px-[5.6%]">
        <div className="flex items-center gap-3 pt-12 text-sm font-bold uppercase tracking-[0.22em] text-primary">
          <ChevronsUp className="h-5 w-5" aria-hidden="true" />
          <span className="text-on-surface">Ascend</span>
        </div>

        <div className="flex flex-1 flex-col justify-center py-12">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-on-surface-variant">
            Bem-vindo de volta
          </p>
          <h1 className="mb-10 max-w-[640px] text-2xl font-bold uppercase leading-snug tracking-[0.06em] md:text-3xl">
            Gestão de tarefas, simples e otimizada
          </h1>
          <div className="w-full max-w-[480px]">
            <LoginForm />
          </div>
        </div>
      </div>

      {/* Fio dourado e assinatura */}
      <div className="absolute inset-x-0 bottom-[10vh] z-10 ml-6 md:ml-[5.6%]">
        <div className="h-0.5 bg-primary" />
        <p className="mt-4 mr-5 text-right text-[13px] font-bold uppercase tracking-[0.22em]">
          Ascend
        </p>
      </div>
    </main>
  );
}

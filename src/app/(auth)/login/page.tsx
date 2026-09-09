import { LoginForm } from "@/components/auth/LoginForm";
import GhostFibers from "@/components/backgrounds/GhostFibers";

export const metadata = {
  title: "Entrar — Ascend",
};

export default function LoginPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background flex items-center justify-center p-4">
      <GhostFibers
        className="absolute inset-0"
        lineColor="#322241"
        glowColor="#7C5CFC"
        scale={1.69}
        rotationSpeed={-0.4}
        layers={2}
        waveSpeed={-1.2}
        twist={0.11}
        dpr={0.75}
        fps={30}
      />

      <div className="relative z-10 w-full max-w-sm rounded-xl border border-border bg-surface/60 backdrop-blur-xl shadow-2xl p-8">
        <div className="mb-8 text-center">
          <img
            src="/logo-horizontal.svg"
            alt="Ascend"
            className="h-9 w-auto mx-auto mb-3"
          />
          <p className="text-sm text-on-surface-variant">
            Sua produtividade, com a progressão de um RPG.
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}

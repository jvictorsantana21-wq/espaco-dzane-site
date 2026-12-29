import { useEffect } from "react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Página não encontrada | Espaço Dzane";

    const robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobots = robotsMeta?.getAttribute("content") ?? null;
    if (robotsMeta) {
      robotsMeta.setAttribute("content", "noindex, follow");
    }

    return () => {
      document.title = previousTitle;
      if (robotsMeta && previousRobots !== null) {
        robotsMeta.setAttribute("content", previousRobots);
      }
    };
  }, []);

  return (
    <main className="home-shell flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-[#DEC8BD] bg-[#FFF9F5]/90 p-10 text-center shadow-[0_28px_62px_rgba(121,61,71,0.12)]">
        <p className="ds-kicker justify-center">Erro 404</p>
        <h1 className="font-display text-4xl font-medium tracking-tight text-[#3F3B3B]">
          Página não encontrada
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#5D5351]">
          O endereço que você procurou não existe ou foi movido. Volte para a página inicial do
          Espaço Dzane ou fale com a gente pelo WhatsApp.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setLocation("/")}
            className="ds-button ds-button--dark"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar ao início
          </button>
          <a
            href="https://wa.me/5521990289491?text=Ol%C3%A1%2C%20estava%20no%20site%20do%20Espa%C3%A7o%20Dzane%20e%20gostaria%20de%20um%20atendimento."
            target="_blank"
            rel="noopener noreferrer"
            className="ds-button ds-button--whatsapp"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}

"use client";

import {
  Check,
  Copy,
  Download,
  EllipsisVertical,
  Share,
  Smartphone,
  SquarePlus,
} from "lucide-react";

import {
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: "accepted" | "dismissed";
  }>;
};

type ModoInstalacao =
  | "oculto"
  | "botao"
  | "android"
  | "ios"
  | "navegador-interno";

const LINK_APP = "https://app.beattrips.com.br/login";

function appJaInstalado() {
  const navegador = window.navigator as Navigator & {
    standalone?: boolean;
  };

  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    navegador.standalone === true
  );
}

function detectarModo(): ModoInstalacao {
  if (appJaInstalado()) {
    return "oculto";
  }

  const userAgent = window.navigator.userAgent;

  const ios =
    /iPhone|iPad|iPod/i.test(userAgent) ||
    (window.navigator.platform === "MacIntel" &&
      window.navigator.maxTouchPoints > 1);

  const android = /Android/i.test(userAgent);

  const navegadorInterno =
    /Instagram|FBAN|FBAV|WhatsApp|Line\//i.test(userAgent) ||
    (android && /; wv\)/i.test(userAgent)) ||
    (ios && !/Safari/i.test(userAgent));

  if (navegadorInterno) {
    return "navegador-interno";
  }

  if (ios) {
    return "ios";
  }

  if (android) {
    return "android";
  }

  return "oculto";
}

function observarModoExibicao(aoMudar: () => void) {
  const consulta = window.matchMedia("(display-mode: standalone)");

  consulta.addEventListener("change", aoMudar);

  return () => {
    consulta.removeEventListener("change", aoMudar);
  };
}

function modoNoServidor(): ModoInstalacao {
  return "oculto";
}

export function CardInstalarApp() {
  const modoDetectado = useSyncExternalStore(
    observarModoExibicao,
    detectarModo,
    modoNoServidor,
  );

  const [
    instalado,
    setInstalado,
  ] = useState(false);

  const [
    eventoInstalacao,
    setEventoInstalacao,
  ] = useState<BeforeInstallPromptEvent | null>(null);

  const [
    linkCopiado,
    setLinkCopiado,
  ] = useState(false);

  useEffect(() => {
    function aoPermitirInstalacao(evento: Event) {
      evento.preventDefault();

      if (appJaInstalado()) {
        return;
      }

      setEventoInstalacao(evento as BeforeInstallPromptEvent);
    }

    function aoInstalar() {
      setEventoInstalacao(null);
      setInstalado(true);
    }

    window.addEventListener(
      "beforeinstallprompt",
      aoPermitirInstalacao,
    );

    window.addEventListener(
      "appinstalled",
      aoInstalar,
    );

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        aoPermitirInstalacao,
      );

      window.removeEventListener(
        "appinstalled",
        aoInstalar,
      );
    };
  }, []);

  async function handleInstalar() {
    if (!eventoInstalacao) {
      return;
    }

    await eventoInstalacao.prompt();

    const escolha = await eventoInstalacao.userChoice;

    setEventoInstalacao(null);

    if (escolha.outcome === "accepted") {
      setInstalado(true);
    }
  }

  async function handleCopiarLink() {
    try {
      await window.navigator.clipboard.writeText(LINK_APP);
      setLinkCopiado(true);
    } catch {
      setLinkCopiado(false);
    }
  }

  const modo: ModoInstalacao = instalado
    ? "oculto"
    : eventoInstalacao
      ? "botao"
      : modoDetectado;

  if (modo === "oculto") {
    return null;
  }

  return (
    <section className="rounded-2xl border border-primary/30 bg-primary/5 p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Smartphone
            size={18}
            strokeWidth={1.8}
          />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">
            Instalar o app
          </p>

          {modo === "botao" && (
            <>
              <p className="mt-1 text-xs leading-5 text-muted">
                Tenha a Beat Trips na tela inicial do seu celular e abra com um toque.
              </p>

              <button
                type="button"
                onClick={handleInstalar}
                className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Download
                  size={16}
                  strokeWidth={2}
                />
                Instalar app
              </button>
            </>
          )}

          {modo === "android" && (
            <p className="mt-1 text-xs leading-5 text-muted">
              No Chrome, toque no menu{" "}
              <EllipsisVertical
                size={14}
                strokeWidth={2}
                className="inline align-[-2px] text-foreground"
              />{" "}
              e escolha{" "}
              <span className="font-medium text-foreground">
                Instalar app
              </span>{" "}
              ou{" "}
              <span className="font-medium text-foreground">
                Adicionar à tela inicial
              </span>
              .
            </p>
          )}

          {modo === "ios" && (
            <>
              <p className="mt-1 text-xs leading-5 text-muted">
                No iPhone, a instalação é feita pelo Safari:
              </p>

              <ol className="mt-2 space-y-1.5 text-xs leading-5 text-muted">
                <li>
                  1. Toque em{" "}
                  <Share
                    size={14}
                    strokeWidth={2}
                    className="inline align-[-2px] text-foreground"
                  />{" "}
                  <span className="font-medium text-foreground">
                    Compartilhar
                  </span>
                  .
                </li>

                <li>
                  2. Escolha{" "}
                  <SquarePlus
                    size={14}
                    strokeWidth={2}
                    className="inline align-[-2px] text-foreground"
                  />{" "}
                  <span className="font-medium text-foreground">
                    Adicionar à Tela de Início
                  </span>
                  .
                </li>
              </ol>
            </>
          )}

          {modo === "navegador-interno" && (
            <>
              <p className="mt-1 text-xs leading-5 text-muted">
                Você abriu o app por dentro de outro aplicativo, como o WhatsApp ou o Instagram. Para instalar, abra o link no{" "}
                <span className="font-medium text-foreground">
                  Safari
                </span>{" "}
                (iPhone) ou no{" "}
                <span className="font-medium text-foreground">
                  Chrome
                </span>{" "}
                (Android).
              </p>

              <button
                type="button"
                onClick={handleCopiarLink}
                className="mt-3 inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary"
              >
                {linkCopiado ? (
                  <Check
                    size={16}
                    strokeWidth={2}
                  />
                ) : (
                  <Copy
                    size={16}
                    strokeWidth={2}
                  />
                )}
                {linkCopiado ? "Link copiado" : "Copiar link"}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

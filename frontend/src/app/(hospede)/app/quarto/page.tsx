"use client";

import Link from "next/link";

import {
  BedDouble,
  Bus,
  ChevronLeft,
  LifeBuoy,
  Users,
  type LucideIcon,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  buscarMeuQuarto,
} from "@/features/hospede/services/hospedeService";

import type {
  MeuQuarto,
  TipoCama,
  TipoQuarto,
} from "@/features/hospede/types/meuQuarto";

function formatarTipoQuarto(
  tipo: TipoQuarto,
) {
  switch (tipo) {
    case "SUITE":
      return "Suíte";

    case "ALOJAMENTO":
      return "Alojamento";

    default:
      return tipo;
  }
}

function formatarTipoCama(
  tipo: TipoCama | null,
) {
  if (!tipo) {
    return "A definir";
  }

  switch (tipo) {
    case "CASAL":
      return "Casal";

    case "BELICHE":
      return "Beliche";

    default:
      return tipo;
  }
}

type GrupoRegras = {
  titulo: string;
  icone: LucideIcon;
  destaque?: boolean;
  regras: string[];
};

const GRUPOS_REGRAS: GrupoRegras[] = [
  {
    titulo: "Convivência",
    icone: Users,
    regras: [
      "Só hóspedes da Beat Trips podem entrar na chácara. Não é permitido trazer visitantes.",
      "Respeite todos os hóspedes e a equipe. Desrespeito, assédio ou agressão podem levar à suspensão do contrato e, dependendo do caso, à responsabilização jurídica.",
      "Lei do silêncio dentro dos quartos depois das 22h.",
      "Fumar só nas áreas externas.",
      "Substâncias ilícitas são proibidas.",
    ],
  },
  {
    titulo: "Quarto e espaço",
    icone: BedDouble,
    regras: [
      "Fique no quarto e na cama definidos para você. Para trocar, fale com a equipe.",
      "Mantenha o quarto e as áreas comuns organizados e jogue o lixo nos lugares indicados.",
      "Danos causados à chácara serão cobrados de quem os causou.",
      "Na área da piscina, nada de copos ou garrafas de vidro.",
    ],
  },
  {
    titulo: "Transporte e festival",
    icone: Bus,
    regras: [
      "O ônibus sai no horário da agenda e não espera quem atrasar.",
      "O ônibus de volta para a chácara sai 50 minutos após o fim do evento.",
      "O ingresso e a pulseira do festival são de responsabilidade de cada hóspede.",
    ],
  },
  {
    titulo: "Suporte",
    icone: LifeBuoy,
    destaque: true,
    regras: [
      "Em qualquer problema ou emergência, procure a equipe de staffs.",
    ],
  },
];

export default function MeuQuartoPage() {
  const [
    quarto,
    setQuarto,
  ] = useState<MeuQuarto | null>(
    null,
  );

  const [
    carregando,
    setCarregando,
  ] = useState(true);

  const [
    erro,
    setErro,
  ] = useState("");

  useEffect(() => {
    async function carregarQuarto() {
      try {
        setErro("");

        const response =
          await buscarMeuQuarto();

        setQuarto(
          response,
        );
      } catch {
        setErro(
          "Não foi possível carregar seu quarto.",
        );
      } finally {
        setCarregando(
          false,
        );
      }
    }

    carregarQuarto();
  }, []);

  if (carregando) {
    return (
      <div className="py-10">
        <p className="text-sm text-muted">
          Carregando seu quarto...
        </p>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="py-10">
        <p
          role="alert"
          className="text-sm text-danger"
        >
          {erro}
        </p>
      </div>
    );
  }

  if (!quarto) {
    return (
      <div className="space-y-5">
        <header className="flex items-center gap-3">
          <Link
            href="/app"
            aria-label="Voltar"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface/40 text-foreground transition-colors active:scale-95"
          >
            <ChevronLeft
              size={20}
              strokeWidth={1.9}
            />
          </Link>

          <div>
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              Meu Quarto
            </h1>

            <p className="text-xs text-muted">
              Sua acomodação Beat Trips
            </p>
          </div>
        </header>

        <section className="relative overflow-hidden rounded-3xl border border-border bg-surface/60 p-6 text-center shadow-soft">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,oklch(0.66_0.26_340_/_16%),transparent_38%),radial-gradient(circle_at_bottom_left,oklch(0.7_0.19_245_/_10%),transparent_42%)]" />

          <div className="relative">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <BedDouble
                size={26}
                strokeWidth={1.8}
              />
            </span>

            <h2 className="mt-4 text-base font-semibold text-foreground">
              Quarto ainda não definido
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              Assim que sua acomodação for definida pela
              equipe Beat Trips, os detalhes aparecerão aqui.
            </p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <header className="flex items-center gap-3">
        <Link
          href="/app"
          aria-label="Voltar"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface/40 text-foreground transition-colors active:scale-95"
        >
          <ChevronLeft
            size={20}
            strokeWidth={1.9}
          />
        </Link>

        <div className="min-w-0">
          <h1 className="truncate text-xl font-semibold tracking-tight text-foreground">
            Meu Quarto
          </h1>

          <p className="truncate text-xs text-muted">
            {quarto.viagemNome}
          </p>
        </div>
      </header>

      <section className="gradient-brand rounded-3xl p-[1px] shadow-glow">
        <div className="rounded-[23px] bg-surface p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-muted">
                {formatarTipoQuarto(
                  quarto.quartoTipo,
                )}
              </p>

              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                {quarto.quartoNome}
              </h2>
            </div>

            <span className="shrink-0 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success">
              Alocado
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-surface-secondary p-4">
              <div className="flex items-center gap-2 text-xs text-muted">
                <BedDouble
                  size={14}
                  strokeWidth={1.8}
                />

                Sua cama
              </div>

              <p className="mt-2 text-sm font-semibold text-foreground">
                {formatarTipoCama(
                  quarto.tipoCama,
                )}
              </p>
            </div>

            <div className="rounded-2xl bg-surface-secondary p-4">
              <div className="flex items-center gap-2 text-xs text-muted">
                <Users
                  size={14}
                  strokeWidth={1.8}
                />

                Capacidade
              </div>

              <p className="mt-2 text-sm font-semibold text-foreground">
                {quarto.capacidade}{" "}
                {quarto.capacidade === 1
                  ? "hóspede"
                  : "hóspedes"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold text-foreground">
          Regras da acomodação
        </h2>

        <p className="mb-3 mt-1 text-sm text-muted">
          Para todo mundo curtir a experiência com segurança.
        </p>

        <div className="space-y-4">
          {GRUPOS_REGRAS.map((grupo) => {
            const Icone = grupo.icone;

            return (
              <div
                key={grupo.titulo}
                className={
                  grupo.destaque
                    ? "rounded-3xl border border-primary/35 bg-primary/[0.08] p-5 shadow-soft"
                    : "rounded-3xl border border-border bg-surface/60 p-5 shadow-soft"
                }
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Icone
                      size={18}
                      strokeWidth={1.9}
                    />
                  </span>

                  <p className="text-sm font-semibold text-foreground">
                    {grupo.titulo}
                  </p>
                </div>

                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted marker:text-primary">
                  {grupo.regras.map((regra) => (
                    <li key={regra}>{regra}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
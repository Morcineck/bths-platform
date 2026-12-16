"use client";

import { useState, type FormEvent } from "react";

import { Pencil } from "lucide-react";

import { LOCAL_AEROPORTO } from "../constants/localAeroporto";

import { atualizarTraslado } from "../services/trasladoService";

import type {
  Aeroporto,
  TipoTraslado,
  Traslado,
  TrasladoUpdateRequest,
} from "../types/traslado";

type EditarTrasladoIndividualProps = {
  traslado: Traslado;
  onAtualizado: (trasladoAtualizado: Traslado) => void;
};

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-background/30 px-4 text-sm text-foreground outline-none transition-colors focus:border-primary disabled:cursor-not-allowed disabled:opacity-50";

const textareaClass =
  "w-full resize-none rounded-xl border border-border bg-background/30 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary disabled:cursor-not-allowed disabled:opacity-50";

const labelClass = "mb-2 block text-xs font-medium text-muted";

export function EditarTrasladoIndividual({
  traslado,
  onAtualizado,
}: EditarTrasladoIndividualProps) {
  const [aberto, setAberto] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  const [tipo, setTipo] = useState<TipoTraslado>(traslado.tipo);
  const [aeroporto, setAeroporto] = useState<Aeroporto | "">("");
  const [dataHoraPrevista, setDataHoraPrevista] = useState("");
  const [numeroVoo, setNumeroVoo] = useState("");
  const [companhiaAerea, setCompanhiaAerea] = useState("");
  const [localOrigem, setLocalOrigem] = useState("");
  const [localDestino, setLocalDestino] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [orientacaoHospede, setOrientacaoHospede] = useState("");

  const possuiOperacao = traslado.operacaoTrasladoId !== null;

  function abrirFormulario() {
    setTipo(traslado.tipo);
    setAeroporto(traslado.aeroporto ?? "");
    setDataHoraPrevista(traslado.dataHoraPrevista.slice(0, 16));
    setNumeroVoo(traslado.numeroVoo ?? "");
    setCompanhiaAerea(traslado.companhiaAerea ?? "");
    setLocalOrigem(traslado.localOrigem);
    setLocalDestino(traslado.localDestino);
    setObservacoes(traslado.observacoes ?? "");
    setOrientacaoHospede(traslado.orientacaoHospede ?? "");
    setErro("");
    setSucesso("");
    setAberto(true);
  }

  const localAeroporto = aeroporto === "" ? "" : LOCAL_AEROPORTO[aeroporto];

  const origemAutomatica = tipo === "AEROPORTO_PARA_HOSPEDAGEM";
  const destinoAutomatico = tipo === "HOSPEDAGEM_PARA_AEROPORTO";

  const origemFinal = origemAutomatica ? localAeroporto : localOrigem.trim();
  const destinoFinal = destinoAutomatico
    ? localAeroporto
    : localDestino.trim();

  function handleTipoChange(novoTipo: TipoTraslado) {
    setTipo(novoTipo);

    if (novoTipo === "OUTRO") {
      setAeroporto("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (tipo !== "OUTRO" && aeroporto === "") {
      setErro("Selecione o aeroporto.");
      return;
    }

    if (dataHoraPrevista === "") {
      setErro("Informe a data e a hora prevista.");
      return;
    }

    if (origemFinal === "" || destinoFinal === "") {
      setErro("Informe a origem e o destino.");
      return;
    }

    const dados: TrasladoUpdateRequest = {
      tipo,
      aeroporto: tipo === "OUTRO" || aeroporto === "" ? null : aeroporto,
      dataHoraPrevista,
      numeroVoo: numeroVoo.trim() || null,
      companhiaAerea: companhiaAerea.trim() || null,
      localOrigem: origemFinal,
      localDestino: destinoFinal,
      observacoes: observacoes.trim() || null,
      orientacaoHospede: orientacaoHospede.trim() || null,
    };

    setSalvando(true);
    setErro("");

    try {
      const trasladoAtualizado = await atualizarTraslado(
        traslado.id,
        dados,
      );

      onAtualizado(trasladoAtualizado);
      setAberto(false);
      setSucesso("Traslado atualizado com sucesso.");
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível atualizar o traslado.",
      );
    } finally {
      setSalvando(false);
    }
  }

  if (!aberto) {
    return (
      <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        {sucesso ? (
          <p className="rounded-xl border border-success/25 bg-success/10 px-3 py-2.5 text-xs text-success">
            {sucesso}
          </p>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={abrirFormulario}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border px-4 text-xs font-medium text-muted transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
        >
          <Pencil size={14} strokeWidth={1.9} />
          Editar traslado
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 border-t border-border pt-4"
    >
      <p className="text-sm font-semibold text-foreground">
        Editar traslado
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`tipo-${traslado.id}`} className={labelClass}>
            Tipo
          </label>

          <select
            id={`tipo-${traslado.id}`}
            value={tipo}
            onChange={(event) =>
              handleTipoChange(event.target.value as TipoTraslado)
            }
            disabled={possuiOperacao}
            className={inputClass}
          >
            <option value="AEROPORTO_PARA_HOSPEDAGEM">
              Aeroporto → Hospedagem
            </option>
            <option value="HOSPEDAGEM_PARA_AEROPORTO">
              Hospedagem → Aeroporto
            </option>
            <option value="OUTRO">Outro</option>
          </select>
        </div>

        <div>
          <label htmlFor={`aeroporto-${traslado.id}`} className={labelClass}>
            Aeroporto
          </label>

          <select
            id={`aeroporto-${traslado.id}`}
            value={aeroporto}
            onChange={(event) =>
              setAeroporto(event.target.value as Aeroporto | "")
            }
            disabled={tipo === "OUTRO"}
            className={inputClass}
          >
            <option value="">
              {tipo === "OUTRO" ? "Não se aplica" : "Selecione o aeroporto"}
            </option>
            <option value="GRU">GRU - Guarulhos</option>
            <option value="CGH">CGH - Congonhas</option>
            <option value="VCP">VCP - Viracopos</option>
          </select>
        </div>
      </div>

      {possuiOperacao && (
        <p className="-mt-2 text-[11px] leading-5 text-muted">
          Este traslado está em uma operação compartilhada, por isso o tipo
          não pode ser alterado.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor={`dataHoraPrevista-${traslado.id}`}
            className={labelClass}
          >
            Data e hora prevista
          </label>

          <input
            id={`dataHoraPrevista-${traslado.id}`}
            type="datetime-local"
            value={dataHoraPrevista}
            onChange={(event) => setDataHoraPrevista(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`numeroVoo-${traslado.id}`} className={labelClass}>
            Voo
          </label>

          <input
            id={`numeroVoo-${traslado.id}`}
            type="text"
            value={numeroVoo}
            onChange={(event) => setNumeroVoo(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`companhiaAerea-${traslado.id}`}
            className={labelClass}
          >
            Companhia aérea
          </label>

          <input
            id={`companhiaAerea-${traslado.id}`}
            type="text"
            value={companhiaAerea}
            onChange={(event) => setCompanhiaAerea(event.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`localOrigem-${traslado.id}`} className={labelClass}>
            Origem
          </label>

          <input
            id={`localOrigem-${traslado.id}`}
            type="text"
            value={origemAutomatica ? localAeroporto : localOrigem}
            onChange={(event) => setLocalOrigem(event.target.value)}
            disabled={origemAutomatica}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`localDestino-${traslado.id}`}
            className={labelClass}
          >
            Destino
          </label>

          <input
            id={`localDestino-${traslado.id}`}
            type="text"
            value={destinoAutomatico ? localAeroporto : localDestino}
            onChange={(event) => setLocalDestino(event.target.value)}
            disabled={destinoAutomatico}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`observacoes-${traslado.id}`} className={labelClass}>
          Observações
        </label>

        <textarea
          id={`observacoes-${traslado.id}`}
          rows={3}
          value={observacoes}
          onChange={(event) => setObservacoes(event.target.value)}
          className={textareaClass}
        />
      </div>

      <div>
        <label
          htmlFor={`orientacaoHospede-${traslado.id}`}
          className={labelClass}
        >
          Orientação ao hóspede
        </label>

        <textarea
          id={`orientacaoHospede-${traslado.id}`}
          rows={3}
          value={orientacaoHospede}
          onChange={(event) => setOrientacaoHospede(event.target.value)}
          className={textareaClass}
        />
      </div>

      {erro && (
        <p className="rounded-xl border border-danger/25 bg-danger/10 px-3 py-2.5 text-xs text-danger">
          {erro}
        </p>
      )}

      <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => {
            setAberto(false);
            setErro("");
          }}
          disabled={salvando}
          className="inline-flex h-10 items-center justify-center rounded-xl border border-border px-4 text-xs font-medium text-muted transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={salvando}
          className="gradient-brand inline-flex h-10 items-center justify-center rounded-xl px-4 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {salvando ? "Salvando..." : "Salvar alterações"}
        </button>
      </div>
    </form>
  );
}
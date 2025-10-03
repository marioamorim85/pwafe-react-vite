import { useState } from "react";

/**
 * Counter com Tailwind, limites configuráveis e acessibilidade.
 * Props:
 *  - min  (default 0)
 *  - max  (default 10)
 *  - step (default 1)
 *  - title (opcional, default "Contador")
 */
function Counter({ min = 0, max = 10, step = 1, title = "Contador" }) {
  const clamp = (v) => Math.max(min, Math.min(max, v));
  const [count, setCount] = useState(min);

  const inc = () => setCount((c) => clamp(c + step));
  const dec = () => setCount((c) => clamp(c - step));
  const reset = () => setCount(min);

  const pct = max === min ? 0 : ((count - min) / (max - min)) * 100;

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow p-6 text-center">
      <h2 className="text-sm uppercase tracking-wide text-gray-500">{title}</h2>

      <div className="mt-2 text-5xl font-bold tabular-nums text-blue-600">
        {count}
      </div>

      {/* Barra de progresso proporcional ao intervalo [min,max] */}
      <div className="mt-4 h-2 w-full rounded bg-gray-200">
        <div
          className="h-2 rounded bg-blue-600 transition-[width] duration-200"
          style={{ width: `${pct}%` }}
          aria-hidden
        />
      </div>
      <p className="mt-1 text-xs text-gray-500">
        Intervalo: {min}–{max} • Passo: {step}
      </p>

      <div className="mt-6 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={dec}
          disabled={count <= min}
          className="rounded-md bg-gray-100 px-4 py-2 text-gray-800 shadow hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          title={count <= min ? "Valor mínimo atingido" : "Diminuir"}
        >
          Diminuir
        </button>

        <button
          type="button"
          onClick={reset}
          className="rounded-md bg-white px-4 py-2 text-gray-800 shadow hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          title="Reiniciar"
        >
          Reiniciar
        </button>

        <button
          type="button"
          onClick={inc}
          disabled={count >= max}
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          title={count >= max ? "Valor máximo atingido" : "Aumentar"}
        >
          Aumentar
        </button>
      </div>

      {/* Feedback “invisível” para leitores de ecrã */}
      <p className="sr-only" aria-live="polite">
        Valor atual do contador: {count}
      </p>
    </div>
  );
}

export default Counter;

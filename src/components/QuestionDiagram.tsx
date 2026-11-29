import type { QuestionDiagramType } from '../types';

export function QuestionDiagram({ type }: { type: QuestionDiagramType }) {
  switch (type) {
    case 'star-topology':
      return (
        <div className="my-4 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <svg viewBox="0 0 360 190" className="w-full max-w-sm" role="img" aria-label="Diagrama de topologia de rede">
            {/* Lines from central switch */}
            <g stroke="#2563eb" strokeWidth="2.5">
              <line x1="180" y1="92" x2="70" y2="38" />
              <line x1="180" y1="92" x2="180" y2="38" />
              <line x1="180" y1="92" x2="290" y2="38" />
              <line x1="180" y1="92" x2="115" y2="152" />
              <line x1="180" y1="92" x2="245" y2="152" />
            </g>
            {/* Central Switch */}
            <rect x="144" y="78" width="72" height="28" rx="5" fill="#1e40af" />
            <g fill="#93c5fd">
              <rect x="152" y="88" width="8" height="8" rx="1" />
              <rect x="164" y="88" width="8" height="8" rx="1" />
              <rect x="176" y="88" width="8" height="8" rx="1" />
              <rect x="188" y="88" width="8" height="8" rx="1" />
              <rect x="200" y="88" width="8" height="8" rx="1" />
            </g>
            <rect x="138" y="109" width="84" height="14" rx="4" fill="#ffffff" fillOpacity="0.92" />
            <text x="180" y="119" textAnchor="middle" fontSize="9.5" fill="#1e293b" fontWeight="700">
              Switch Central
            </text>
            {/* 5 Desktop Computers */}
            {[
              [70, 30],
              [180, 30],
              [290, 30],
              [115, 155],
              [245, 155],
            ].map(([cx, cy], idx) => (
              <g key={idx} transform={`translate(${cx - 20}, ${cy - 18})`}>
                <rect x="0" y="0" width="40" height="26" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
                <rect x="4" y="4" width="32" height="17" rx="1.5" fill="#bfdbfe" />
                <rect x="14" y="26" width="12" height="4" fill="#475569" />
                <rect x="8" y="30" width="24" height="3" rx="1" fill="#64748b" />
              </g>
            ))}
          </svg>
          <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Figura ilustrativa reproduzida da Questão 29 (Francisco Morato/SP 2025)
          </span>
        </div>
      );

    case 'linear-graph':
      return (
        <div className="my-4 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <svg viewBox="0 0 280 220" className="w-full max-w-xs" role="img" aria-label="Gráfico de reta crescente">
            {/* Grid */}
            <g stroke="#e2e8f0" strokeWidth="1">
              {[40, 70, 100, 130, 160, 190, 220].map((x) => (
                <line key={`vx-${x}`} x1={x} y1="15" x2={x} y2="205" />
              ))}
              {[30, 60, 90, 120, 150, 180].map((y) => (
                <line key={`hy-${y}`} x1="20" y1={y} x2="260" y2={y} />
              ))}
            </g>
            {/* Axes */}
            <line x1="20" y1="150" x2="255" y2="150" stroke="#334155" strokeWidth="2" />
            <line x1="130" y1="205" x2="130" y2="18" stroke="#334155" strokeWidth="2" />
            {/* Arrows */}
            <polygon points="258,150 250,146 250,154" fill="#334155" />
            <polygon points="130,14 126,22 134,22" fill="#334155" />
            {/* Labels */}
            <text x="250" y="166" fontSize="13" fontStyle="italic" fill="#334155" fontWeight="600">x</text>
            <text x="116" y="25" fontSize="13" fontStyle="italic" fill="#334155" fontWeight="600">y</text>
            <text x="117" y="164" fontSize="11" fill="#475569">0</text>
            <text x="157" y="165" fontSize="11" fill="#475569">1</text>
            <text x="117" y="124" fontSize="11" fill="#475569">1</text>
            {/* Line f(x) = 2x + 1: origin (130,150), scale 30px/unit -> (-1,-1)=(100,180), (0,1)=(130,120), (1,3)=(160,60) */}
            <line x1="88" y1="204" x2="175" y2="30" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
            <circle cx="100" cy="180" r="4" fill="#dc2626" />
            <circle cx="130" cy="120" r="4" fill="#dc2626" />
            <circle cx="160" cy="60" r="4" fill="#dc2626" />
            <text x="167" y="64" fontSize="11" fill="#dc2626" fontWeight="600">(1, 3)</text>
            <text x="58" y="184" fontSize="11" fill="#dc2626" fontWeight="600">(-1, -1)</text>
          </svg>
          <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Gráfico reproduzido da Questão 18 (Potim/SP 2025)
          </span>
        </div>
      );

    case 'hexagon-angle':
      return (
        <div className="my-4 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <svg viewBox="0 0 220 180" className="w-full max-w-[220px]" role="img" aria-label="Hexágono regular com ângulo central A">
            {/* Hexagon centered at (110, 90), r=70 */}
            <polygon
              points="180,90 145,150.6 75,150.6 40,90 75,29.4 145,29.4"
              fill="#eff6ff"
              stroke="#1e293b"
              strokeWidth="2.2"
            />
            {/* Dashed radii */}
            <g stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4,3">
              <line x1="110" y1="90" x2="180" y2="90" />
              <line x1="110" y1="90" x2="145" y2="150.6" />
              <line x1="110" y1="90" x2="75" y2="150.6" />
              <line x1="110" y1="90" x2="40" y2="90" />
              <line x1="110" y1="90" x2="75" y2="29.4" />
              <line x1="110" y1="90" x2="145" y2="29.4" />
            </g>
            {/* Highlighted angle A between right (180,90) and upper-right (145,29.4) */}
            <path d="M 134,90 A 24,24 0 0,0 122,69.2" fill="none" stroke="#2563eb" strokeWidth="2.5" />
            <line x1="110" y1="90" x2="180" y2="90" stroke="#2563eb" strokeWidth="2" />
            <line x1="110" y1="90" x2="145" y2="29.4" stroke="#2563eb" strokeWidth="2" />
            <text x="139" y="79" fontSize="15" fontWeight="800" fill="#1d4ed8">A</text>
          </svg>
          <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Hexágono regular — ângulo central A (Morungaba/SP 2024)
          </span>
        </div>
      );

    case 'charge-planeta':
      return (
        <div className="my-4 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-col items-center justify-between rounded-lg border border-slate-200 bg-white p-3 text-center dark:border-slate-700 dark:bg-slate-800">
            <div className="rounded-2xl bg-amber-100 px-3 py-2 text-xs font-semibold text-slate-900">
              “EU QUERO <strong>TROCAR</strong> ESSE <strong>MUNDO</strong> CHEIO DE PROBLEMAS POR UM <strong>MUNDO MELHOR</strong>.”
            </div>
            <div className="my-3 text-3xl" aria-hidden="true">😟🌍</div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Quadro 1 — Consumidor segurando a Terra degradada</span>
          </div>
          <div className="flex flex-col items-center justify-between rounded-lg border border-slate-200 bg-white p-3 text-center dark:border-slate-700 dark:bg-slate-800">
            <div className="rounded-2xl bg-sky-100 px-3 py-2 text-xs font-semibold text-slate-900">
              “SINTO MUITO, MAS <strong>NÃO</strong> TROCAMOS MERCADORIAS <strong>DANIFICADAS</strong> PELO <strong>MAU USO</strong> DO PRODUTO!”
            </div>
            <div className="my-3 text-3xl" aria-hidden="true">😔🌍</div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Quadro 2 — Resposta vinda do céu (Charge: CAZO, Desejos)</span>
          </div>
        </div>
      );

    case 'cartaz-pe':
      return (
        <div className="my-4 flex flex-col items-center rounded-xl border border-amber-300 bg-gradient-to-b from-amber-50 to-slate-100 p-5 text-center dark:border-amber-700/60 dark:from-slate-800 dark:to-slate-900">
          <div className="mb-2 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            Cartaz de Segurança do Trabalho (Varginha 2025)
          </div>
          <p className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            PÉ descalço ferido pode ser PÉ perdido
          </p>
          <div className="mt-2 rounded bg-rose-700 px-4 py-1 text-sm font-bold tracking-wide text-white">
            NÃO ANDE DESCALÇO
          </div>
        </div>
      );

    case 'planos-internet-table':
      return (
        <div className="my-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-xs uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <tr>
                <th className="px-4 py-2.5">Plano</th>
                <th className="px-4 py-2.5">Franquia</th>
                <th className="px-4 py-2.5">Preço Mensal</th>
                <th className="px-4 py-2.5">Preço por MB Excedente</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-900">
              <tr>
                <td className="px-4 py-2 font-medium">Básico</td>
                <td className="px-4 py-2">2 GB</td>
                <td className="px-4 py-2">R$ 50,00</td>
                <td className="px-4 py-2">R$ 0,80</td>
              </tr>
              <tr>
                <td className="px-4 py-2 font-medium">Essencial</td>
                <td className="px-4 py-2">10 GB</td>
                <td className="px-4 py-2">R$ 89,99</td>
                <td className="px-4 py-2">R$ 0,40</td>
              </tr>
              <tr>
                <td className="px-4 py-2 font-medium">Platinum</td>
                <td className="px-4 py-2">20 GB</td>
                <td className="px-4 py-2">R$ 101,00</td>
                <td className="px-4 py-2">R$ 0,20</td>
              </tr>
              <tr>
                <td className="px-4 py-2 font-medium">Premium</td>
                <td className="px-4 py-2">30 GB</td>
                <td className="px-4 py-2">R$ 129,90</td>
                <td className="px-4 py-2">R$ 0,10</td>
              </tr>
            </tbody>
          </table>
        </div>
      );

    case 'bus-topology':
      return (
        <div className="my-4 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="Diagrama de topologia barramento">
            <line x1="30" y1="60" x2="330" y2="60" stroke="#2563eb" strokeWidth="4" />
            <rect x="20" y="52" width="12" height="16" rx="2" fill="#dc2626" />
            <rect x="328" y="52" width="12" height="16" rx="2" fill="#dc2626" />
            {[80, 150, 220, 285].map((x, idx) => {
              const top = idx % 2 === 0;
              const y = top ? 22 : 98;
              return (
                <g key={x}>
                  <line x1={x} y1="60" x2={x} y2={top ? 34 : 86} stroke="#475569" strokeWidth="2" />
                  <rect x={x - 18} y={y - 12} width="36" height="24" rx="4" fill="#e2e8f0" stroke="#334155" strokeWidth="1.6" />
                  <text x={x} y={y + 4} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1e293b">PC {idx + 1}</text>
                </g>
              );
            })}
          </svg>
        </div>
      );

    case 'ring-topology':
      return (
        <div className="my-4 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <svg viewBox="0 0 260 180" className="w-full max-w-[260px]" role="img" aria-label="Diagrama de topologia em anel">
            <circle cx="130" cy="90" r="58" fill="none" stroke="#2563eb" strokeWidth="3" />
            {[
              [130, 32],
              [185, 72],
              [164, 138],
              [96, 138],
              [75, 72],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="16" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2" />
                <text x={cx} y={cy + 3} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1e3a8a">PC {idx + 1}</text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'mesh-topology':
      return (
        <div className="my-4 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <svg viewBox="0 0 260 180" className="w-full max-w-[260px]" role="img" aria-label="Diagrama de topologia em malha">
            {(() => {
              const pts = [
                [130, 26],
                [202, 74],
                [174, 152],
                [86, 152],
                [58, 74],
              ];
              return (
                <>
                  {pts.map((p1, i) =>
                    pts.slice(i + 1).map((p2, j) => (
                      <line key={`${i}-${j}`} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke="#3b82f6" strokeWidth="1.8" />
                    )),
                  )}
                  {pts.map(([cx, cy], idx) => (
                    <g key={idx}>
                      <circle cx={cx} cy={cy} r="15" fill="#1e40af" />
                      <text x={cx} y={cy + 3} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">N{idx + 1}</text>
                    </g>
                  ))}
                </>
              );
            })()}
          </svg>
        </div>
      );

    default:
      return null;
  }
}

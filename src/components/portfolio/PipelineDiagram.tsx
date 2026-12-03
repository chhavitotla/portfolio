import type { Pipeline } from '@/data/portfolio';

/** A project's architecture as stacked stages, with data flowing down between them. */
export function PipelineDiagram({ pipeline }: { pipeline: Pipeline }) {
  const last = pipeline.length - 1;

  return (
    <ol
      className="flex flex-col items-center"
      aria-label={`Pipeline: ${pipeline.map((c) => c.join(', ')).join(' → ')}`}
    >
      {pipeline.map((column, i) => (
        <li key={column.join()} className="flex flex-col items-center">
          <div className="flex flex-wrap justify-center gap-1">
            {column.map((label) => (
              <span
                key={label}
                className={`rounded-full border-2 border-foreground px-2.5 py-0.5 font-mono text-[11px] ${
                  i === 0 || i === last ? 'bg-sun' : 'bg-card'
                }`}
              >
                {label}
              </span>
            ))}
          </div>
          {i < last && (
            <svg width="2" height="16" className="my-0.5 overflow-visible" aria-hidden>
              <line x1="1" y1="0" x2="1" y2="16" className="stroke-foreground/25" strokeWidth="2" />
              <line x1="1" y1="0" x2="1" y2="16" className="flow-line stroke-accent" strokeWidth="2" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}

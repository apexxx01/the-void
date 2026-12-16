import { HELPLINES } from "@/lib/helplines";

export function HelplineList() {
  return (
    <div className="flex flex-col gap-6">
      {HELPLINES.map((line) => (
        <div
          key={line.id}
          className="flex flex-col gap-2 p-4 border border-white/10 hover:border-white/30 transition-colors"
        >
          <span className="text-sm text-white/50">{line.name}</span>
          <a
            href={`tel:${line.number}`}
            className="text-2xl hover:text-white/80 transition-colors"
            data-testid={`link-call-${line.id}`}
          >
            {line.number}
          </a>
        </div>
      ))}
    </div>
  );
}

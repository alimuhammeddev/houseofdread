import { NotebookPen } from "lucide-react";
import { site } from "@/lib/site";

/**
 * A clearly marked note for the business owner, flagging content that needs confirming
 * before launch. Hidden everywhere by setting `site.showProposalNotes` to false.
 */
export function ProposalNote({ children, tone = "dark", className = "" }: { children: React.ReactNode; tone?: "dark" | "light"; className?: string }) {
  if (!site.showProposalNotes) return null;
  return (
    <aside
      className={`flex gap-3 rounded-2xl border border-dashed p-4 text-sm leading-relaxed ${
        tone === "dark" ? "border-bronze-300/40 text-bronze-200/90" : "border-bronze-600/50 text-bronze-600"
      } ${className}`}
    >
      <NotebookPen className="mt-0.5 size-4 shrink-0" strokeWidth={1.6} aria-hidden />
      <p>
        <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase">Proposal note · </span>
        {children}
      </p>
    </aside>
  );
}

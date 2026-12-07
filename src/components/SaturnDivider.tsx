export function SaturnDivider({ label }: { label?: string }) {
  return (
    <div className="w-full bg-[#060709]">
      <div className="saturn-roll-strip" aria-hidden="true">
        <div className="bg-[#F2EFE9]" />
        <div className="bg-[#060709]" />
        <div className="bg-[#C5A059]" />
        <div className="bg-[#060709]" />
        <div className="bg-[#141922]" />
        <div className="bg-[#D9381E]" />
        <div className="bg-[#060709]" />
      </div>
      {label && (
        <div className="mx-auto flex max-w-[1440px] items-center justify-between border-b border-[#1E2530] px-6 py-2.5 sm:px-12 font-telemetry text-[11px] tracking-[0.18em] text-[#9BA3AE]">
          <span>{label}</span>
          <span className="text-[#C5A059]">DCO-STD-002 // MONOLITH</span>
        </div>
      )}
    </div>
  );
}

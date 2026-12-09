import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import type { BrandDirection } from '../data/directions';

export function DesignMdPanel({ brand }: { brand: BrandDirection }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(brand.designMdRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([brand.designMdRaw], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${brand.id}-DESIGN.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      aria-labelledby="design-md-heading"
      className="py-14 border-t no-print"
      style={{ borderColor: 'var(--brand-outline)' }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-6">
        <div className="max-w-[62ch]">
          <h2 id="design-md-heading" className="type-heading" style={{ color: 'var(--brand-neutral)' }}>
            Validated DESIGN.md Specification
          </h2>
          <p className="type-body mt-2" style={{ color: 'var(--brand-muted)' }}>
            This direction ships with a schema-validated <span className="tabular font-medium" style={{ color: 'var(--brand-neutral)' }}>{brand.designMdPath}</span> verified via <span className="tabular">@google/design.md lint</span> with zero errors and zero contrast warnings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="type-sm inline-flex items-center gap-2 px-4 py-2.5 border cursor-pointer deco-transition"
            style={{
              borderColor: 'var(--brand-outline)',
              color: 'var(--brand-neutral)',
              backgroundColor: 'var(--brand-surface-elevated)',
            }}
          >
            {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
            <span>{copied ? 'Copied spec' : 'Copy DESIGN.md'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="type-sm inline-flex items-center gap-2 px-4 py-2.5 cursor-pointer font-medium deco-transition"
            style={{
              backgroundColor: 'var(--brand-primary)',
              color: 'var(--brand-on-primary)',
            }}
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download DESIGN.md</span>
          </button>
        </div>
      </div>

      <div
        className="border p-6 max-h-[380px] overflow-y-auto"
        style={{
          borderColor: 'var(--brand-outline)',
          backgroundColor: 'var(--brand-surface-elevated)',
        }}
      >
        <pre
          className="type-sm tabular whitespace-pre-wrap break-words font-sans"
          style={{ color: 'var(--brand-muted)' }}
        >
          {brand.designMdRaw}
        </pre>
      </div>
    </section>
  );
}

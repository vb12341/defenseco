import { useState } from "react";
import { MONOLITH_SLABS } from "../data/brands";

export function ThesisMonographSpread() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Clipboard access can be restricted in headless contexts
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1600);
  };

  return (
    <section id="thesis" className="scroll-mt-16 bg-[#060709] py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        {/* Colossal Monograph Section Headline */}
        <h2 className="font-colossal max-w-[16ch] text-[clamp(3.5rem,7.8vw,6.75rem)] leading-[0.9] font-bold tracking-[0.04em] text-[#F2EFE9]">
          Cast in Bronze. Measured by Orbit.
        </h2>

        <p className="mt-8 max-w-[60ch] text-[18px] leading-[1.65] text-[#9BA3AE]">
          Between 1930 and 1969, American civil and aerospace engineering spoke one continuous geometric language: stepped limestone setbacks at Rockefeller Center, cast-bronze winged guardians at Hoover Dam, and black-and-white Saturn V stages rolling toward Pad 39A under xenon searchlights.
        </p>

        {/* Museum Photographic Triptych / Spread */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Cols: Hoover Star-Chamber & Stepped Monolith */}
          <figure className="m-0 flex flex-col justify-between border border-[#1E2530] bg-[#0B0E13] lg:col-span-7">
            <div className="overflow-hidden border-b border-[#1E2530]">
              <img
                src="/images/monolith-star-chamber.jpg"
                alt="Soaring stepped Art Deco monolith above an obsidian floor inlaid with cast-brass orbital trajectory rings"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <figcaption className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-baseline">
              <span className="font-futura text-[14px] font-semibold tracking-[0.16em] text-[#F2EFE9]">
                Civic Monumentality: Stepped Ziggurat & Celestial Meridian
              </span>
              <span className="font-telemetry text-[12px] tracking-[0.12em] text-[#C5A059]">
                PLATE 01 // ARCHITECTURAL AXIS
              </span>
            </figcaption>
          </figure>

          {/* Right 5 Cols: Macro 400-lb Cast Bronze Builder's Plaque */}
          <figure className="m-0 flex flex-col justify-between border border-[#1E2530] bg-[#0B0E13] lg:col-span-5">
            <div className="overflow-hidden border-b border-[#1E2530]">
              <img
                src="/images/monolith-bronze-plaque.jpg"
                alt="Macro studio study of a sculpted cast-bronze eagle crest inset into matte black-anodized titanium"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <figcaption className="p-6">
              <div className="font-futura text-[14px] font-semibold tracking-[0.16em] text-[#F2EFE9]">
                Heraldic Mass: Anodized Titanium & 24k Cast Bronze
              </div>
              <p className="mt-2 text-[15px] leading-[1.55] text-[#9BA3AE]">
                Every emblem is engineered with deep planar relief so it casts crisp chiaroscuro shadow over a hangar lintel or etches cleanly at 16 pixels on a tactical display.
              </p>
            </figcaption>
          </figure>
        </div>

        {/* 80 / 12 / 5 / 3 Tall Architectural Material Monolith Slabs */}
        <div className="mt-24 border-t border-[#1E2530] pt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h3 className="font-futura text-[22px] font-semibold tracking-[0.16em] text-[#F2EFE9]">
              Chromatic Discipline: 80 / 12 / 5 / 3 Material Ratio
            </h3>
            <p className="font-telemetry text-[12px] tracking-[0.14em] text-[#9BA3AE]">
              SELECT ANY ARCHITECTURAL SLAB TO COPY HEX SPECIFICATION
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 border border-[#1E2530] sm:grid-cols-2 lg:grid-cols-5">
            {MONOLITH_SLABS.map((slab, idx) => {
              const isCopied = copiedHex === slab.hex;
              return (
                <button
                  key={slab.hex}
                  type="button"
                  onClick={() => handleCopy(slab.hex)}
                  className={`group flex min-h-[280px] cursor-pointer flex-col justify-between p-6 text-left transition-opacity duration-150 hover:opacity-95 ${
                    idx < 4 ? "border-b border-[#1E2530] lg:border-r lg:border-b-0" : ""
                  }`}
                  style={{ backgroundColor: slab.hex, color: slab.textHex }}
                >
                  <div className="flex items-center justify-between font-telemetry text-[11px] tracking-[0.14em]">
                    <span>{slab.proportion}</span>
                    <span>{isCopied ? "COPIED" : slab.hex}</span>
                  </div>

                  <div className="my-10">
                    <div className="font-colossal text-[34px] leading-[0.95] font-bold tracking-[0.04em]">
                      {slab.name}
                    </div>
                    <div className="mt-2 font-telemetry text-[11px] opacity-80">{slab.token}</div>
                  </div>

                  <p className="text-[14px] leading-[1.5] opacity-85">{slab.provenance}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { Card } from "./ui/Card";
import { SectionTitle } from "./ui/SectionTitle";
import { CertificateModal } from "./ui/CertificateModal";
import { certificates } from "../data/certificates";
import { ArrowUpRightIcon, ZoomIcon } from "./ui/CustomIcons";

export function Certificates() {
  const { dark } = useTheme();
  const [selectedCert, setSelectedCert] = useState<(typeof certificates)[0] | null>(null);

  return (
    <>
      <section id="certificates" className="reveal mx-auto max-w-6xl px-5 py-20">
        <SectionTitle index="07" label="Credentials" title="Certificates &" italicWord="Honors" />

        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
          {certificates.map((cert) => (
            <button
              key={cert.title}
              onClick={() => setSelectedCert(cert)}
              className="group w-full text-left focus:outline-none"
            >
              <Card className="flex h-full flex-col gap-4 p-4">
                <div
                  className={`relative aspect-[1.414] w-full overflow-hidden rounded-[14px] border ${
                    dark ? "border-white/10" : "border-[#1c171e]/10"
                  }`}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">
                      <ZoomIcon size={13} />
                      <span>Inspect</span>
                    </span>
                  </div>
                </div>

                <div className="px-1">
                  <h3 className="font-serif-display text-xl font-semibold transition-colors group-hover:text-[#b86b77] dark:group-hover:text-[#d99ba5]">
                    {cert.title}
                  </h3>
                  <div
                    className={`mt-3 flex items-center justify-between border-t pt-3 font-mono-meta text-[10px] uppercase tracking-widest ${
                      dark
                        ? "border-white/[0.08] text-[#9e93a3]"
                        : "border-[#1c171e]/[0.08] text-[#6e6370]"
                    }`}
                  >
                    <span>Verified</span>
                    <span className="inline-flex items-center gap-1 text-[#b86b77] dark:text-[#d99ba5]">
                      View <ArrowUpRightIcon size={12} />
                    </span>
                  </div>
                </div>
              </Card>
            </button>
          ))}
        </div>
      </section>

      {selectedCert && (
        <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      )}
    </>
  );
}

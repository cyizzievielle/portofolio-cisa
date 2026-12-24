import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { Card } from "./ui/Card";
import { SectionTitle } from "./ui/SectionTitle";
import { CertificateModal } from "./ui/CertificateModal";
import { certificates } from "../data/certificates";
import { ArrowUpRightIcon, ZoomIcon } from "./ui/CustomIcons";
import { MotionReveal, Tilt3DCard } from "./ui/MotionPrimitives";

export function Certificates() {
  const { dark } = useTheme();
  const { t } = useLanguage();
  const [selectedCert, setSelectedCert] = useState<(typeof certificates)[0] | null>(null);

  return (
    <>
      <section id="certificates" className="reveal mx-auto max-w-6xl px-5 py-20">
        <SectionTitle index="07" label={t.certificates.label} title={t.certificates.title} italicWord={t.certificates.italic} />

        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-6">
          {certificates.map((cert, i) => (
            <MotionReveal key={cert.title} delay={i * 0.12}>
              <Tilt3DCard maxTilt={7}>
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="group w-full text-left focus:outline-none"
                >
                  <Card className="flex h-full flex-col gap-3 p-2.5 sm:gap-4 sm:p-4">
                    <div
                      style={{ transform: "translateZ(20px)" }}
                      className={`relative aspect-[1.414] w-full overflow-hidden rounded-[12px] sm:rounded-[14px] border ${
                        dark ? "border-white/10" : "border-[#1c171e]/10"
                      }`}
                    >
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] sm:text-[11px] font-medium text-white backdrop-blur-md">
                          <ZoomIcon size={13} />
                          <span>{t.certificates.inspect}</span>
                        </span>
                      </div>
                    </div>

                    <div className="px-0.5 sm:px-1" style={{ transform: "translateZ(12px)" }}>
                      <h3 className="font-serif-display text-base sm:text-xl font-semibold leading-snug transition-colors group-hover:text-[#b86b77] dark:group-hover:text-[#d99ba5]">
                        {cert.title}
                      </h3>
                      <div
                        className={`mt-2 sm:mt-3 flex items-center justify-between border-t pt-2 sm:pt-3 font-mono-meta text-[9px] sm:text-[10px] uppercase tracking-widest ${
                          dark
                            ? "border-white/[0.08] text-[#9e93a3]"
                            : "border-[#1c171e]/[0.08] text-[#6e6370]"
                        }`}
                      >
                        <span>{t.certificates.verified}</span>
                        <span className="inline-flex items-center gap-1 accent-text">
                          {t.certificates.view} <ArrowUpRightIcon size={11} />
                        </span>
                      </div>
                    </div>
                  </Card>
                </button>
              </Tilt3DCard>
            </MotionReveal>
          ))}
        </div>
      </section>

      {selectedCert && (
        <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      )}
    </>
  );
}

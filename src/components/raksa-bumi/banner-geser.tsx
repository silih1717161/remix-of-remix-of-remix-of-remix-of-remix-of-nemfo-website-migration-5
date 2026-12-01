import { useEffect, useRef, useState } from "react";
import { Link } from "@/lib/wouter";
import { RAKSA_BUMI } from "@/data/raksa-bumi";
import { Button } from "@/components/ui/button";

type Slide = { foto: string; alt: string; label: string; judul: string; teks: string; href: string; tombol: string };

const SLIDES: Slide[] = [
  { foto: RAKSA_BUMI.heroFoto, alt: RAKSA_BUMI.heroAlt, label: RAKSA_BUMI.eyebrow, judul: RAKSA_BUMI.judulUtama, teks: `“${RAKSA_BUMI.semboyan}”`, href: "/raksa-bumi/program", tombol: "Lihat Program" },
  ...RAKSA_BUMI.program.map((p) => ({ foto: p.foto, alt: p.fotoAlt, label: `${p.nomor} · ${p.namaSunda}`, judul: p.judul, teks: p.lokasiGarut, href: `/raksa-bumi/${p.id}`, tombol: "Buka Program" })),
];

const N = SLIDES.length;
const posisi = (n: number, i: number) => {
  const d = (n - i + N) % N;
  return d === 0 ? "tengah" : d === 1 ? "kanan" : d === N - 1 ? "kiri" : "sembunyi";
};

/** Carousel 6 kartu: kartu tengah menonjol, dua di belakang pudar — semuanya di dalam bingkai. */
export function BannerGeserRaksa({ logo }: { logo: string }) {
  const [i, setI] = useState(0);
  const [jalan, setJalan] = useState(false);
  const awal = useRef(0);
  useEffect(() => { setJalan(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (!jalan) return;
    const id = setInterval(() => setI((n) => (n + 1) % N), 5000);
    return () => clearInterval(id);
  }, [jalan]);

  const geser = (d: number) => { setJalan(false); setI((n) => (n + d + N) % N); };
  const pilih = (n: number) => { setJalan(false); setI(n); };

  return (
    <section className="py-2" aria-roledescription="carousel" aria-label="Sorotan Raksa Bumi Garut">
      <div
        className="rb-deck"
        onPointerDown={(e) => { awal.current = e.clientX; setJalan(false); }}
        onPointerUp={(e) => { const d = e.clientX - awal.current; if (Math.abs(d) > 40) geser(d < 0 ? 1 : -1); }}
        onMouseEnter={() => setJalan(false)}
        onFocus={() => setJalan(false)}
      >
        {SLIDES.map((s, n) => {
          const p = posisi(n, i);
          return (
            <article key={n} data-pos={p} aria-roledescription="slide" aria-label={`${n + 1} dari ${N}`} aria-hidden={p === "sembunyi"} inert={p === "sembunyi"}
              className="rb-deck-card overflow-hidden rounded-2xl">
              <img src={s.foto} alt={s.alt} loading={n === 0 ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover" />
              <div className="na-hero-scrim absolute inset-0" />
              <div className="relative flex h-full flex-col items-center justify-end px-3 pb-3 text-center sm:px-5 sm:pb-5">
                {n === 0 && <img src={logo} alt="" width={72} height={72} className="mb-1.5 hidden h-12 w-12 rounded-xl object-cover shadow-2xl sm:mb-3 sm:block sm:h-16 sm:w-16" />}
                <p className="na-mono text-[9px] uppercase tracking-[0.18em] sm:text-[10px]" style={{ color: "var(--na-warm)" }}>{s.label}</p>
                {n === 0
                  ? <h2 className="na-display mt-1 text-sm uppercase leading-tight sm:text-xl lg:text-2xl" style={{ color: "var(--na-hero-ink)" }}>{s.judul}</h2>
                  : <h2 className="na-display mt-1 text-sm uppercase leading-tight sm:text-xl lg:text-2xl" style={{ color: "var(--na-hero-ink)" }}>{s.judul}</h2>}
                <p className="mt-0.5 hidden text-sm font-semibold sm:mt-2 sm:block" style={{ color: "var(--na-hero-muted)" }}>{s.teks}</p>
                <Link href={s.href} tabIndex={p === "tengah" ? 0 : -1} className="na-btn-light mt-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold sm:mt-4 sm:px-5 sm:py-2.5 sm:text-sm">{s.tombol}</Link>
              </div>
              {p !== "tengah" && p !== "sembunyi" && (
                <Button variant="ghost" type="button" onClick={() => pilih(n)} aria-label={`Tampilkan ${s.judul}`} className="rb-side-select absolute inset-0 z-10 h-full w-full cursor-pointer" />
              )}
            </article>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-center gap-1.5">
        {SLIDES.map((s, n) => (
          <Button variant="ghost" key={n} type="button" onClick={() => pilih(n)} aria-label={`Slide ${n + 1}`} aria-current={n === i} className="rb-dot-control" data-aktif={n === i}><span className="rb-dot rb-dot-terang" data-aktif={n === i} /></Button>
        ))}
      </div>
    </section>
  );
}

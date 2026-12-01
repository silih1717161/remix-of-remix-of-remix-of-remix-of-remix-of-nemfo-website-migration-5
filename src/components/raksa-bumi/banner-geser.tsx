import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Link } from "@/lib/wouter";
import { RAKSA_BUMI } from "@/data/raksa-bumi";

type Slide = { foto: string; alt: string; label: string; judul: string; teks: string; href: string; tombol: string };

const SLIDES: Slide[] = [
  { foto: RAKSA_BUMI.heroFoto, alt: RAKSA_BUMI.heroAlt, label: RAKSA_BUMI.eyebrow, judul: RAKSA_BUMI.judulUtama, teks: `“${RAKSA_BUMI.semboyan}”`, href: "#menu-program", tombol: "Lihat Program" },
  ...RAKSA_BUMI.program.map((p) => ({ foto: p.foto, alt: p.fotoAlt, label: `${p.nomor} · ${p.namaSunda}`, judul: p.judul, teks: p.lokasiGarut, href: `/raksa-bumi/${p.id}`, tombol: "Buka Program" })),
];

export function BannerGeserRaksa({ logo }: { logo: string }) {
  const [i, setI] = useState(0);
  const [jalan, setJalan] = useState(false);
  useEffect(() => { setJalan(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (!jalan) return;
    const id = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 5500);
    return () => clearInterval(id);
  }, [jalan]);
  const ke = (n: number) => { setJalan(false); setI((n + SLIDES.length) % SLIDES.length); };
  const s = SLIDES[i]!;

  return (
    <section className="relative h-[min(78vh,640px)] min-h-[460px] overflow-hidden" aria-roledescription="carousel" aria-label="Sorotan Raksa Bumi Garut">
      {SLIDES.map((sl, n) => (
        <img key={n} src={sl.foto} alt={n === i ? sl.alt : ""} aria-hidden={n !== i}
          className="rb-slide-img absolute inset-0 h-full w-full object-cover" data-aktif={n === i} />
      ))}
      <div className="na-hero-scrim absolute inset-0" />
      <div key={i} className="rb-slide-teks relative mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-5 text-center">
        {i === 0 && <img src={logo} alt="" width={88} height={88} className="mb-4 h-20 w-20 rounded-2xl object-cover shadow-2xl sm:h-24 sm:w-24" />}
        <p className="na-mono text-[10px] uppercase tracking-[0.2em] sm:text-xs" style={{ color: "var(--na-warm)" }}>{s.label}</p>
        {i === 0
          ? <h1 className="na-display mt-3 max-w-3xl text-[clamp(1.6rem,5.5vw,3.25rem)] uppercase leading-[1.1]" style={{ color: "var(--na-hero-ink)" }}>{s.judul}</h1>
          : <h2 className="na-display mt-3 max-w-3xl text-[clamp(1.5rem,5vw,3rem)] uppercase leading-[1.1]" style={{ color: "var(--na-hero-ink)" }}>{s.judul}</h2>}
        <p className="mt-3 text-[clamp(0.875rem,2.3vw,1.05rem)] font-semibold" style={{ color: "var(--na-hero-muted)" }}>{s.teks}</p>
        {s.href.startsWith("#")
          ? <a href={s.href} className="na-btn-light mt-6 rounded-full px-6 py-3 text-sm font-bold">{s.tombol}</a>
          : <Link href={s.href} className="na-btn-light mt-6 rounded-full px-6 py-3 text-sm font-bold">{s.tombol}</Link>}
      </div>
      <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-3">
        <button type="button" onClick={() => ke(i - 1)} aria-label="Sebelumnya" className="rb-ctrl"><ChevronLeft className="h-4 w-4" /></button>
        <div className="flex gap-1.5">
          {SLIDES.map((_, n) => (
            <button key={n} type="button" onClick={() => ke(n)} aria-label={`Slide ${n + 1}`} aria-current={n === i} className="rb-dot" data-aktif={n === i} />
          ))}
        </div>
        <button type="button" onClick={() => ke(i + 1)} aria-label="Berikutnya" className="rb-ctrl"><ChevronRight className="h-4 w-4" /></button>
        <button type="button" onClick={() => setJalan((j) => !j)} aria-label={jalan ? "Jeda banner" : "Putar banner"} className="rb-ctrl">
          {jalan ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      </div>
    </section>
  );
}

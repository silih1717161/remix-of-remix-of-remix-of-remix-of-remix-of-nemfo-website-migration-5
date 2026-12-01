import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Link } from "@/lib/wouter";
import { RAKSA_BUMI } from "@/data/raksa-bumi";

type Slide = { foto: string; alt: string; label: string; judul: string; teks: string; href: string; tombol: string };

const SLIDES: Slide[] = [
  { foto: RAKSA_BUMI.heroFoto, alt: RAKSA_BUMI.heroAlt, label: RAKSA_BUMI.eyebrow, judul: RAKSA_BUMI.judulUtama, teks: `“${RAKSA_BUMI.semboyan}”`, href: "/raksa-bumi/program", tombol: "Lihat Program" },
  ...RAKSA_BUMI.program.slice(0, 2).map((p) => ({ foto: p.foto, alt: p.fotoAlt, label: `${p.nomor} · ${p.namaSunda}`, judul: p.judul, teks: p.lokasiGarut, href: `/raksa-bumi/${p.id}`, tombol: "Buka Program" })),
];

/** Carousel 3 kartu dengan kartu samping mengintip (gaya Garut Beans). */
export function BannerGeserRaksa({ logo }: { logo: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [jalan, setJalan] = useState(false);
  useEffect(() => { setJalan(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  const geserKe = (n: number) => {
    const el = track.current;
    const kartu = el?.children[(n + SLIDES.length) % SLIDES.length] as HTMLElement | undefined;
    if (el && kartu) el.scrollTo({ left: kartu.offsetLeft - (el.clientWidth - kartu.clientWidth) / 2, behavior: "smooth" });
  };
  useEffect(() => {
    if (!jalan) return;
    const id = setInterval(() => geserKe(i + 1), 5000);
    return () => clearInterval(id);
  }, [jalan, i]);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const tengah = el.scrollLeft + el.clientWidth / 2;
    let best = 0, jarak = Infinity;
    Array.from(el.children).forEach((c, n) => {
      const h = c as HTMLElement;
      const d = Math.abs(h.offsetLeft + h.clientWidth / 2 - tengah);
      if (d < jarak) { jarak = d; best = n; }
    });
    setI(best);
  };
  const manual = (n: number) => { setJalan(false); geserKe(n); };

  return (
    <section className="py-2" aria-roledescription="carousel" aria-label="Sorotan Raksa Bumi Garut">
      <div ref={track} onScroll={onScroll} className="rb-track flex snap-x snap-mandatory gap-3 overflow-x-auto px-[11vw] sm:gap-4 sm:px-[19vw] lg:px-[27vw]">
        {SLIDES.map((s, n) => (
          <article key={n} aria-roledescription="slide" aria-label={`${n + 1} dari ${SLIDES.length}`} data-aktif={n === i}
            className="rb-kartu-slide relative aspect-video w-[78vw] shrink-0 snap-center overflow-hidden rounded-2xl shadow-xl sm:w-[62vw] lg:w-[46vw]">
            <img src={s.foto} alt={s.alt} loading={n === 0 ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover" />
            <div className="na-hero-scrim absolute inset-0" />
            <div className="relative flex h-full flex-col items-center justify-end px-4 pb-4 text-center sm:pb-6">
              {n === 0 && <img src={logo} alt="" width={72} height={72} className="mb-2 hidden h-14 w-14 sm:block rounded-2xl object-cover shadow-2xl sm:h-16 sm:w-16" />}
              <p className="na-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--na-warm)" }}>{s.label}</p>
              {n === 0
                ? <h1 className="na-display mt-2 text-[clamp(0.95rem,3.6vw,1.9rem)] lg:text-[1.75rem] uppercase leading-[1.1]" style={{ color: "var(--na-hero-ink)" }}>{s.judul}</h1>
                : <h2 className="na-display mt-2 text-[clamp(0.95rem,3.6vw,1.8rem)] lg:text-[1.65rem] uppercase leading-[1.1]" style={{ color: "var(--na-hero-ink)" }}>{s.judul}</h2>}
              <p className="mt-1 hidden text-[clamp(0.8rem,2vw,1rem)] font-semibold sm:block" style={{ color: "var(--na-hero-muted)" }}>{s.teks}</p>
              <Link href={s.href} className="na-btn-light mt-2 rounded-full px-4 py-1.5 text-[11px] sm:mt-4 sm:px-5 sm:py-2.5 font-bold sm:text-sm">{s.tombol}</Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <button type="button" onClick={() => manual(i - 1)} aria-label="Sebelumnya" className="rb-ctrl rb-ctrl-terang"><ChevronLeft className="h-4 w-4" /></button>
        <div className="flex gap-1.5">
          {SLIDES.map((_, n) => (
            <button key={n} type="button" onClick={() => manual(n)} aria-label={`Slide ${n + 1}`} aria-current={n === i} className="rb-dot rb-dot-terang" data-aktif={n === i} />
          ))}
        </div>
        <button type="button" onClick={() => manual(i + 1)} aria-label="Berikutnya" className="rb-ctrl rb-ctrl-terang"><ChevronRight className="h-4 w-4" /></button>
        <button type="button" onClick={() => setJalan((j) => !j)} aria-label={jalan ? "Jeda banner" : "Putar banner"} className="rb-ctrl rb-ctrl-terang">
          {jalan ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      </div>
    </section>
  );
}

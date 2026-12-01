import { useState } from "react";
import { SEO } from "@/components/seo";
import { PetaBentangGarut } from "@/components/raksa-bumi/peta-bentang-garut";
import { PembukaRaksa } from "@/components/raksa-bumi/pembuka-raksa";
import { BannerGeserRaksa } from "@/components/raksa-bumi/banner-geser";
import { MenuGridRaksa } from "@/components/raksa-bumi/menu-grid";
import { SimulasiAksiGarut } from "@/components/raksa-bumi/simulasi-aksi";
import {
  RAKSA_BUMI,
  ZONA_FILTER,
  filterProgramGarut,
  raksaBumiConsultUrl,
  raksaBumiProgramWaUrl,
  type ZonaGarut,
} from "@/data/raksa-bumi";
import { Link } from "@/lib/wouter";
import { ArrowLeft, ArrowUpRight, Check, MapPin } from "lucide-react";
import raksaBumiLogoAsset from "@/assets/raksa-bumi-logo.jpg.asset.json";
const raksaBumiLogo = raksaBumiLogoAsset.url;

export default function RaksaBumiPage() {
  const [zonaAktif, setZonaAktif] = useState<ZonaGarut>("semua");
  const daftarProgram = filterProgramGarut(zonaAktif);
  const waUmum = raksaBumiConsultUrl();

  return (
    <div className="na-page min-h-screen overflow-x-clip">
      <PembukaRaksa logo={raksaBumiLogo} />
      <SEO
        title="Raksa Bumi Garut — Program Lingkungan"
        description={RAKSA_BUMI.subjudul}
        keywords="Raksa Bumi Garut, program lingkungan Garut, tanam pohon, bersih sungai, acara minim sampah, kolaborasi CSR"
        path="/raksa-bumi"
      />

      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{ borderColor: "var(--na-border)", backgroundColor: "color-mix(in oklab, var(--na-bg) 88%, transparent)" }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/program"
              className="inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-75"
              style={{ color: "var(--na-muted)" }}
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Program
            </Link>
            <span className="h-4 w-px" style={{ backgroundColor: "var(--na-border)" }} aria-hidden="true" />
            <span className="inline-flex items-center gap-2 text-sm font-bold tracking-tight">
              <img
                src={raksaBumiLogo}
                alt="Logo Raksa Bumi Garut"
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg object-cover"
              />
              {RAKSA_BUMI.nama}
            </span>
          </div>
          <a
            href={waUmum}
            target="_blank"
            rel="noopener noreferrer"
            className="na-btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition"
          >
            Ikut Aksi <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main>
        <BannerGeserRaksa logo={raksaBumiLogo} />
        <MenuGridRaksa />

        <PetaBentangGarut />

        <section id="program-garut" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="na-mono text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--na-accent)" }}>
                Program Khusus Garut
              </p>
              <h2 className="na-display mt-2 text-[clamp(1.35rem,4vw,2.25rem)] leading-tight">
                Lima Program yang Pas untuk Alam Garut
              </h2>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter wilayah program Garut">
              {ZONA_FILTER.map((zona) => (
                <button
                  key={zona.id}
                  type="button"
                  role="tab"
                  aria-selected={zonaAktif === zona.id}
                  data-aktif={zonaAktif === zona.id}
                  onClick={() => setZonaAktif(zona.id)}
                  className="na-pill rounded-full px-4 py-2 text-xs font-bold transition"
                >
                  {zona.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {daftarProgram.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-3xl border"
                style={{ borderColor: "var(--na-border)", backgroundColor: "var(--na-surface)" }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.foto}
                    alt={item.fotoAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="na-hero-scrim absolute inset-0" />
                  <div className="absolute bottom-4 left-5 right-5">
                    <span className="na-mono text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: "var(--na-warm)" }}>
                      {item.nomor} · {item.namaSunda}
                    </span>
                    <h3 className="na-display mt-1 text-2xl font-bold" style={{ color: "var(--na-hero-ink)" }}>
                      {item.judul}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: "var(--na-accent)" }}>
                    <MapPin className="h-3.5 w-3.5 shrink-0" /> {item.lokasiGarut}
                  </p>
                  <p className="mt-3 text-sm leading-6" style={{ color: "var(--na-ink)" }}>
                    {item.ringkas}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {item.kegiatan.map((k) => (
                      <li key={k} className="flex items-start gap-2 text-xs leading-5 sm:text-sm" style={{ color: "var(--na-muted)" }}>
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: "var(--na-accent)" }} />
                        {k}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <a
                      href={raksaBumiProgramWaUrl(`${item.namaSunda} — ${item.judul}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline"
                      style={{ color: "var(--na-accent)" }}
                    >
                      Ikut {item.namaSunda} <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <SimulasiAksiGarut />

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="na-display text-[clamp(1.35rem,4vw,2.25rem)] leading-tight">Cara Bergabung</h2>
            <p className="mt-3 text-sm leading-6 sm:text-base" style={{ color: "var(--na-muted)" }}>
              Pilih jalur yang sesuai — tim kami akan membalas lewat WhatsApp untuk menyepakati jadwal dan kebutuhan kegiatan.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {RAKSA_BUMI.kolaborasi.map((jalur) => (
              <div
                key={jalur.id}
                className="flex flex-col justify-between rounded-2xl border p-6"
                style={{ borderColor: "var(--na-border)", backgroundColor: "var(--na-surface)" }}
              >
                <div>
                  <h3 className="na-display text-2xl font-bold">{jalur.judul}</h3>
                  <p className="mt-2.5 text-sm leading-6" style={{ color: "var(--na-muted)" }}>
                    {jalur.ringkas}
                  </p>
                </div>
                <a
                  href={raksaBumiConsultUrl(jalur.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="na-btn-primary mt-6 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition"
                >
                  {jalur.aksi} <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t" style={{ borderColor: "var(--na-border)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-xs sm:px-6 lg:px-8" style={{ color: "var(--na-muted)" }}>
          <span className="inline-flex items-center gap-2.5 font-semibold" style={{ color: "var(--na-ink)" }}>
            <img
              src={raksaBumiLogo}
              alt="Logo Raksa Bumi Garut"
              loading="lazy"
              width={36}
              height={36}
              className="h-9 w-9 rounded-lg object-cover"
            />
            {RAKSA_BUMI.nama} · Program Lingkungan
          </span>
          <Link href="/program" className="font-semibold underline-offset-4 hover:underline" style={{ color: "var(--na-accent)" }}>
            Kembali ke semua Program
          </Link>
        </div>
      </footer>
    </div>
  );
}
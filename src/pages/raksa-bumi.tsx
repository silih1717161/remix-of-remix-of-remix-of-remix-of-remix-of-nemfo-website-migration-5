import { SEO } from "@/components/seo";
import { RAKSA_BUMI, raksaBumiConsultUrl } from "@/data/raksa-bumi";
import { Link } from "@/lib/wouter";
import { ArrowLeft, ArrowUpRight, Leaf, Sprout } from "lucide-react";

export default function RaksaBumiPage() {
  const waUmum = raksaBumiConsultUrl();

  return (
    <div className="na-page min-h-screen overflow-x-clip">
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
            <span className="inline-flex items-center gap-1.5 text-sm font-bold tracking-tight">
              <Leaf className="h-4 w-4" style={{ color: "var(--na-accent)" }} />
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
        <section className="relative flex min-h-[78vh] items-end overflow-hidden">
          <img
            src={RAKSA_BUMI.heroFoto}
            alt={RAKSA_BUMI.heroAlt}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="na-hero-scrim absolute inset-0" />
          <div className="relative mx-auto w-full max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pb-20 lg:px-8">
            <p
              className="na-mono text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: "var(--na-warm)" }}
            >
              {RAKSA_BUMI.eyebrow}
            </p>
            <h1
              className="na-display mt-3 max-w-3xl text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
              style={{ color: "var(--na-hero-ink)" }}
            >
              {RAKSA_BUMI.judulUtama}
            </h1>
            <p
              className="mt-5 max-w-xl text-base leading-7 sm:text-lg"
              style={{ color: "var(--na-hero-muted)" }}
            >
              {RAKSA_BUMI.subjudul}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={raksaBumiConsultUrl("csr")}
                target="_blank"
                rel="noopener noreferrer"
                className="na-btn-light inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition"
              >
                Ajukan Kolaborasi <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#pilar-aksi"
                className="na-btn-outline-light inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold backdrop-blur-sm transition"
              >
                Lihat Pilar Aksi
              </a>
            </div>
          </div>
        </section>

        <section id="pilar-aksi" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="na-display text-3xl font-bold tracking-tight sm:text-4xl">Empat Pilar Aksi</h2>
            <p className="mt-3 text-sm leading-6 sm:text-base" style={{ color: "var(--na-muted)" }}>
              Setiap kegiatan dirancang agar mudah diikuti warga, berdampak nyata di lapangan, dan terbuka untuk dikolaborasikan bersama mitra.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {RAKSA_BUMI.pilar.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border p-6"
                style={{ borderColor: "var(--na-border)", backgroundColor: "var(--na-surface)" }}
              >
                <span className="na-mono text-xs font-bold" style={{ color: "var(--na-accent)" }}>
                  {item.nomor}
                </span>
                <h3 className="na-display mt-2 text-2xl font-bold">{item.judul}</h3>
                <p className="mt-2 text-sm leading-6" style={{ color: "var(--na-ink)" }}>
                  {item.ringkas}
                </p>
                <p className="mt-2 text-sm leading-6" style={{ color: "var(--na-muted)" }}>
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section style={{ backgroundColor: "var(--na-band)" }}>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="na-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Fokus Lapangan & Gerakan Bersama
                </h2>
                <p className="mt-3 text-sm leading-6 sm:text-base" style={{ color: "var(--na-muted)" }}>
                  Lokasi dan jadwal aksi disesuaikan bersama komunitas setempat serta mitra yang ingin terlibat.
                </p>
                <dl className="mt-8 space-y-6">
                  {RAKSA_BUMI.fokus.map((wilayah) => (
                    <div key={wilayah.id} className="border-l-2 pl-4" style={{ borderColor: "var(--na-accent)" }}>
                      <dt className="na-mono text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: "var(--na-accent)" }}>
                        {wilayah.label}
                      </dt>
                      <dd className="mt-1 text-lg font-bold">{wilayah.judul}</dd>
                      <dd className="mt-1 text-sm leading-6" style={{ color: "var(--na-muted)" }}>
                        {wilayah.ringkas}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <img
                  src={RAKSA_BUMI.fotoTanam}
                  alt={RAKSA_BUMI.fotoTanamAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover sm:col-span-2"
                />
                <img
                  src={RAKSA_BUMI.fotoSungai}
                  alt={RAKSA_BUMI.fotoSungaiAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover sm:col-span-2"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="na-display text-3xl font-bold tracking-tight sm:text-4xl">Cara Bergabung</h2>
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
          <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: "var(--na-ink)" }}>
            <Sprout className="h-4 w-4" style={{ color: "var(--na-accent)" }} />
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
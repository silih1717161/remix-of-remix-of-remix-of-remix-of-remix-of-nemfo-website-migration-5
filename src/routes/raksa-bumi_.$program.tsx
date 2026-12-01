import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { RAKSA_BUMI } from "@/data/raksa-bumi";

export const Route = createFileRoute("/raksa-bumi_/$program")({
  head: ({ params }) => {
    const p = RAKSA_BUMI.program.find((x) => x.id === params.program);
    const title = p ? `${p.namaSunda} — Raksa Bumi Garut` : "Program — Raksa Bumi Garut";
    return {
      meta: [
        { title },
        { name: "description", content: p?.ringkas ?? "Program lingkungan Raksa Bumi Garut." },
        { property: "og:title", content: title },
        ...(p ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: NempoShell,
});

import type { Metadata } from "next";
import Link from "next/link";

type Lang = "pt" | "en" | "es";

const T: Record<Lang, Record<string, string>> = {
    pt: {
        kicker: "Rascunho · conceito não afiliado",
        title: "O hambúrguer que se monta",
        lead: "Uma ideia para o site de um restaurante: enquanto o cliente faz scroll, o prato monta-se camada a camada, cada uma com uma frase sobre como é feito, e no fim o pedido segue organizado para o WhatsApp.",
        note: "É um rascunho para mostrar a intenção. As fotos são ilustrativas (Unsplash) e o 3D é de demonstração; a versão final usa as fotos reais do restaurante. Conceito preparado por Neil Michael como proposta, sem ligação oficial ao BBQ House.",
        back: "Ver todos os links",
        talk: "Falar no WhatsApp",
    },
    en: {
        kicker: "Draft · unaffiliated concept",
        title: "The burger that builds itself",
        lead: "An idea for a restaurant website: as the customer scrolls, the dish builds layer by layer, each with a line about how it is made, and the order goes to WhatsApp already organised.",
        note: "This is a draft to show the intent. Photos are illustrative (Unsplash) and the 3D is a demo; the final version uses the restaurant's real photos. Concept prepared by Neil Michael as a proposal, with no official link to BBQ House.",
        back: "See all links",
        talk: "Chat on WhatsApp",
    },
    es: {
        kicker: "Borrador · concepto no afiliado",
        title: "La hamburguesa que se monta",
        lead: "Una idea para el sitio de un restaurante: mientras el cliente hace scroll, el plato se monta capa a capa, cada una con una frase sobre cómo se hace, y el pedido llega organizado a WhatsApp.",
        note: "Es un borrador para mostrar la intención. Las fotos son ilustrativas (Unsplash) y el 3D es de demostración; la versión final usa las fotos reales del restaurante. Concepto preparado por Neil Michael como propuesta, sin vínculo oficial con BBQ House.",
        back: "Ver todos los enlaces",
        talk: "Hablar por WhatsApp",
    },
};

export const metadata: Metadata = {
    title: "Rascunho — o hambúrguer que se monta · Neil Michael",
    robots: { index: false, follow: false },
};

export default async function BbqDemoPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const lang: Lang = (["pt", "en", "es"].includes(locale) ? locale : "pt") as Lang;
    const t = T[lang];

    return (
        <main className="min-h-[calc(100vh-4rem)] flex justify-center px-4 py-10">
            <div className="w-full max-w-3xl grid md:grid-cols-[300px_1fr] gap-8 items-start">
                <video src="/demos/bbq-house-montra.mp4" poster="/demos/bbq-house-poster.jpg" controls playsInline preload="metadata"
                       className="w-full max-w-[300px] mx-auto rounded-2xl border border-border shadow-lg bg-black aspect-[9/16]" />
                <div className="space-y-4">
                    <p className="inline-block rounded-full border border-amber-500/50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-600">{t.kicker}</p>
                    <h1 className="text-3xl font-bold tracking-tight">{t.title}</h1>
                    <p className="text-muted-foreground">{t.lead}</p>
                    <p className="text-sm rounded-lg bg-primary/5 border border-primary/10 p-4">{t.note}</p>
                    <div className="flex flex-wrap gap-3 pt-2">
                        <a href="https://wa.me/258844298407" target="_blank" rel="noopener" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">{t.talk}</a>
                        <Link href={`/${lang}/links`} className="rounded-lg border border-border px-4 py-2 text-sm font-semibold">{t.back}</Link>
                    </div>
                </div>
            </div>
        </main>
    );
}

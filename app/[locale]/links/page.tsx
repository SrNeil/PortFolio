import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Briefcase, FileText, Github, Linkedin, Mail, MessageCircle, PlayCircle } from "lucide-react";

type Lang = "pt" | "en" | "es";

const T: Record<Lang, Record<string, string>> = {
    pt: {
        title: "Neil Michael",
        role: "Desenvolvedor Full-Stack · Maputo",
        intro: "Tudo num só sítio. Escolha o que quer ver.",
        portfolio: "Portfólio",
        portfolioSub: "Projectos, serviços e experiência",
        cv: "Currículo (PDF)",
        cvSub: "Escolha a língua",
        linkedin: "LinkedIn",
        github: "GitHub",
        whatsapp: "WhatsApp",
        email: "Email",
        demos: "Demonstrações",
        bbq: "Conceito para restaurante: o hambúrguer que se monta",
        bbqSub: "Vídeo de 35 s · rascunho",
    },
    en: {
        title: "Neil Michael",
        role: "Full-Stack Developer · Maputo",
        intro: "Everything in one place. Pick what you want to see.",
        portfolio: "Portfolio",
        portfolioSub: "Projects, services and experience",
        cv: "Résumé (PDF)",
        cvSub: "Choose the language",
        linkedin: "LinkedIn",
        github: "GitHub",
        whatsapp: "WhatsApp",
        email: "Email",
        demos: "Demos",
        bbq: "Restaurant concept: the burger that builds itself",
        bbqSub: "35 s video · draft",
    },
    es: {
        title: "Neil Michael",
        role: "Desarrollador Full-Stack · Maputo",
        intro: "Todo en un solo lugar. Elija lo que quiere ver.",
        portfolio: "Portafolio",
        portfolioSub: "Proyectos, servicios y experiencia",
        cv: "Currículum (PDF)",
        cvSub: "Elija el idioma",
        linkedin: "LinkedIn",
        github: "GitHub",
        whatsapp: "WhatsApp",
        email: "Email",
        demos: "Demostraciones",
        bbq: "Concepto para restaurante: la hamburguesa que se monta",
        bbqSub: "Vídeo de 35 s · borrador",
    },
};

const CV = [
    { code: "PT", label: "Português" },
    { code: "EN", label: "English" },
    { code: "ES", label: "Español" },
    { code: "FR", label: "Français" },
];

export const metadata: Metadata = {
    title: "Neil Michael — Links",
    description: "Portfólio, CV (PT, EN, ES, FR), LinkedIn, GitHub e contactos de Neil Michael.",
};

const row =
    "flex items-center gap-4 w-full rounded-xl border border-border bg-card px-5 py-4 transition-colors hover:border-primary hover:bg-primary/5";

export default async function LinksPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const lang: Lang = (["pt", "en", "es"].includes(locale) ? locale : "pt") as Lang;
    const t = T[lang];
    const mine = lang.toUpperCase();

    return (
        <main className="min-h-[calc(100vh-4rem)] flex justify-center px-4 py-12">
            <div className="w-full max-w-md space-y-6">
                <header className="text-center space-y-3">
                    <Image src="/neil-michael-384.webp" alt="Neil Michael" width={112} height={112} className="mx-auto rounded-full border-4 border-primary/20" priority />
                    <h1 className="text-3xl font-bold tracking-tight">{t.title}</h1>
                    <p className="text-muted-foreground">{t.role}</p>
                    <p className="text-sm">{t.intro}</p>
                </header>

                <Link href={`/${lang}`} className={row}>
                    <Briefcase className="h-6 w-6 text-primary" />
                    <span><span className="block font-semibold">{t.portfolio}</span><span className="text-sm text-muted-foreground">{t.portfolioSub}</span></span>
                </Link>

                <div className="rounded-xl border border-border bg-card px-5 py-4">
                    <div className="flex items-center gap-4 mb-3">
                        <FileText className="h-6 w-6 text-primary" />
                        <span><span className="block font-semibold">{t.cv}</span><span className="text-sm text-muted-foreground">{t.cvSub}</span></span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        {CV.map((c) => (
                            <a key={c.code} href={`/cv/Neil_Michael_CV_${c.code}.pdf`} target="_blank" rel="noopener" title={c.label}
                               className={`rounded-lg border py-2 text-center text-sm font-semibold transition-colors hover:bg-primary hover:text-primary-foreground ${c.code === mine ? "border-primary bg-primary/10" : "border-border"}`}>
                                {c.code}
                            </a>
                        ))}
                    </div>
                </div>

                <a href="https://www.linkedin.com/in/neil-michael-639b72231" target="_blank" rel="noopener" className={row}>
                    <Linkedin className="h-6 w-6 text-primary" /><span className="font-semibold">{t.linkedin}</span>
                </a>
                <a href="https://github.com/SrNeil" target="_blank" rel="noopener" className={row}>
                    <Github className="h-6 w-6 text-primary" /><span className="font-semibold">{t.github}</span>
                </a>
                <a href="https://wa.me/258844298407" target="_blank" rel="noopener" className={row}>
                    <MessageCircle className="h-6 w-6 text-primary" /><span><span className="block font-semibold">{t.whatsapp}</span><span className="text-sm text-muted-foreground">+258 84 429 8407</span></span>
                </a>
                <a href="mailto:neilnisiofrancelinomichael@gmail.com" className={row}>
                    <Mail className="h-6 w-6 text-primary" /><span className="font-semibold">{t.email}</span>
                </a>

                <h2 className="pt-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">{t.demos}</h2>
                <Link href={`/${lang}/demo/bbq-house`} className={row}>
                    <PlayCircle className="h-6 w-6 text-primary" />
                    <span><span className="block font-semibold">{t.bbq}</span><span className="text-sm text-muted-foreground">{t.bbqSub}</span></span>
                </Link>
            </div>
        </main>
    );
}

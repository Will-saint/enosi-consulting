import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { SITE_URL } from "@/lib/constants";
import { projets, getProjet, type Media } from "../projets";
import "../fondu.css";

const VERT = "#1a9e5c";
const SERIF = "'Playfair Display', Georgia, serif";
const MUET = "rgba(30,30,30,0.55)";
const carte = { background: "#fff", borderRadius: "1.25rem", boxShadow: "0 18px 50px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.05)" };

// La vidéo d'abord : en deux colonnes sur ordinateur, titre puis vidéo puis étapes sur téléphone.
const STYLE = `
.labo-hero{display:grid;grid-template-columns:minmax(0,34rem) minmax(0,1fr);grid-template-areas:"m t" "m e";column-gap:3.5rem;align-content:center}
.labo-hero .m{grid-area:m;align-self:start}
.labo-hero .t{grid-area:t;align-self:end}
.labo-hero .e{grid-area:e;align-self:start}
@media (max-width:820px){.labo-hero{grid-template-columns:1fr;grid-template-areas:"t" "m" "e";row-gap:1.5rem}}
`;

export function generateStaticParams() {
  return projets.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjet(slug);
  if (!p) return {};
  const title = `${p.titre.replace(/\.$/, "")} — Le labo Enosi Consulting`;
  return { title, description: p.description, openGraph: { title, description: p.description, url: `${SITE_URL}/labo/${p.slug}` } };
}

function Illustration({ media }: { media: Media }) {
  if (media.kind === "video") {
    return (
      <video src={media.src} poster={media.poster} autoPlay muted loop playsInline controls
        aria-label="L'outil présenté en vidéo de 30 secondes"
        style={{ width: "100%", aspectRatio: "4 / 5", borderRadius: "1.25rem", background: "#111", display: "block", boxShadow: "0 24px 60px rgba(0,0,0,0.18)" }} />
    );
  }
  const lignes = [
    ["Offre repérée", "Contrôleur de gestion de transition · PME industrielle · 6 mois"],
    ["Ce que demande l'offre", "clôture mensuelle · consolidation · tableaux de bord"],
    ["CV adapté", "3 expériences remontées · 0 ligne ajoutée hors CV maître"],
    ["Statut", "dossier prêt · en attente de validation"],
  ];
  return (
    <div style={{ ...carte, overflow: "hidden" }}>
      {lignes.map(([k, v], i) => (
        <div key={k} style={{ padding: "1.1rem 1.4rem", borderTop: i ? "1px solid #eee9df" : "none", display: "grid", gap: "0.3rem" }}>
          <span style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: VERT, fontWeight: 600 }}>{k}</span>
          <span style={{ fontSize: "1.02rem", color: "#111" }}>{v}</span>
        </div>
      ))}
    </div>
  );
}

export default async function ProjetPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProjet(slug);
  if (!p) notFound();
  const autres = projets.filter((x) => x.slug !== p.slug);
  const demo = p.media.kind === "video" ? p.media.demo : undefined;

  return (
    <>
      <Navbar />
      {/* placée dans l'en-tête par React : le fondu est actif même quand fondu.css n'est pas encore en cache */}
      <style href="labo-fondu" precedence="high">{"@view-transition{navigation:auto}"}</style>
      <style>{STYLE}</style>
      <main style={{ background: "#F8F7F4", minHeight: "100vh" }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "6.5rem 1.5rem 3rem" }}>
          <Link href="/labo" style={{ fontSize: "0.8rem", color: "rgba(30,30,30,0.45)", textDecoration: "none" }}>← Le labo</Link>

          <section className="labo-hero" style={{ marginTop: "1.75rem" }}>
            <div className="m"><Illustration media={p.media} /></div>
            <div className="t">
              <p style={{ margin: "0 0 1rem", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: VERT, fontWeight: 600 }}>{p.etiquette}</p>
              <h1 style={{ fontFamily: SERIF, fontSize: "clamp(2rem,3.4vw,2.9rem)", fontWeight: 700, lineHeight: 1.06, color: "#0f0f0f", margin: 0 }}>
                {p.titre}<br /><span style={{ color: VERT }}>{p.suite}</span>
              </h1>
            </div>
            <div className="e">
              <ol style={{ listStyle: "none", padding: 0, margin: "1.6rem 0 1.8rem", display: "grid", gap: "0.9rem" }}>
                {p.etapes.map((e, i) => (
                  <li key={e.titre} style={{ display: "grid", gridTemplateColumns: "2rem 1fr", gap: "0.2rem" }}>
                    <span style={{ fontFamily: SERIF, color: VERT, fontWeight: 700, fontSize: "1.35rem", lineHeight: 1.25 }}>{i + 1}</span>
                    <span style={{ color: "#2a2a2a", lineHeight: 1.55 }}><b style={{ color: "#111" }}>{e.titre}.</b> {e.texte}</span>
                  </li>
                ))}
              </ol>
              {demo && (
                <a href={demo} style={{ display: "inline-block", padding: "0.9rem 1.8rem", borderRadius: "2rem", background: VERT, color: "#fff", fontWeight: 600, textDecoration: "none", fontSize: "1.05rem" }}>
                  Essayer l&apos;outil →
                </a>
              )}
              <p style={{ fontSize: "0.82rem", color: MUET, margin: "1rem 0 0", lineHeight: 1.6 }}>{p.mention}</p>
            </div>
          </section>

          <section style={{ margin: "4.5rem 0 3rem", maxWidth: "42rem" }}>
            <h2 style={{ fontFamily: SERIF, fontSize: "clamp(1.6rem,3vw,2.1rem)", margin: "0 0 1.2rem" }}>L&apos;histoire</h2>
            {p.histoire.map((t) => (
              <p key={t.slice(0, 20)} style={{ fontSize: "1.1rem", lineHeight: 1.75, color: "#2a2a2a", margin: "0 0 1.2rem" }}>{t}</p>
            ))}
          </section>

          <section style={{ background: "#0f1f17", color: "#eef3ef", borderRadius: "1.25rem", padding: "2.4rem clamp(1.4rem,4vw,3rem)", margin: "0 0 3rem" }}>
            <p style={{ margin: "0 0 0.9rem", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#7fd3a6", fontWeight: 600 }}>Et en finance ?</p>
            <p style={{ margin: 0, fontFamily: SERIF, fontSize: "clamp(1.25rem,2.4vw,1.6rem)", lineHeight: 1.45 }}>{p.finance}</p>
          </section>

          <p style={{ color: MUET, fontSize: "0.9rem", margin: "0 0 4rem" }}>
            <b style={{ color: "#333" }}>Construit avec :</b> {p.outils.join(" · ")}
          </p>

          <section style={{ textAlign: "center", padding: "3rem 0", borderTop: "1px solid rgba(0,0,0,0.07)" }}>
            <h2 style={{ fontFamily: SERIF, fontSize: "clamp(1.7rem,3vw,2.3rem)", margin: "0 0 0.8rem" }}>Et chez vous, quel contrôle tourne encore à la main ?</h2>
            <p style={{ color: MUET, margin: "0 auto 1.8rem", maxWidth: "34rem", lineHeight: 1.7 }}>
              Douze questions, trois minutes : le diagnostic gratuit montre où l&apos;automatisation ferait gagner du temps sans perdre le contrôle.
            </p>
            <Link href="/diagnostic" style={{ display: "inline-block", padding: "0.9rem 2rem", borderRadius: "2rem", background: `linear-gradient(135deg, ${VERT}, #157a47)`, color: "#fff", fontWeight: 600, textDecoration: "none" }}>
              Faire le diagnostic →
            </Link>
          </section>

          <nav aria-label="Autres outils du labo" style={{ paddingBottom: "2rem" }}>
            <p style={{ fontWeight: 600, margin: "0 0 1rem" }}>Les autres outils du labo</p>
            <div style={{ display: "flex", gap: "1rem", overflowX: "auto", paddingBottom: "0.5rem" }}>
              {autres.map((a) => (
                <a key={a.slug} href={`/labo/${a.slug}`} style={{ flex: "0 0 9.5rem", textDecoration: "none", color: VERT, fontWeight: 600, fontSize: "0.85rem", lineHeight: 1.35 }}>
                  {a.media.kind === "video" ? (
                    <video src={a.media.src} poster={a.media.poster} muted loop autoPlay playsInline preload="metadata" aria-hidden
                      style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "0.75rem", display: "block", marginBottom: "0.45rem", background: "#111" }} />
                  ) : (
                    <span style={{ display: "block", aspectRatio: "4 / 5", borderRadius: "0.75rem", marginBottom: "0.45rem", background: "#0f1f17" }} />
                  )}
                  {a.etiquette}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}

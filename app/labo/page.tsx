import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { SITE_URL } from "@/lib/constants";
import { projets, type Projet } from "./projets";
import "./fondu.css";

const VERT = "#1a9e5c";
const SERIF = "'Playfair Display', Georgia, serif";
const description = "Des outils que nous avons construits, sur des données publiques réelles : défaillances d'entreprises, prix de l'électricité, immobilier, point mort d'un jeu vidéo, présidentielle, recherche de missions.";

export const metadata: Metadata = {
  title: "Le labo — Enosi Consulting",
  description,
  openGraph: { title: "Le labo — Enosi Consulting", description, url: `${SITE_URL}/labo` },
};

// Toute la carte ouvre l'outil (lien du titre étiré sur la carte) ; « L'histoire de l'outil » passe au-dessus.
const STYLE = `
.lc{position:relative;display:flex;flex-direction:column;gap:.7rem}
.lc-media{border-radius:1.1rem;overflow:hidden;background:#111;box-shadow:0 18px 44px rgba(0,0,0,.14);transition:transform .45s cubic-bezier(.16,1,.3,1),box-shadow .45s}
.lc-media video{width:100%;aspect-ratio:4/5;object-fit:cover;display:block;transition:transform .7s cubic-bezier(.16,1,.3,1)}
.lc:hover .lc-media{transform:translateY(-6px);box-shadow:0 30px 64px rgba(0,0,0,.22)}
.lc:hover .lc-media video{transform:scale(1.035)}
.lc-et{font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;color:${VERT};font-weight:600;margin-top:.35rem}
.lc h2{font-family:${SERIF};font-size:1.45rem;font-weight:700;line-height:1.15;margin:0}
.lc-lien{color:#111;text-decoration:none}
.lc-lien::after{content:"";position:absolute;inset:0;border-radius:1.1rem}
.lc-lien:focus-visible::after{outline:2px solid ${VERT};outline-offset:6px}
.lc-desc{margin:0;color:rgba(30,30,30,.58);line-height:1.6;font-size:.95rem;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.lc-bas{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-top:.2rem}
.lc-cta{color:${VERT};font-weight:600}
.lc-fl{display:inline-block;transition:transform .25s}
.lc:hover .lc-fl{transform:translateX(5px)}
.lc-histoire{position:relative;z-index:1;font-size:.85rem;color:rgba(30,30,30,.55);text-decoration:none;border-bottom:1px solid rgba(30,30,30,.2)}
.lc-histoire:hover{color:#111;border-color:#111}
@media (prefers-reduced-motion:reduce){.lc-media,.lc-media video,.lc-fl{transition:none}.lc:hover .lc-media,.lc:hover .lc-media video,.lc:hover .lc-fl{transform:none}}
`;

function Carte({ p }: { p: Projet }) {
  const m = p.media;
  const demo = m.kind === "video" ? m.demo : undefined;
  return (
    <article className="lc">
      <div className="lc-media">
        {m.kind === "video" ? (
          <video src={m.src} poster={m.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden />
        ) : (
          <div style={{ aspectRatio: "4 / 5", background: "#0f1f17", color: "#b9d6c5", padding: "1.75rem", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "0.6rem" }}>
            <span style={{ fontFamily: SERIF, fontSize: "1.6rem", color: "#fff", lineHeight: 1.15 }}>{p.titre} {p.suite}</span>
            <span style={{ fontSize: "0.9rem" }}>Pas de démonstration en ligne : l&apos;outil travaille sur des données personnelles.</span>
          </div>
        )}
      </div>
      <span className="lc-et">{p.etiquette}</span>
      <h2><a className="lc-lien" href={demo ?? `/labo/${p.slug}`}>{p.titre} <span style={{ color: VERT }}>{p.suite}</span></a></h2>
      <p className="lc-desc">{p.description}</p>
      <div className="lc-bas">
        <span className="lc-cta" aria-hidden>{demo ? "Ouvrir l'outil" : "Voir la fiche"} <span className="lc-fl">→</span></span>
        {demo && <a className="lc-histoire" href={`/labo/${p.slug}`}>L&apos;histoire de l&apos;outil</a>}
      </div>
    </article>
  );
}

export default function LaboPage() {
  return (
    <>
      <Navbar />
      {/* placée dans l'en-tête par React : le fondu est actif même quand fondu.css n'est pas encore en cache */}
      <style href="labo-fondu" precedence="high">{"@view-transition{navigation:auto}"}</style>
      <style>{STYLE}</style>
      <main style={{ background: "#F8F7F4", minHeight: "100vh" }}>
        <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "7rem 1.5rem 5rem" }}>
          <p style={{ margin: "0 0 1rem", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: VERT, fontWeight: 600 }}>Le labo</p>
          <h1 style={{ fontFamily: SERIF, fontSize: "clamp(2.4rem,5.5vw,4.4rem)", fontWeight: 700, lineHeight: 1.05, margin: 0 }}>
            Ce que nous construisons<br /><span style={{ color: VERT }}>quand personne ne regarde.</span>
          </h1>
          <p style={{ fontSize: "1.1rem", lineHeight: 1.75, color: "#3a3a3a", maxWidth: "42rem", margin: "1.75rem 0 3.5rem" }}>
            Avant d&apos;automatiser la finance des autres, nous automatisons nos propres corvées. Chaque outil tourne sur des données
            publiques réelles, avec leur source et leur date, ou sur un exemple fictif annoncé comme tel. Cliquez sur un outil :
            il s&apos;ouvre et fonctionne, avec vos propres valeurs.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,19rem),1fr))", gap: "2.75rem 1.75rem" }}>
            {projets.map((p) => <Carte key={p.slug} p={p} />)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

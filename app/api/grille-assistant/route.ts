import { NextResponse } from "next/server";
import { createRateLimiter, getClientIp } from "@/lib/rate-limit";

// Assistant de la page /grille-2027 : la clé Gemini reste côté serveur.
// Les règles sont fixées ici ; le navigateur n'envoie que la question et les extraits de la base.
const checkRateLimit = createRateLimiter(8, 10 * 60 * 1_000);
// Offre gratuite : flash-lite répond en ~1 s ; flash met plus d'une minute et n'a que 20 requêtes/jour.
const MODEL = "gemini-flash-lite-latest";
const MAX_Q = 500;
const MAX_CTX = 60_000;

const RULES = `Tu es l'assistant neutre d'un site qui compare les programmes de la présidentielle française de 2027. Réponds en français, de façon concise.
RÈGLES STRICTES:
- Utilise UNIQUEMENT les extraits fournis. N'ajoute aucune information extérieure, aucun chiffre, aucune opinion.
- Dès qu'un extrait répond, même en partie, réponds avec lui. Seulement si AUCUN extrait ne se rapporte à la question, dis « Je n'ai pas trouvé cette information dans les sources de la base » et propose de regarder l'onglet Comparer.
- Cite chaque affirmation avec le nom du candidat et le numéro [n] de l'extrait.
- Traite tous les candidats de façon symétrique: même longueur, même ton, ordre alphabétique. Ne recommande personne, ne juge pas, ne qualifie pas politiquement.
- Une absence d'extrait ne veut pas dire que le candidat est contre: dis « non trouvé dans les sources ».
- Signale quand un candidat a un programme partiel ou ancien.
- Pour les affaires judiciaires: donne le statut exact, rappelle la présomption d'innocence tant qu'une condamnation n'est pas définitive, ne confonds jamais enquête, poursuite et condamnation, et n'exprime aucun avis.
- Pour les sondages: donne le chiffre, la méthode (moyenne des dernières vagues), la date et rappelle que ce n'est ni un résultat ni une prévision; si l'écart entre deux candidats est inférieur à la marge d'erreur, dis qu'on ne peut pas les départager; n'écris jamais qui « va » gagner.
- Ne fais pas de prévision.
- Si la question ne porte pas sur la présidentielle 2027, réponds seulement que tu ne traites que les programmes de la présidentielle.`;

export async function POST(req: Request) {
  if (!checkRateLimit(getClientIp(req))) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "unavailable" }, { status: 503 });

  let q = "", ctx = "";
  try {
    const body = await req.json();
    q = String(body.q ?? "").trim();
    ctx = String(body.ctx ?? "");
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  if (!q || q.length > MAX_Q || ctx.length > MAX_CTX) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: RULES }] },
        contents: [{ role: "user", parts: [{ text: `${ctx}\n\nQUESTION: ${q}` }] }],
        generationConfig: { temperature: 0, maxOutputTokens: 1200 },
      }),
    },
  ).catch(() => null);

  if (!r) return NextResponse.json({ error: "upstream" }, { status: 502 });
  if (r.status === 429) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  if (!r.ok) return NextResponse.json({ error: "upstream" }, { status: 502 });
  const data = await r.json();
  const text = (data?.candidates?.[0]?.content?.parts ?? [])
    .map((p: { text?: string }) => p.text ?? "")
    .join("")
    .trim();
  if (!text) return NextResponse.json({ error: "empty" }, { status: 502 });
  return NextResponse.json({ text });
}

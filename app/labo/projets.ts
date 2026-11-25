/**
 * Le labo : des outils que nous avons construits.
 * Ordre d'affichage : les démos sur données réelles d'abord.
 * Règles (William, 22/11/2026) : des données réelles, prouvées et testées, avec leur source et leur date.
 * Un exemple fictif est permis s'il est annoncé comme tel. Jamais de personne physique ni de donnée privée,
 * rien d'affirmé que l'outil ne fait pas.
 */

export type Media =
  | { kind: "video"; src: string; poster: string; demo?: string }
  | { kind: "candidature" };

export type Projet = {
  slug: string;
  etiquette: string;
  titre: string;
  suite: string;
  description: string;
  histoire: string[];
  etapes: { titre: string; texte: string }[];
  finance: string;
  outils: string[];
  media: Media;
  mention: string;
};

export const projets: Projet[] = [
  {
    slug: "defaillances",
    etiquette: "Défaillances d'entreprises",
    titre: "Vos clients sous surveillance.",
    suite: "Avec les annonces officielles.",
    description:
      "Une page qui lit les annonces du BODACC : procédures collectives par département et par secteur, et une alerte quand un client ou un fournisseur de votre liste entre en procédure.",
    histoire: [
      "Quand une entreprise entre en liquidation, le jugement est publié au BODACC, le bulletin officiel des annonces civiles et commerciales. À partir de cette publication, ses créanciers ont deux mois pour déclarer leur créance.",
      "Personne ne lit le BODACC tous les matins. L'information est publique et gratuite, mais elle arrive rarement jusqu'au service comptable, et souvent après le délai.",
      "Nous avons construit une page qui fait cette lecture : le tableau des quatre dernières semaines, et une liste de surveillance qui compare vos clients aux annonces à chaque visite.",
    ],
    etapes: [
      { titre: "Relever", texte: "Les jugements d'ouverture (liquidations, redressements, sauvegardes) sont relevés dans l'API ouverte du BODACC." },
      { titre: "Classer", texte: "Chaque société est rattachée à son département et à son secteur grâce au répertoire Sirene de l'INSEE." },
      { titre: "Comparer", texte: "Votre liste de clients ou de fournisseurs, gardée dans votre navigateur, est comparée aux annonces à chaque visite." },
      { titre: "Alerter", texte: "Une annonce de moins d'un an déclenche une alerte, avec la date limite pour déclarer la créance." },
    ],
    finance:
      "C'est un contrôle du risque client que l'on fait rarement à la main : rapprocher la balance clients d'une source officielle. Branché sur votre comptabilité, le même contrôle signalerait chaque semaine les encours exposés et la créance à déclarer, avant que le délai ne tombe.",
    outils: ["Python", "API ouverte du BODACC", "Répertoire Sirene (INSEE)", "Page web statique"],
    media: { kind: "video", src: "/labo/defaillances/video.mp4", poster: "/labo/defaillances/affiche.jpg", demo: "/labo/defaillances/demo/index.html" },
    mention: "Données réelles : annonces du BODACC du 26 octobre au 22 novembre 2026. La liste de surveillance d'exemple contient cinq clients inventés.",
  },
  {
    slug: "electricite",
    etiquette: "Énergie",
    titre: "Le bon moment pour produire.",
    suite: "Heure par heure.",
    description:
      "Un simulateur qui calcule, sur les prix réels du marché de gros, l'heure la moins chère pour lancer un cycle de production, et ce que cela change sur un an.",
    histoire: [
      "Le prix de gros de l'électricité change toutes les heures. Le lundi 23 novembre 2026, il est passé de 182 € à 314 € le mégawattheure dans la même journée.",
      "Une usine dont le contrat suit le marché paie donc le même travail plus ou moins cher selon l'heure où elle le lance. Les prix du lendemain sont publiés la veille, vers 13 h : l'information arrive à temps.",
      "Nous avons construit le calcul : pour un cycle donné, le meilleur créneau du jour, le meilleur horaire fixe sur douze mois et les heures à éviter.",
    ],
    etapes: [
      { titre: "Relever", texte: "Les prix « day-ahead » de la zone France sont relevés heure par heure sur douze mois, depuis SMARD.de." },
      { titre: "Calculer", texte: "Le coût d'un cycle, c'est sa puissance multipliée par la somme des prix des heures où il tourne." },
      { titre: "Comparer", texte: "Chaque horaire de démarrage est testé sur tous les jours travaillés des douze derniers mois." },
      { titre: "Conseiller", texte: "Le meilleur créneau du jour, le meilleur horaire fixe et les heures à éviter, chacun avec son gain en euros." },
    ],
    finance:
      "C'est un arbitrage que le contrôle de gestion fait rarement, faute de temps : relier un prix qui varie à une décision d'exploitation. Le même raisonnement vaut pour un stock, un achat de matière ou un placement de trésorerie : on chiffre l'écart entre ce que l'on fait et ce que l'on pourrait faire, puis on décide.",
    outils: ["Python", "Prix day-ahead SMARD.de (CC BY 4.0)", "Page web statique"],
    media: { kind: "video", src: "/labo/electricite/video.mp4", poster: "/labo/electricite/affiche.jpg", demo: "/labo/electricite/demo/index.html" },
    mention: "Prix réels du marché de gros, jusqu'au 23 novembre 2026. L'usine de l'exemple (500 kW, 6 heures) est fictive, et le gain suppose un contrat indexé sur le marché.",
  },
  {
    slug: "immobilier",
    etiquette: "Immobilier",
    titre: "Chasse aux pépites.",
    suite: "Chaque annonce face aux ventes réelles.",
    description:
      "Une page qui compare une annonce aux 84 915 ventes réelles de l'Hérault et du Gard, de 2023 à 2025 : prix au m², médiane de la commune à surface voisine, et verdict.",
    histoire: [
      "Tout est parti d'une recherche d'appartement autour de Montpellier, avec un budget de 200 000 €. Sur les sites d'annonces, tout est « rare », « à saisir », « sous le prix du marché ». Aucun ne répond à la seule question utile : est-ce moins cher que ce qui s'est vraiment vendu à côté ?",
      "La réponse existe pourtant : l'État publie chaque vente immobilière, avec son prix et sa surface. Personne ne la met en face des annonces.",
      "Nous avons construit l'outil pour cette recherche. La démonstration en montre le cœur : une annonce, les ventes réelles de sa commune, et un verdict prudent.",
    ],
    etapes: [
      { titre: "Collecter", texte: "Les ventes de l'Hérault et du Gard, de 2023 à 2025, sont relevées dans les données ouvertes DVF." },
      { titre: "Trier", texte: "Seules les ventes d'un seul logement, avec une surface et un prix plausibles, sont gardées." },
      { titre: "Comparer", texte: "Le prix au m² de l'annonce est comparé à la médiane et aux quartiles des ventes de même type et de surface voisine." },
      { titre: "Prévenir", texte: "Sous 11 ventes, aucune médiane n'est affichée. L'état, l'étage et la vue ne sont pas pris en compte : le verdict est une aide, pas une expertise." },
    ],
    finance:
      "C'est le geste d'un contrôleur de gestion : comparer un chiffre à une référence fiable, mesurer l'écart, dire si l'on peut s'y fier. Remplacez l'annonce par une facture fournisseur et les ventes voisines par l'historique d'achats : vous obtenez un contrôle des prix d'achat qui tourne tout seul.",
    outils: ["Python", "Données ouvertes DVF (Etalab, DGFiP)", "Carte 3D (Three.js)", "Page web statique"],
    media: { kind: "video", src: "/labo/immobilier/video.mp4", poster: "/labo/immobilier/affiche.jpg", demo: "/labo/immobilier/demo-v2/index.html" },
    mention: "Ventes réelles (DVF, 2023 à 2025). Les annonces de la démonstration sont fictives.",
  },
  {
    slug: "point-mort",
    etiquette: "Jeu vidéo",
    titre: "Le point mort de GTA 6.",
    suite: "Hypothèse par hypothèse.",
    description:
      "Un simulateur de seuil de rentabilité : combien d'exemplaires un éditeur doit vendre pour couvrir ses coûts fixes, avec chaque hypothèse sourcée ou signalée.",
    histoire: [
      "Take-Two n'a jamais publié le budget de GTA 6. Les chiffres qui circulent, souvent sans source, vont du simple au double.",
      "Plutôt que de choisir un chiffre, nous avons construit le calcul, avec des curseurs : budget, marketing, prix, part en téléchargement, commission des boutiques. Chaque valeur de départ dit d'où elle vient : officiel, presse ou hypothèse.",
      "Avec nos hypothèses de départ, le point mort tombe à 32,9 millions d'exemplaires. Take-Two en avait annoncé 32,5 millions vendus avant la sortie.",
    ],
    etapes: [
      { titre: "Sourcer", texte: "Chaque valeur de départ est marquée : officielle, rapportée par la presse, ou hypothèse d'Enosi." },
      { titre: "Décomposer", texte: "Le prix d'un exemplaire est découpé : taxes, boutiques et magasins, studios, reste à l'éditeur." },
      { titre: "Calculer", texte: "Point mort = coûts fixes ÷ ce qu'il reste à l'éditeur sur chaque exemplaire." },
      { titre: "Faire varier", texte: "Chaque curseur recalcule le point mort et l'écart avec les ventes annoncées." },
    ],
    finance:
      "C'est le calcul le plus classique du contrôle de gestion, et le plus souvent mal présenté : un point mort ne vaut que par ses hypothèses. Montrer chacune, avec sa source et sa fiabilité, permet au comité de direction de discuter des bonnes questions plutôt que du seul résultat.",
    outils: ["Communiqués et rapport annuel de Take-Two", "Page web statique", "Calcul refait à la main"],
    media: { kind: "video", src: "/labo/point-mort/video.mp4", poster: "/labo/point-mort/affiche.jpg", demo: "/labo/point-mort/demo/index.html" },
    mention: "Outil indépendant, sans lien avec Rockstar Games ni Take-Two. Estimation pédagogique : plusieurs hypothèses sont celles d'Enosi.",
  },
  {
    slug: "presidentielle",
    etiquette: "Présidentielle 2027",
    titre: "Lire trente programmes.",
    suite: "Sans en trahir un mot.",
    description:
      "Comment relier chaque mesure d'un programme présidentiel au document officiel d'où elle vient, et pourquoi une mesure introuvable mot pour mot est marquée « résumé ».",
    histoire: [
      "Une présidentielle, c'est une trentaine de documents officiels : programmes, livrets, contre-budgets. Ils changent en cours de campagne, certaines pages disparaissent, d'autres bloquent la lecture automatique.",
      "Les comparateurs reformulent souvent ces textes. Une reformulation, même honnête, déplace un mot. Et un mot suffit à changer une promesse.",
      "La chaîne que nous construisons garde le texte d'origine : chaque document est archivé et daté, et une mesure n'est présentée comme une citation que si on la retrouve mot pour mot dans l'archive.",
    ],
    etapes: [
      { titre: "Archiver", texte: "Chaque document officiel est copié à une date donnée, avec son empreinte : on peut prouver ce qui était écrit ce jour-là." },
      { titre: "Extraire", texte: "Les mesures sont relevées avec leur page ou leur section, y compris sur les sites construits en JavaScript." },
      { titre: "Retrouver", texte: "Chaque mesure est cherchée mot pour mot dans l'archive. Si elle n'y est pas, elle est marquée « résumé », jamais présentée comme une citation." },
    ],
    finance:
      "En finance, cela s'appelle une piste d'audit : de chaque chiffre du reporting, on doit pouvoir remonter à la pièce qui le justifie. C'est l'exigence que nous gardons quand nous automatisons une clôture : l'IA extrait, mais chaque montant garde son lien vers la facture ou l'écriture d'origine.",
    outils: ["Python", "Navigateur sans interface", "Archives datées avec empreinte", "Recherche mot pour mot"],
    media: { kind: "video", src: "/labo/presidentielle/video.mp4", poster: "/labo/presidentielle/affiche.jpg", demo: "/labo/presidentielle/demo/index.html" },
    mention: "Exemple fictif : ni le candidat ni les mesures n'existent. L'outil est en cours de finalisation pour la campagne de 2027.",
  },
  {
    slug: "candidature",
    etiquette: "Recherche de missions",
    titre: "Un CV par offre.",
    suite: "Sans rien inventer.",
    description:
      "Un agent qui repère les offres de mission, adapte le CV à chacune à partir d'un CV maître, et prépare chaque dossier pour validation avant tout envoi.",
    histoire: [
      "Chercher une mission, c'est lire des dizaines d'offres qui demandent presque la même chose avec des mots différents. On finit par envoyer le même CV partout, ou par passer ses soirées à le réécrire.",
      "Nous avons construit un agent pour notre propre recherche. Il part d'un CV maître, où tout est vrai et daté, et il n'a pas le droit d'en sortir : il choisit, ordonne et met en avant, il n'écrit rien de libre.",
      "Deux fois par jour, il cherche les nouvelles offres, prépare un dossier pour celles qui correspondent, puis s'arrête. L'envoi reste une décision humaine.",
    ],
    etapes: [
      { titre: "Repérer", texte: "À 8 h et à 13 h, les nouvelles offres sont relevées et classées selon le profil." },
      { titre: "Adapter", texte: "Pour chaque offre retenue, le CV remonte les expériences qui répondent à la demande." },
      { titre: "Garder la main", texte: "Tout vient du CV maître, et des garde-fous bloquent toute invention. Les dossiers attendent une validation : rien ne part seul." },
      { titre: "Suivre", texte: "Chaque candidature a son statut, sa date et sa relance dans un tableau de suivi." },
    ],
    finance:
      "C'est la mécanique d'un bon reporting : une seule base de vérité, des sorties adaptées à chaque lecteur, et une validation humaine avant diffusion. La comptabilité ne change pas selon le destinataire, seule la mise en forme change.",
    outils: ["Python", "Un CV maître en fichier texte", "Rendu PDF d'une page", "Tableau de suivi local"],
    media: { kind: "candidature" },
    mention: "Exemple fictif : l'offre, l'entreprise et le candidat n'existent pas.",
  },
];

export const getProjet = (slug: string) => projets.find((p) => p.slug === slug);

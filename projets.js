/* ==========================================================================
   TON CONTENU — le seul fichier à modifier.

   CATÉGORIES : ce sont les onglets de la page d'accueil. Un onglet sans
   projet est caché automatiquement. Tu peux renommer ou réordonner.

   PROJETS : l'ordre ici = l'ordre d'affichage (le plus fort en premier).
   Chaque projet a :
   • categorie : l'id d'une catégorie ci-dessous
   • couverture : l'image de la vignette sur l'accueil
   • videos : [{ src, poster, format: "vertical" | "horizontal" }]
   • galeries : des groupes d'images. disposition "serie" = planche où les
     images s'alignent ensemble (idéal pour une série : affiches, fleurs…).
   • sousCategorie : pour ranger les projets d'un onglet en familles
     (ex. Affiches / Bande dessinée dans Illustration).
   • disposition "boucles" : une grille de courtes vidéos qui tournent en
     boucle, sans le son (on clique sur une vidéo pour l'avoir avec le son).
   • parRangee : nombre d'images côte à côte dans une galerie (3 par défaut,
     2 pour des planches de BD qu'on veut pouvoir lire).
   • vignette : l'image de la case sur l'accueil (sinon : couverture).
     Elle s'affiche en entier, sans recadrage.
   • Tout ce qui est entre [crochets] est à remplacer par toi.
   ========================================================================== */

const CATEGORIES = [
  { id: "communication",    nom: "Communication",    intro: "Campagnes, publicités et commandes : des images faites pour transmettre un message." },
  { id: "courts-metrages",  nom: "Courts-métrages",  intro: "Films et récits en mouvement." },
  { id: "illustration",     nom: "Illustration",     intro: "Affiches illustrées et bande dessinée.",
    sousCategories: ["Affiches", "Bande dessinée"] },
  { id: "photographie",     nom: "Photographie",     intro: "Séries photographiques." },
  { id: "3d",               nom: "3D",               intro: "Modélisation et animation 3D." },
  { id: "experimentations", nom: "Expérimentations", intro: "Recherches graphiques et génératives : TouchDesigner, traitement d'image, vidéo." },
];

const PROFIL = {
  nom: "Margot Gowreea",
  // phrase d'introduction, en haut de l'accueil
  accroche: "Étudiante en 2e année de DN MADe numérique à l'École Estienne. Je travaille surtout l'image en mouvement : montage, motion design et animation, mais aussi l'affiche et la bande dessinée.",
  domaines: ["Montage, motion design", "Animation 2D / 3D", "Affiche, bande dessinée"],
  stageCourt: "Du 12 avril au 9 juillet 2027", // dates du stage, en haut de l'accueil
  // petit tableau d'infos de l'accueil : [intitulé, valeur]
  lignes: [
    ["Formation", "DN MADe numérique, mention motion"],
    ["École", "École Estienne, Paris 13e"],
  ],
  statut: "Étudiante en 2e année de DN MADe numérique, mention motion",
  ecole: "École Estienne, Paris 13e",
  stage: "Je cherche un stage du 12 avril au 9 juillet 2027, en motion design, en studio de design graphique ou en post-production.",
  email: "margotgowreea1106@gmail.com",
  liens: [
    { label: "Instagram", url: "https://www.instagram.com/27hshr/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/margot-gowreea-5925b23a2/" },
  ],
  cv: "cv.pdf", // ton CV en PDF, dans le même dossier que index.html
  portrait: "img/portrait.jpg",
  bio: [
    "Je suis en 2e année de DN MADe numérique, mention motion, à l'École Estienne. Je travaille surtout l'image en mouvement : montage, motion design, animation 2D et 3D.",
    "J'ai fait un stage en régie et post-production à Public Sénat, des illustrations de vitrines pendant les Jeux Olympiques et des affiches pour un ciné-club. Je cherche maintenant à travailler sur de vraies commandes, au sein d'une équipe.",
  ],
  competences: [
    { groupe: "Ce que je sais faire", items: ["Montage vidéo et court-métrage", "Motion design, animation 2D / 3D", "Identité visuelle, affiche", "Photographie, montage son"] },
    { groupe: "Logiciels", items: ["Premiere Pro", "After Effects", "Blender", "Figma", "Illustrator", "Photoshop", "Clip Studio Paint", "Affinity"] },
    { groupe: "Langues", items: ["Français — langue maternelle", "Anglais — C1", "Espagnol — B1"] },
  ],
  parcours: [
    { annee: "2025 — 2028", titre: "DN MADe numérique, mention motion", lieu: "École Estienne, Paris 13e" },
    { annee: "2025", titre: "Bac général, SES / Arts plastiques — mention Très bien", lieu: "Cité scolaire Claude Bernard, Paris 16e" },
  ],
};

const PROJETS = [
  {
    id: "nouvel-an-lunaire",
    titre: "Nouvel An Lunaire",
    categorie: "communication",
    annee: "2026",
    type: "Animation 2D — motion design",
    commanditaire: "Mairie du 13e arrondissement de Paris",
    equipe: "En binôme avec Lucie Ibanez",
    outils: ["After Effects", "Premiere Pro"],
    resume: "Une vidéo pour la Mairie du 13e à l'occasion du Nouvel An lunaire, année du Cheval.",
    description: ["Une commande de la Mairie du 13e arrondissement pour célébrer le Nouvel An lunaire, année du Cheval. La mairie voulait un ton joyeux et plein d'humour.", "Réalisée en binôme avec Lucie Ibanez, la vidéo a été diffusée sur l'Instagram et la chaîne YouTube de la mairie."],
    ratio: 0.562, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/nouvel-an-lunaire.jpg",
    videos: [{ src: "video/nouvel-an-lunaire.mp4", poster: "img/nouvel-an-lunaire.jpg", format: "vertical" }],
    lien: { label: "Voir sur YouTube", url: "https://www.youtube.com/shorts/mUeiTy6g6Nc" },
    galeries: [],
  },
  {
    id: "face-a-l-inceste",
    titre: "Face à l'inceste",
    categorie: "communication",
    annee: "2026",
    type: "Campagne de sensibilisation — affiches",
    commanditaire: "Projet de cours",
    equipe: "Projet individuel",
    outils: ["Photoshop", "Illustrator"],
    resume: "Une campagne qui aborde l'inceste sous un angle peu montré : la transmission du traumatisme.",
    description: ["Une série de photographies crues : des adultes nus portant des masques de bébé, face à des enfants. Malgré leur corps d'adulte, ils restent marqués par l'enfant qu'ils ont été, comme une empreinte gardée toute leur vie. La tête de poupée est là pour accentuer le malaise.", "Les recherches montrent qu'un traumatisme subi dans l'enfance peut, s'il n'est pas traité, augmenter le risque de reproduire des violences plus tard. La campagne défend une idée simple : la prise en charge psychologique des enfants victimes est indispensable.", "Cible : le grand public, les victimes et les agresseurs. Chaque affiche renvoie vers le 119."],
    ratio: 1.42, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/inceste-bain.jpg",
    videos: [],
    galeries: [
      { titre: "Les trois affiches", disposition: "serie", images: [
        { src: "img/inceste-poupee.jpg", legende: "Affiche 1 — format portrait" },
        { src: "img/inceste-bain.jpg", legende: "Affiche 2 — format paysage" },
        { src: "img/inceste-couche-mur.jpg", legende: "Affiche 3 — en situation" },
      ]},
      { titre: "En situation", disposition: "serie", images: [
        { src: "img/inceste-poupee-mur.jpg", legende: "Affiche 1 collée sur un mur" },
        { src: "img/inceste-bain-panneau.jpg", legende: "Affiche 2 sur un panneau d'affichage" },
      ]},
    ],
  },
  {
    id: "estiennales",
    titre: "Estiennales",
    categorie: "communication",
    annee: "2026",
    type: "Affiche d'événement",
    commanditaire: "École Estienne",
    equipe: "Projet individuel",
    resume: "Ma proposition d'affiche pour la 18e édition des Estiennales, sur le thème « Derrière ».",
    description: ["Les Estiennales, ce sont deux jours de conférences organisés par l'École Estienne. Pour la 18e édition, les 8 et 9 décembre 2026, le thème était « Derrière ».", "Je suis partie d'une expression de Rabelais, dans Gargantua : « rompre l'os et sucer la substantifique moelle », autrement dit aller au-delà des apparences pour trouver ce qui compte vraiment. D'où l'idée d'un squelette vu de dos.", "Le mot DERRIÈRE est inscrit dans les vertèbres. On ne le lit pas tout de suite : il apparaît petit à petit, comme ce qui se cache derrière les apparences. J'ai gardé le rouge pour son impact, et un rendu brut, presque gravé dans un mur, qui donne au squelette un aspect organique."],
    ratio: 0.707, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/estiennales-affiche.jpg",
    videos: [],
    galeries: [
      { titre: "L'affiche", disposition: "serie", parRangee: 2, images: [
        { src: "img/estiennales-affiche.jpg", legende: "Affiche finale, format A2" },
        { src: "img/estiennales-detail.jpg", legende: "Détail : le mot DERRIÈRE, à lire de bas en haut" },
      ]},
    ],
  },
  {
    id: "fiction",
    titre: "Fiction",
    categorie: "illustration",
    sousCategorie: "Affiches",
    annee: "2024",
    type: "Affiches de films imaginaires — série",
    commanditaire: "Projet personnel",
    equipe: "Projet individuel",
    outils: ["Clip Studio Paint", "Tablette graphique"],
    resume: "Trois affiches pour des films imaginaires : Red Heads, California Nightmare 86 et Animal.",
    description: ["Une série d'affiches dessinées sur tablette graphique, avec une palette réduite aux tons chauds.", "J'y explore des compositions inspirées des affiches de films, des magazines et d'autres supports visuels.", "Influences : Red Dead Redemption 2, Road 96 et Yellowjackets."],
    vignette: "img/mockup-fiction.jpg", // image de la case sur l'accueil
    ratio: 1.333, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/couv-affiches.jpg",
    videos: [],
    galeries: [
      { titre: "La série", disposition: "serie", images: [
        { src: "img/affiche-red-heads.jpg", legende: "Red Heads" },
        { src: "img/affiche-california-nightmare.jpg", legende: "California Nightmare 86" },
        { src: "img/affiche-animal.jpg", legende: "Animal" },
      ]},
    ],
  },
  {
    id: "zig-zag",
    titre: "Zig-Zag",
    categorie: "courts-metrages",
    annee: "2025",
    type: "Court-métrage expérimental",
    commanditaire: "Projet personnel",
    equipe: "En duo : moi au cadre et au montage, Lucrèce Barthas-Restain à l'écran",
    outils: ["Premiere Pro", "After Effects", "TouchDesigner"],
    resume: "Un projet audiovisuel expérimental sur la fragmentation de l'identité.",
    description: ["Un court-métrage expérimental, à la fois sonore et graphique, autour des complexités psychologiques et de la fragmentation de l'identité.", "Réalisé en duo : je me suis occupée du cadre et du montage, Lucrèce Barthas-Restain joue à l'écran. Noir et blanc, cadrages penchés et glitchs créés dans TouchDesigner donnent forme à cet état intérieur."],
    ratio: 1.778, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/zig-zag.jpg",
    videos: [{ src: "video/zig-zag.mp4", poster: "img/zig-zag.jpg", format: "horizontal" }],
    galeries: [],
  },
  {
    id: "critical-mass",
    titre: "Critical Mass",
    categorie: "courts-metrages",
    annee: "2026",
    type: "Documentaire — interviews",
    commanditaire: "Projet personnel",
    equipe: "Montage et post-production seule, pour un film de Saskia Terrier Becci",
    outils: ["Premiere Pro"],
    resume: "Un court documentaire tourné pendant la Critical Mass de Genève : les cyclistes expliquent pourquoi ils sont là.",
    description: ["La Critical Mass est une balade à vélo collective qui a lieu dans de nombreuses villes. Une amie l'a filmée à Genève, le 30 octobre 2026, pour son travail de maturité (4e année) : elle a interviewé les participants sur leurs revendications et sur ce qui les pousse à venir.", "J'ai réalisé seule le montage et la post-production : choix et ordre des interviews, rythme et sous-titres, pour un film d'environ 5 minutes 30."],
    ratio: 1.778, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/critical-mass.jpg",
    videos: [{ src: "video/critical-mass.mp4", poster: "img/critical-mass-poster.jpg", format: "horizontal" }],
    galeries: [],
  },
  {
    id: "matriochka",
    titre: "Matriochka",
    categorie: "3d",
    annee: "2026",
    type: "Animation 3D — générique de film",
    commanditaire: "Projet de cours",
    equipe: "Projet individuel",
    outils: ["Blender", "Premiere Pro"],
    resume: "L'intro d'un film imaginaire, Matriochka, modélisée et animée dans Blender.",
    description: ["Imaginer et réaliser l'intro d'un film fictif de 10 secondes.", "Modélisation et animation dans Blender, montage dans Premiere Pro."],
    ratio: 1.778, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/matriochka.jpg",
    videos: [{ src: "video/matriochka.mp4", poster: "img/matriochka.jpg", format: "horizontal" }],
    galeries: [],
  },
  {
    id: "simian-noir",
    titre: "Simian Noir",
    categorie: "illustration",
    sousCategorie: "Bande dessinée",
    annee: "2024",
    type: "Bande dessinée — couleur",
    commanditaire: "Projet personnel",
    equipe: "Projet individuel",
    outils: ["Clip Studio Paint"],
    resume: "Une scène de crime, un détective et un singe en fuite, en couleurs pop et trames.",
    description: ["Deux planches pour expérimenter les couleurs et le style comics : aplats saturés, trames et onomatopées.", "Inspirations : les polars, les films noirs et l'anthropomorphisme de Blacksad."],
    vignette: "img/mockup-simian-noir.jpg", // image de la case sur l'accueil
    ratio: 1.333, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/couv-bd-detective.jpg",
    videos: [],
    galeries: [
      { titre: "Les planches", disposition: "serie", parRangee: 2, images: [
        { src: "img/bd-detective-1.jpg", legende: "Planche 1" },
        { src: "img/bd-detective-2.jpg", legende: "Planche 2" },
      ]},
    ],
  },
  {
    id: "aromap",
    titre: "AROMAP",
    categorie: "communication",
    annee: "2026",
    type: "Application — interface animée",
    commanditaire: "Projet de cours — Musée du Parfum Fragonard",
    equipe: "Projet individuel",
    outils: ["After Effects", "Premiere Pro"],
    resume: "Une application minimaliste qui rend visible la composition des parfums, pour le Musée du Parfum Fragonard.",
    description: ["AROMAP, contraction d'« aromate » et de « map », est une application conçue pour la seconde partie du Musée du Parfum Fragonard. L'interface est simple et intuitive, fidèle à l'esthétique épurée de Fragonard, avec des sons doux et mats.", "Un seul bouton : « Vaporiser ». On place le téléphone devant un flacon, on appuie, et une composition visuelle apparaît, inspirée de ce qui compose le parfum : fleurs, bois, épices… L'idée est de rendre visible ce qu'on ne peut pas voir, sans détourner l'attention du flacon.", "Grâce à une mécanique de hasard, l'application fait découvrir la composition des parfums de façon ludique, à un public de tous âges."],
    ratio: 0.562, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/fragonard.jpg",
    videos: [{ src: "video/fragonard.mp4", poster: "img/fragonard.jpg", format: "vertical" }],
    galeries: [],
  },
  {
    id: "fleurs-numeriques",
    titre: "Fleurs numériques",
    categorie: "experimentations",
    annee: "2026",
    type: "Expérimentation générative — série",
    commanditaire: "Projet personnel",
    equipe: "Projet individuel",
    outils: ["TouchDesigner"],
    resume: "Des photos de fleurs transformées en temps réel dans TouchDesigner.",
    description: ["Je pars de photos de fleurs que je transforme en temps réel dans TouchDesigner : seuils, feedback, déplacement de pixels.", "Le rouge tient une place importante dans mon travail, pour sa symbolique et pour la façon dont il réagit avec le noir ou le blanc."],
    ratio: 1.418, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/fleur-1.jpg",
    videos: [],
    galeries: [
      { titre: "La série", disposition: "serie", images: [
        { src: "img/fleur-1.jpg", legende: "Rose" },
        { src: "img/fleur-2.jpg", legende: "Tournesol" },
        { src: "img/fleur-3.jpg", legende: "Digitale" },
        { src: "img/fleur-4.jpg", legende: "Dionée" },
        { src: "img/fleur-5.jpg", legende: "Lys" },
      ]},
    ],
  },
  {
    id: "monochrome",
    titre: "Monochrome",
    categorie: "illustration",
    sousCategorie: "Bande dessinée",
    annee: "2025",
    type: "Bande dessinée — one shots en noir et blanc",
    commanditaire: "Projet personnel",
    equipe: "Projet individuel",
    outils: ["Clip Studio Paint"],
    resume: "Deux récits courts indépendants, en une planche chacun, à l'encre noire.",
    description: ["Deux one shots qui ne se suivent pas, chacun raconté en une seule planche.", "Un travail des hachures, des textures et des contrastes, inspiré des polars et de l'ambiance du jazz noir."],
    vignette: "img/mockup-monochrome.jpg", // image de la case sur l'accueil
    ratio: 1.333, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/couv-bd-nb.jpg",
    videos: [],
    galeries: [
      { titre: "Deux one shots", disposition: "serie", parRangee: 2, images: [
        { src: "img/bd-nb-bowery.jpg", legende: "One shot — Bowery Street" },
        { src: "img/bd-nb-comme-tous-les-soirs.jpg", legende: "One shot — Comme tous les soirs" },
      ]},
    ],
  },
  {
    id: "jungle",
    titre: "Jungle",
    categorie: "courts-metrages",
    annee: "2026",
    type: "Court-métrage",
    commanditaire: "Projet de cours",
    equipe: "En groupe",
    outils: ["After Effects", "Premiere Pro"],
    resume: "Un court-métrage qui joue avec tous les sens, dans une ambiance rétro et un ton plein d'humour.",
    description: ["Jungle fait partie d'une série de courts-métrages reliés par l'image de l'œil, qui expérimentent la vue.", "Ici, nous avons joué avec tous les sens, notamment l'ouïe et la prise de substances, dans une ambiance rétro-vintage et un ton humoristique."],
    ratio: 1.206, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/jungle.jpg",
    videos: [{ src: "video/jungle.mp4", poster: "img/jungle.jpg", format: "horizontal" }],
    galeries: [],
  },
  {
    id: "friches",
    titre: "Friches",
    categorie: "photographie",
    type: "Photographie — série",
    commanditaire: "Projet personnel",
    resume: "Une série de photos prises dans des friches à Montigny-le-Bretonneux.",
    description: ["Des lieux laissés à l'abandon à Montigny-le-Bretonneux : une clôture, une pièce ouverte, des objets oubliés, la végétation qui reprend sa place, et un chien derrière un grillage.", "J'ai retravaillé les images dans des tons bruns, avec du grain et des bords usés, comme de vieux tirages retrouvés."],
    vignette: "img/friches-5.jpg", // image de la case sur l'accueil
    ratio: 1.5, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/friches-1.jpg",
    videos: [],
    galeries: [
      { titre: "La série", disposition: "serie", images: [
        { src: "img/friches-1.jpg", legende: "Attention au chien" },
        { src: "img/friches-2.jpg", legende: "" },
        { src: "img/friches-3.jpg", legende: "" },
        { src: "img/friches-4.jpg", legende: "" },
        { src: "img/friches-5.jpg", legende: "Le chien" },
      ]},
    ],
  },
  {
    id: "gueules",
    titre: "Gueules",
    categorie: "photographie",
    type: "Photographie — série",
    commanditaire: "Projet personnel",
    resume: "Une série de photos prises dans les quartiers de Beau-Bassin, à l'île Maurice.",
    description: ["Des gens croisés dans les rues de Beau-Bassin, à l'île Maurice : devant chez eux, assis contre un mur, debout sur un camion. Des visages et des attitudes plutôt que des poses.", "La série commence en plein soleil, dans une ruelle, et se termine avec un groupe sur un camion."],
    vignette: "img/gueules-3.jpg", // image de la case sur l'accueil
    ratio: 1.333, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/gueules-3.jpg",
    videos: [],
    galeries: [
      { titre: "La série", disposition: "serie", parRangee: 2, images: [
        { src: "img/gueules-1.jpg", legende: "" },
        { src: "img/gueules-2.jpg", legende: "" },
        { src: "img/gueules-3.jpg", legende: "" },
        { src: "img/gueules-4.jpg", legende: "" },
        { src: "img/gueules-5.jpg", legende: "" },
      ]},
    ],
  },
  {
    id: "trek-footage",
    titre: "Trek footage",
    categorie: "experimentations",
    annee: "2026",
    type: "Expérimentation vidéo — série",
    commanditaire: "Projet personnel",
    equipe: "Projet individuel",
    outils: ["After Effects", "TouchDesigner"],
    resume: "Des images de trek, en ville et en dehors, retravaillées en rouge et en glitch.",
    description: ["Des images filmées pendant l'été 2026, lors d'un trek avec une amie, en ville et dans des lieux plus excentrés.", "J'en ai fait une série pour expérimenter TouchDesigner : le rouge, le glitch et les paysages."],
    ratio: 1.778, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/trek-multi.jpg",
    videos: [],
    galeries: [
      { titre: "Les séquences", disposition: "boucles", videos: [
        { src: "video/trek-multi.mp4", poster: "img/trek-multi.jpg", legende: "Pont" },
        { src: "video/trek-quartier.mp4", poster: "img/trek-quartier.jpg", legende: "Quartier" },
        { src: "video/trek-voiture.mp4", poster: "img/trek-voiture.jpg", legende: "Voiture" },
        { src: "video/trek-la-vibe.mp4", poster: "img/trek-la-vibe.jpg", legende: "La vibe" },
      ]},
    ],
  },
  {
    id: "n-rouge",
    titre: "N°Rouge",
    categorie: "communication",
    annee: "2026",
    type: "Générique d'une société de production fictive",
    commanditaire: "Projet de cours",
    equipe: "Projet individuel",
    outils: ["After Effects", "Premiere Pro"],
    resume: "L'intro d'une société de production imaginaire, entre film noir et polar.",
    description: ["Imaginer l'intro d'une société de production spécialisée dans les films noirs et les polars. Je me suis appuyée sur les clichés du cinéma de genre : la pluie, le téléphone rétro, la police.", "Le téléphone devient le symbole de la production, et le logo animé raconte une petite histoire en quelques secondes."],
    ratio: 1.778, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/n-rouge.jpg",
    videos: [{ src: "video/n-rouge.mp4", poster: "img/n-rouge.jpg", format: "horizontal" }],
    galeries: [],
  },
  {
    id: "mauvaise-graine",
    titre: "Mauvaise Graine",
    categorie: "illustration",
    sousCategorie: "Bande dessinée",
    annee: "2025",
    type: "Bande dessinée — planche muette",
    commanditaire: "Projet personnel",
    equipe: "Projet individuel",
    outils: ["Clip Studio Paint"],
    resume: "Un one shot d'horreur en rouge et noir.",
    description: ["Un récit d'horreur raconté en une seule planche, sans texte, en rouge et noir."],
    vignette: "img/mockup-mauvaise-graine.jpg", // image de la case sur l'accueil
    ratio: 1.333, // largeur ÷ hauteur de la vignette (se calcule tout seul si tu l'enlèves)
    couverture: "img/couv-bd-ferme.jpg",
    videos: [],
    galeries: [
      { titre: "La planche", disposition: "serie", parRangee: 1, images: [
        { src: "img/bd-ferme.jpg", legende: "Planche" },
      ]},
    ],
  },
];

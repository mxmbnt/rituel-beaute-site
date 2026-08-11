// Contenu de Rituel Beauté, relevé sur ruth.digital-vision.fr
// (captures dans site-cloner/captures/ruth*).

export const brand = {
  name: 'Rituel Beauté',
  baseline: 'Votre parenthèse bien-être à Roche la Molière',
  tagline:
    "Votre bulle de bien-être à Roche la Molière. Un institut intimiste où chaque soin est une attention particulière, près de Saint-Étienne.",
  email: 'rituel.beaute42@gmail.com',
  address: '21 rue du Vercors, 42230 Roche la Molière',
  city: 'Roche la Molière',
  booking: 'https://www.planity.com/',
  instagram: '@rituelbeaute',
  hours: [
    { day: 'Lundi', time: '9h - 12h', note: 'uniquement sur rendez-vous' },
    { day: 'Mardi', time: '9h - 12h30 / 13h - 18h30' },
    { day: 'Mercredi', time: '9h - 12h30 / 13h - 18h30' },
    { day: 'Jeudi', time: '8h30 - 15h30' },
    { day: 'Vendredi', time: '9h - 12h30 / 13h30 - 20h' },
    { day: 'Samedi', time: '8h - 13h' },
    { day: 'Dimanche', time: 'Fermé' },
  ],
  hoursNote:
    "Des horaires en dehors des créneaux habituels ? N'hésitez pas à me contacter, je m'adapte !",
}

export const nav = [
  { label: 'Accueil', to: '/' },
  { label: 'Prestations', to: '/prestations' },
  { label: 'Tarifs', to: '/tarifs' },
  { label: 'Qui suis-je', to: '/qui-suis-je' },
  { label: 'Contact', to: '/contact' },
]

export const stats = [
  { value: '10+', label: "Années d'expérience" },
  { value: '500+', label: 'Clientes satisfaites' },
  { value: '100%', label: 'Avis positifs' },
  { value: '1500+', label: 'Soins réalisés' },
]

export const heroCategories = ['Massages', 'Soins du visage', 'Épilations', 'Onglerie']

export const services = [
  {
    slug: 'massages',
    title: 'Massages',
    kicker: 'Détente & Relaxation',
    excerpt:
      'Évacuez les tensions du quotidien. Relaxant, pierres chaudes ou californien — trouvez votre bulle de sérénité.',
    long: "Accordez-vous une vraie pause. Mes mains expertes libèrent vos tensions, du dos jusqu'aux pieds. Massage relaxant, pierres chaudes ou californien — choisissez votre évasion.",
    image: '/img/platinum-glow-facial.png',
    cover: '/img/hero.png',
    from: '40€',
    popular: true,
    intro: {
      kicker: 'Un moment pour soi',
      title: "L'art du massage",
      paragraphs: [
        "Offrez-vous une parenthèse de bien-être avec nos massages personnalisés. Chaque séance est adaptée à vos besoins et à vos envies pour une relaxation profonde.",
        "Nos techniques variées – du massage californien aux pierres chaudes – vous permettent de choisir l'expérience qui vous correspond. Laissez-vous guider vers un état de détente absolue.",
      ],
    },
    priceNote:
      'Tous nos massages sont réalisés avec des huiles de qualité, choisies pour leurs propriétés relaxantes',
  },
  {
    slug: 'visage',
    title: 'Soins du Visage',
    kicker: 'Beauté & Éclat',
    excerpt:
      "Révélez l'éclat de votre peau. Des soins sur-mesure adaptés à vos besoins pour un teint lumineux.",
    long: 'Votre peau mérite le meilleur. Après un diagnostic personnalisé, je vous propose le soin idéal : hydratation profonde, éclat, anti-âge ou purifiant.',
    image: '/img/service-skin-treatments.png',
    cover: '/img/blog-skin-quality.png',
    from: '45€',
    popular: true,
    intro: {
      kicker: 'Votre peau mérite le meilleur',
      title: 'Des soins sur mesure',
      paragraphs: [
        "Chaque peau est unique et mérite une attention particulière. Nos soins du visage sont conçus pour répondre aux besoins spécifiques de votre peau, qu'elle soit sèche, mixte, grasse ou mature.",
        'Nous utilisons des produits professionnels de haute qualité, sélectionnés pour leur efficacité et leur respect de votre peau. Laissez-vous guider par nos conseils personnalisés.',
      ],
    },
    priceNote:
      'Chaque soin débute par un diagnostic personnalisé pour adapter le protocole à votre type de peau',
    advice: {
      title: 'Quel soin pour votre peau ?',
      items: [
        { skin: 'Peau sèche', care: 'Soin Hydratation Intense', text: 'Nourrit en profondeur et restaure le confort cutané.' },
        { skin: 'Peau mixte/grasse', care: 'Soin Purifiant', text: 'Régule le sébum et resserre les pores dilatés.' },
        { skin: 'Peau terne', care: 'Soin Éclat', text: "Ravive l'éclat naturel et unifie le teint." },
        { skin: 'Peau mature', care: 'Soin Anti-Âge', text: 'Lisse les rides et raffermit les contours.' },
      ],
    },
  },
  {
    slug: 'epilations',
    title: 'Épilations',
    kicker: 'Douceur & Précision',
    excerpt: 'Une peau douce en toute saison. Techniques douces et cires de qualité pour un confort optimal.',
    long: "Une peau soyeuse en toute saison. J'utilise des cires de qualité, adaptées à chaque zone, pour un résultat impeccable et un confort optimal.",
    image: '/img/service-laser-hair-removal.png',
    cover: '/img/hero.png',
    from: '8€',
    intro: {
      kicker: 'Une peau douce',
      title: 'Épilation à la cire',
      paragraphs: [
        'Nous utilisons des cires de haute qualité, adaptées à chaque zone et à chaque type de peau. Notre technique douce garantit un résultat impeccable et un confort optimal.',
        'Que ce soit pour le visage, le corps ou le maillot, nos épilations vous assurent une peau lisse et douce pour plusieurs semaines.',
      ],
    },
  },
  {
    slug: 'ongles',
    title: 'Onglerie',
    kicker: 'Mains & Pieds',
    excerpt: 'Des mains et des pieds impeccables. Manucure, pédicure et vernis semi-permanent longue tenue.',
    long: "Des ongles soignés jusqu'au bout. Manucure, pédicure, vernis classique ou semi-permanent — offrez à vos mains et vos pieds l'attention qu'ils méritent.",
    image: '/img/service-nails.png',
    cover: '/img/service-nails.png',
    from: '25€',
    intro: {
      kicker: 'Des ongles sublimés',
      title: 'Manucure & Pédicure',
      paragraphs: [
        "Offrez à vos mains et vos pieds le soin qu'ils méritent. Nos prestations d'onglerie allient technicité et détente pour un résultat impeccable.",
        "Du vernis classique au semi-permanent longue tenue, en passant par les soins complets beauté des mains et des pieds, nous avons la prestation qu'il vous faut.",
      ],
    },
  },
]

/** Tarifs. `group` sert de sous-titre sur la page prestation. */
export const prices = [
  // Massages
  { category: 'massages', name: 'Massage Relaxant', description: "Un massage doux pour une détente profonde du corps et de l'esprit", duration: '60 min', price: '60€' },
  { category: 'massages', name: 'Massage Californien', description: 'Mouvements fluides et enveloppants pour un lâcher-prise total', duration: '75 min', price: '75€' },
  { category: 'massages', name: 'Massage aux Pierres Chaudes', description: 'Alliance de la chaleur des pierres et du massage pour dénouer les tensions', duration: '75 min', price: '85€' },
  { category: 'massages', name: 'Massage du Dos', description: 'Ciblé sur les zones de tension du dos et des épaules', duration: '30 min', price: '40€' },
  { category: 'massages', name: 'Massage Drainant', description: 'Technique de drainage lymphatique pour éliminer les toxines', duration: '60 min', price: '70€' },
  { category: 'massages', name: 'Massage Prénatal', description: 'Spécialement adapté aux femmes enceintes pour un moment de douceur', duration: '60 min', price: '65€' },

  // Soins du visage
  { category: 'visage', name: 'Soin Découverte', description: 'Nettoyage, gommage, masque et hydratation pour une peau éclatante', duration: '45 min', price: '55€' },
  { category: 'visage', name: 'Soin Hydratation Intense', description: "Cocktail d'actifs hydratants pour les peaux déshydratées", duration: '60 min', price: '70€' },
  { category: 'visage', name: 'Soin Anti-Âge Premium', description: 'Soin complet avec techniques anti-rides et produits haute technologie', duration: '75 min', price: '95€' },
  { category: 'visage', name: 'Soin Éclat', description: "Réveillez l'éclat de votre peau avec ce soin illuminateur", duration: '60 min', price: '75€' },
  { category: 'visage', name: 'Soin Purifiant', description: 'Nettoyage profond et extraction pour les peaux mixtes à grasses', duration: '60 min', price: '65€' },
  { category: 'visage', name: 'Soin Contour des Yeux', description: "Traitement ciblé pour réduire cernes, poches et rides d'expression", duration: '30 min', price: '45€' },

  // Épilations — visage
  { category: 'epilations', group: 'Épilations Visage', name: 'Sourcils', description: 'Restructuration et épilation soignée', duration: '15 min', price: '12€' },
  { category: 'epilations', group: 'Épilations Visage', name: 'Lèvre supérieure', description: 'Épilation douce du duvet', duration: '10 min', price: '8€' },
  { category: 'epilations', group: 'Épilations Visage', name: 'Menton', description: 'Épilation précise de la zone menton', duration: '10 min', price: '10€' },
  { category: 'epilations', group: 'Épilations Visage', name: 'Visage complet', description: 'Sourcils, lèvre, menton, joues', duration: '30 min', price: '28€' },
  // Épilations — corps
  { category: 'epilations', group: 'Épilations Corps', name: 'Aisselles', description: 'Épilation à la cire tiède', duration: '15 min', price: '15€' },
  { category: 'epilations', group: 'Épilations Corps', name: 'Demi-bras', description: 'Avant-bras uniquement', duration: '20 min', price: '15€' },
  { category: 'epilations', group: 'Épilations Corps', name: 'Bras complets', description: 'Épilation des bras entiers', duration: '25 min', price: '20€' },
  { category: 'epilations', group: 'Épilations Corps', name: 'Demi-jambes', description: 'Du genou à la cheville', duration: '25 min', price: '22€' },
  { category: 'epilations', group: 'Épilations Corps', name: 'Cuisses', description: "Du genou à l'aine", duration: '25 min', price: '25€' },
  { category: 'epilations', group: 'Épilations Corps', name: 'Jambes complètes', description: 'Épilation intégrale des jambes', duration: '40 min', price: '35€' },
  // Épilations — maillot
  { category: 'epilations', group: 'Épilations Maillot', name: 'Maillot simple', description: 'Épilation classique du maillot', duration: '15 min', price: '18€' },
  { category: 'epilations', group: 'Épilations Maillot', name: 'Maillot brésilien', description: 'Épilation échancré, bikini', duration: '20 min', price: '28€' },
  { category: 'epilations', group: 'Épilations Maillot', name: 'Maillot intégral', description: 'Épilation complète', duration: '30 min', price: '38€' },
  // Forfaits : combinaisons de zones à tarif avantageux
  { category: 'epilations', group: 'Forfaits', name: 'Forfait Essentiel', description: 'Aisselles + Maillot simple — 5€ économisés', duration: '30 min', price: '28€' },
  { category: 'epilations', group: 'Forfaits', name: 'Forfait Complète', description: 'Jambes + Maillot + Aisselles — 8€ économisés', duration: '60 min', price: '60€' },
  { category: 'epilations', group: 'Forfaits', name: 'Forfait Intégral', description: 'Jambes + Maillot intégral + Aisselles + Bras — 13€ économisés', duration: '90 min', price: '95€' },

  // Onglerie — manucure
  { category: 'ongles', group: 'Manucure', name: 'Manucure Simple', description: 'Limage, cuticules, pose de vernis classique', duration: '30 min', price: '25€' },
  { category: 'ongles', group: 'Manucure', name: 'Manucure Semi-Permanent', description: 'Préparation + pose vernis semi-permanent, tenue 2-3 semaines', duration: '45 min', price: '38€' },
  { category: 'ongles', group: 'Manucure', name: 'Dépose Semi-Permanent', description: 'Retrait en douceur du vernis semi-permanent', duration: '15 min', price: '10€' },
  { category: 'ongles', group: 'Manucure', name: 'Beauté des Mains', description: 'Gommage, masque, massage et vernis pour des mains sublimées', duration: '45 min', price: '40€' },
  // Onglerie — pédicure
  { category: 'ongles', group: 'Pédicure', name: 'Pédicure Simple', description: 'Soin des pieds, limage et vernis classique', duration: '40 min', price: '30€' },
  { category: 'ongles', group: 'Pédicure', name: 'Pédicure Semi-Permanent', description: 'Soin complet avec pose de vernis semi-permanent', duration: '50 min', price: '45€' },
  { category: 'ongles', group: 'Pédicure', name: 'Beauté des Pieds', description: 'Soin complet avec gommage, masque et massage relaxant', duration: '60 min', price: '50€' },
  // Onglerie — options
  { category: 'ongles', group: 'Options & Extras', name: 'Nail Art (par ongle)', description: 'Décoration personnalisée de vos ongles', duration: '-', price: '3€' },
  { category: 'ongles', group: 'Options & Extras', name: 'French manucure', description: 'Supplément pour finition french', duration: '-', price: '+5€' },
  { category: 'ongles', group: 'Options & Extras', name: 'Réparation ongle cassé', description: 'Réparation avec capsule ou soie', duration: '10 min', price: '5€' },
]

export const testimonials = [
  {
    quote:
      "Un vrai moment de bonheur ! Ruth prend le temps de vous écouter et de s'adapter à vos besoins. Le massage aux pierres chaudes est une merveille, je ressors légère à chaque fois.",
    author: 'Marie L.',
    initial: 'M',
  },
  {
    quote:
      "Enfin un institut où l'on se sent comme chez soi ! L'ambiance est douce, Ruth est aux petits soins. Mon rendez-vous mensuel est devenu indispensable.",
    author: 'Nathalie P.',
    initial: 'N',
  },
  {
    quote:
      "Première visite et déjà conquise. L'accueil est chaleureux, le cadre apaisant. Ruth est une vraie professionnelle qui aime son métier, ça se sent !",
    author: 'Camille R.',
    initial: 'C',
  },
]

export const about = {
  kicker: 'Enchantée',
  title: 'Je suis Ruth, votre esthéticienne',
  image: '/img/founder.png',
  paragraphs: [
    "La beauté m'a toujours fascinée. Après mon BP Esthétique et plusieurs années d'expérience, j'ai voulu créer un lieu qui me ressemble : chaleureux, intimiste, où chaque cliente se sent unique et écoutée.",
    "C'est à Roche la Molière que j'ai posé mes valises pour ouvrir Rituel Beauté. Un petit coin de la Loire où le temps s'arrête, loin de l'agitation. Ici, pas de file d'attente ni de soins à la chaîne — juste vous et moi.",
    "Je me forme continuellement pour vous proposer le meilleur : nouvelles techniques, produits naturels, approche personnalisée. Votre bien-être est ma passion, votre sourire ma récompense.",
  ],
  philosophy: {
    kicker: 'Ma philosophie',
    title: 'Ce qui me guide',
    text: 'Trois piliers pour des soins qui vous ressemblent',
    items: [
      {
        title: 'Produits de qualité',
        text: 'Je sélectionne avec soin des produits professionnels, naturels et respectueux de votre peau pour des résultats optimaux.',
      },
      {
        title: 'Approche holistique',
        text: 'Chaque soin est pensé pour harmoniser corps et esprit, en prenant en compte vos besoins spécifiques et votre bien-être global.',
      },
      {
        title: 'Bienveillance',
        text: 'Un accueil chaleureux et une écoute attentive pour vous offrir un moment de détente dans un environnement serein.',
      },
    ],
  },
  training: {
    kicker: 'Mon parcours',
    title: 'Formations & Certifications',
    text: "Pour vous accompagner au mieux, je me forme régulièrement. Chaque nouvelle technique apprise est une façon de vous offrir des soins toujours plus efficaces et agréables.",
    items: [
      'CAP Esthétique Cosmétique Parfumerie',
      'BP Esthétique Cosmétique Parfumerie',
      'Formation Massage Californien',
      'Formation Soins Anti-âge',
      'Certification Prothésie Ongulaire',
    ],
  },
}

export const institut = {
  kicker: 'Notre Institut',
  title: 'Un écrin de douceur dans la Loire',
  paragraphs: [
    "Nichée au cœur de Roche la Molière, à deux pas de Saint-Étienne, je vous accueille dans mon institut où le temps suspend son vol. Ici, pas de bruit, pas de stress — juste vous et votre bien-être.",
    'Chaque soin est une attention particulière, réalisé avec des produits soigneusement sélectionnés. Mon objectif : que vous repartiez ressourcée, apaisée, et rayonnante.',
  ],
  image: '/img/clinic.png',
  intro:
    'Depuis plus de 10 ans, nous nous dédions à sublimer votre beauté naturelle et à vous offrir des moments de détente exceptionnels. Chez nous, chaque cliente est unique et mérite une attention particulière.',
}

export const legalPages = [
  { slug: 'mentions-legales', title: 'Mentions légales' },
  { slug: 'politique-confidentialite', title: 'Politique de confidentialité' },
]

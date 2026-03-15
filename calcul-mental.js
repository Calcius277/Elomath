const { useState, useEffect, useCallback, useRef } = React;


// ─── PALETTE ──────────────────────────────────────────────────────────────────
const DARK = {
  bg:"#09090f", surf:"#111118", surf2:"#18181f", surf3:"#1f1f28",
  border:"rgba(255,255,255,0.06)", text:"#eeeef5", sub:"#7070a0",
  muted:"#38384a", navBg:"#0c0c12", progBg:"#1f1f28",
};
const LIGHT = {
  bg:"#f2f2f7", surf:"#ffffff", surf2:"#e8e8f0", surf3:"#dcdce8",
  border:"rgba(0,0,0,0.07)", text:"#0a0a14", sub:"#6060a0",
  muted:"#b0b0c8", navBg:"#f8f8fc", progBg:"#e8e8f0",
};
const GOLD="#f5c842", BLUE="#4f7ef8", GREEN="#3ecf8e", RED="#f25f5c", PURPLE="#9b8afb";
const FF=`"Syne",sans-serif`, FM=`"Space Mono",monospace`;

// ─── I18N ─────────────────────────────────────────────────────────────────────
function detectLang(){
  const l=(navigator.language||navigator.userLanguage||"fr").toLowerCase().slice(0,2);
  return ["fr","en","es","it","pt"].includes(l)?l:"en";
}

const I18N={
fr:{
  // Navigation & actions
  play:"⚔ Jouer — Ranked", train:"✦ S'entraîner — Casual",
  statsNav:"📊 Stats & Rangs", historyNav:"🕓 Historique",
  next:"Suivant →", skip:"Passer", letsgo:"C'est parti !",
  close:"Fermer", back:"Retour à l'accueil",
  endSession:"Terminer la session", newSession:"Nouvelle session",
  reviewErrors:"Revoir les erreurs",
  // Home labels
  precision:"Précision", bestStreak:"Meilleure série", currentStreak:"Série en cours",
  dailyGoalLabel:"Objectif du jour", streak:"Jours consécutifs",
  totalQuestions:"Questions totales", gems:"Gemmes",
  dailyChallenges:"Défis du jour", allDone:"✦ Tout accompli !",
  // Game
  timeout:"Temps écoulé", correct:"Correct", yourAnswer:"Ta réponse :",
  ranked:"ranked", casual:"casual",
  fatigue25:"⚠ Fatigue −25% gains Elo", fatigue50:"⚠ Fatigue −50% gains Elo",
  privacyPolicy:"Politique de confidentialité",
  // Shop
  shop:"Boutique", notEnoughGems:"Gemmes insuffisantes",
  dailyGoalShop:"Objectif du jour",
  // Drill
  drillTitle:"🎯 Drill ciblé", drillSub:"Casual · sans risque Elo",
  drillDesc:"Entraîne-toi sur un seul type de calcul.",
  drillRed:"Rouge", drillOrange:"orange", drillGreen:"vert",
  drillWeakLegend:"= point faible", drillMidLegend:"= moyen", drillGoodLegend:"= maîtrisé",
  // Revision
  revisionDone:"Révision terminée !", revision:"Révision",
  // Recap
  recapPrecision:"Précision", recapBestStreak:"Meilleure série",
  recapFastest:"La plus rapide", recapEloGain:"Gain Elo",
  recapEloLoss:"Perte Elo", recapDuration:"Durée",
  // Weakness
  weakYouFail:"Tu rates", weakOfType:"des", weakPractice:"— entraîne-toi en Casual sur ce type.",
  weakPoint:"est ton point faible cette session", weakRate:"de réussite",
  weakBest:"Belle session équilibrée — continue à ce rythme !",
  weakTitle:"Analyse · Points clés",
  // Advice
  adviceDifficult:"Session difficile — passe en Casual pour t'entraîner sans risque.",
  // Portrait
  portrait:"L'app fonctionne en portrait",
  // Type labels
  types:{add:"Addition",sub:"Soustraction",mul:"Multiplication",div:"Division",pct:"Pourcentage",sq:"Carré",cb:"Cube",expr:"Expression"},
  // Tier labels
  tiers:{1:"🥉 Bronze",2:"🥈 Argent",3:"🥇 Or"},
  // Challenge pool labels/descs
  challenges:{
    vol10:{label:"Volume",desc:"Fais 10 questions ranked"},
    prec8:{label:"Précision",desc:"8 bonnes réponses ranked"},
    streak4:{label:"Série",desc:"Atteins une série de 4"},
    mul6:{label:"Calcul ×",desc:"6 multiplications correctes"},
    div5:{label:"Calcul ÷",desc:"5 divisions correctes"},
    fast5:{label:"Réflexes",desc:"5 réponses en moins de 5s"},
    vol20:{label:"Endurance",desc:"Fais 20 questions ranked"},
    prec15:{label:"Sharpshooter",desc:"15 bonnes réponses ranked"},
    streak7:{label:"En feu",desc:"Atteins une série de 7"},
    elo40:{label:"Progression",desc:"Gagne 40 pts d'Elo"},
    mul10:{label:"×10",desc:"10 multiplications correctes"},
    pct6:{label:"Pourcentages",desc:"6 pourcentages corrects"},
    vol35:{label:"Marathon",desc:"Fais 35 questions ranked"},
    prec25:{label:"Maître",desc:"25 bonnes réponses ranked"},
    streak12:{label:"Légende",desc:"Atteins une série de 12"},
    elo80:{label:"Ascension",desc:"Gagne 80 pts d'Elo"},
    expr8:{label:"Expressions",desc:"8 expressions correctes"},
    sq6:{label:"Carrés",desc:"6 carrés corrects"},
  },
  // Onboarding
  onboarding:[
    {icon:"∑",title:"Bienvenue dans EloMath",body:"Entraîne ton cerveau avec des calculs adaptés à ton niveau. Plus tu progresses, plus les questions deviennent exigeantes.",cta:"Suivant →"},
    {icon:"⚡",title:"Le système Elo",body:"Ton Elo commence à 1 200. Réponds vite et juste pour le faire monter. Chaque rang débloque une personnalité mathématique historique.",sub:"1 000 → 10 000",subColor:"#f5c842",cta:"Suivant →"},
    {icon:"⏱",title:"Le timer",body:"Tu as entre 10 et 30 secondes selon ton Elo. Répondre dans la première moitié du temps te rapporte bien plus de points.",sub:"Rapide = plus d'Elo",subColor:"#3ecf8e",cta:"Suivant →"},
    {icon:"⚔",title:"Ranked vs Casual",body:"Ranked : ton Elo monte ou descend — mode principal. Casual : sans conséquence, idéal pour explorer sans risquer ton score.",sub:"Elo en jeu · Ou pas",subColor:"#9b8afb",cta:"Suivant →"},
    {icon:"🎯",title:"Le Drill ciblé",body:"Après quelques parties, un bloc Drill ciblé apparaît sur l'accueil. Il te montre tes points faibles et te permet de t'entraîner uniquement sur ce type de calcul — en Casual, sans risque Elo.",sub:"Rouge = point faible · Vert = maîtrisé",subColor:"#f25f5c",cta:"C'est parti !"},
  ],
  // Personalities
  personalities:[
    {name:"Thalès",era:"~600 av. J.-C.",quote:"Le premier à avoir prouvé un théorème. Il comptait les étoiles et les pyramides."},
    {name:"Fibonacci",era:"1170–1250",quote:"A ramené les chiffres arabes en Europe. Comptait des lapins et a changé les maths pour toujours."},
    {name:"Descartes",era:"1596–1650",quote:"A mis les maths dans un plan. Méthodique, carré. « Je pense donc je calcule. »"},
    {name:"Newton",era:"1643–1727",quote:"A inventé le calcul infinitésimal pour s'en servir. La vitesse et la précision au service d'un but."},
    {name:"Euler",era:"1707–1783",quote:"Le plus prolifique de l'histoire. A produit des théorèmes même après être devenu aveugle."},
    {name:"Gauss",era:"1777–1855",quote:"Enfant, il a trouvé la somme de 1 à 100 en quelques secondes. Pas en comptant — en voyant la structure."},
    {name:"Galois",era:"1811–1832",quote:"Mort à 20 ans. A fondé la théorie des groupes la nuit avant son duel. Génie pur sous pression maximale."},
    {name:"Ramanujan",era:"1887–1920",quote:"Autodidacte qui envoyait des formules sans bibliothèque. Les nombres lui parlaient."},
    {name:"Einstein",era:"1879–1955",quote:"Pas le meilleur calculateur — le meilleur penseur. À ce niveau tu ne calcules plus, tu vois les réponses."},
  ],
  // Method sheets
  methods:{
    mul:{title:"Multiplication mentale",icon:"×",intro:"Décompose pour multiplier vite.",steps:[
      {title:"Petits × petits (< 10)",body:"Mémorise les tables jusqu'à 10×10.",ex:"7 × 8 = 56"},
      {title:"Grand × petit : décompose",body:"24×7 = (20×7)+(4×7) = 140+28 = 168.",ex:"24 × 7 = 168"},
      {title:"Grand × grand : croix",body:"47×13 = (47×10)+(47×3) = 470+141 = 611.",ex:"47 × 13 = 611"},
      {title:"Astuce × 9",body:"N×9 = N×10 − N.",ex:"8 × 9 = 72"},
    ]},
    div:{title:"Division mentale",icon:"÷",intro:"La division c'est la multiplication à l'envers.",steps:[
      {title:"Pense multiplication inverse",body:"56÷7 : demande-toi '7×? = 56'. Réponse : 8.",ex:"56 ÷ 7 = 8"},
      {title:"Diviseur à deux chiffres",body:"168÷12 : 12×10=120, reste 48. 12×4=48. Donc 14.",ex:"168 ÷ 12 = 14"},
      {title:"Grande division : blocs",body:"840÷24 : 24×30=720, reste 120. 24×5=120. Donc 35.",ex:"840 ÷ 24 = 35"},
      {title:"Simplifier d'abord",body:"120÷15 → divise par 5 → 24÷3 = 8.",ex:"120 ÷ 15 = 8"},
    ]},
    pct:{title:"Pourcentages",icon:"%",intro:"Les pourcentages sont des fractions déguisées.",steps:[
      {title:"10% et 1% comme base",body:"10%=÷10, 1%=÷100. Tous les autres % se construisent à partir de là.",ex:"10% de 80 = 8"},
      {title:"Fractions clés",body:"25%=¼, 50%=½, 75%=¾, 20%=⅕.",ex:"25% de 80 = 20"},
      {title:"Composer : 35%",body:"35% = 30%+5% = 3×10% + 10%÷2.",ex:"35% de 60 = 21"},
      {title:"Symétrie utile",body:"12% de 350 = 350% de 12 = 42.",ex:"12% de 350 = 42"},
    ]},
    sq:{title:"Carrés",icon:"²",intro:"(a+b)² = a² + 2ab + b² — ton meilleur outil.",steps:[
      {title:"Carrés à mémoriser (1–15)",body:"1,4,9,16,25,36,49,64,81,100,121,144,169,196,225.",ex:"13² = 169"},
      {title:"Identité (a+b)²",body:"27² = (25+2)² = 625+100+4 = 729.",ex:"27² = 729"},
      {title:"Identité (a−b)²",body:"49² = (50−1)² = 2500−100+1 = 2401.",ex:"49² = 2401"},
      {title:"Différence de carrés",body:"51×49 = (50+1)(50−1) = 2500−1 = 2499.",ex:"51 × 49 = 2499"},
    ]},
    cb:{title:"Cubes",icon:"³",intro:"N³ = N × N². Calcule le carré d'abord.",steps:[
      {title:"Cubes à mémoriser (1–10)",body:"1,8,27,64,125,216,343,512,729,1000.",ex:"7³ = 343"},
      {title:"Méthode en deux temps",body:"12³ : 12²=144, puis 144×12=1728.",ex:"12³ = 1728"},
      {title:"Grand cube",body:"18³ : 18²=324, puis 324×18=5832.",ex:"18³ = 5832"},
      {title:"Astuce parité",body:"N impair → N³ impair. N pair → N³ pair.",ex:"5³ = 125"},
    ]},
    expr:{title:"Expressions & priorités",icon:"∑",intro:"× et ÷ AVANT + et −. Toujours.",steps:[
      {title:"Règle fondamentale",body:"Dans a×b+c, calcule a×b EN PREMIER.",ex:"4×7+12 = 40"},
      {title:"Double produit",body:"4×5+3×6 : calcule les deux produits, puis additionne.",ex:"4×5+3×6 = 38"},
      {title:"Chaîne avec soustraction",body:"20+4×7−3 : d'abord 4×7=28, puis 20+28=48, enfin 48−3=45.",ex:"20+4×7−3 = 45"},
      {title:"Deux produits − un terme",body:"7×8+5×6−4 : 56+30=86, puis 86−4=82.",ex:"7×8+5×6−4 = 82"},
    ]},
  },
  // Type hints (new type popup)
  typeHints:{
    mul:{hint:"Décompose : 24×7 = (20×7)+(4×7)",ex:"24 × 7 = 168"},
    div:{hint:"Pense multiplication inverse : ?×b = a",ex:"168 ÷ 12 = 14"},
    pct:{hint:"10%=÷10, puis compose : 35% = 3×10%+5%",ex:"35% de 60 = 21"},
    expr:{hint:"× et ÷ AVANT + et −. Calcule d'abord.",ex:"4×7+12 = 40"},
    sq:{hint:"Utilise (a+b)² = a²+2ab+b²",ex:"27² = 729"},
    cb:{hint:"N³ = N × N². Calcule N² d'abord.",ex:"12³ = 1728"},
  },
},
// ─── ENGLISH ───────────────────────────────────────────────────────────────────
en:{
  play:"⚔ Play — Ranked", train:"✦ Practice — Casual",
  statsNav:"📊 Stats & Ranks", historyNav:"🕓 History",
  next:"Next →", skip:"Skip", letsgo:"Let's go!",
  close:"Close", back:"Back to home",
  endSession:"End session", newSession:"New session",
  reviewErrors:"Review mistakes",
  precision:"Accuracy", bestStreak:"Best streak", currentStreak:"Current streak",
  dailyGoalLabel:"Daily goal", streak:"Day streak",
  totalQuestions:"Total questions", gems:"Gems",
  dailyChallenges:"Daily challenges", allDone:"✦ All done!",
  timeout:"Time's up", correct:"Correct", yourAnswer:"Your answer:",
  ranked:"ranked", casual:"casual",
  fatigue25:"⚠ Fatigue −25% Elo gains", fatigue50:"⚠ Fatigue −50% Elo gains",
  privacyPolicy:"Privacy policy",
  shop:"Shop", notEnoughGems:"Not enough gems",
  dailyGoalShop:"Daily goal",
  drillTitle:"🎯 Targeted Drill", drillSub:"Casual · no Elo risk",
  drillDesc:"Train on one calculation type only.",
  drillRed:"Red", drillOrange:"orange", drillGreen:"green",
  drillWeakLegend:"= weak point", drillMidLegend:"= average", drillGoodLegend:"= mastered",
  revisionDone:"Revision complete!", revision:"Revision",
  recapPrecision:"Accuracy", recapBestStreak:"Best streak",
  recapFastest:"Fastest", recapEloGain:"Elo gain",
  recapEloLoss:"Elo loss", recapDuration:"Duration",
  weakYouFail:"You miss", weakOfType:"of", weakPractice:"— practice in Casual.",
  weakPoint:"is your weak point this session", weakRate:"accuracy",
  weakBest:"Well-balanced session — keep it up!",
  weakTitle:"Analysis · Key points",
  adviceDifficult:"Tough session — switch to Casual to train without risk.",
  portrait:"App works in portrait mode",
  types:{add:"Addition",sub:"Subtraction",mul:"Multiplication",div:"Division",pct:"Percentage",sq:"Square",cb:"Cube",expr:"Expression"},
  tiers:{1:"🥉 Bronze",2:"🥈 Silver",3:"🥇 Gold"},
  challenges:{
    vol10:{label:"Volume",desc:"Answer 10 ranked questions"},
    prec8:{label:"Precision",desc:"8 correct ranked answers"},
    streak4:{label:"Streak",desc:"Reach a streak of 4"},
    mul6:{label:"Multiply",desc:"6 correct multiplications"},
    div5:{label:"Divide",desc:"5 correct divisions"},
    fast5:{label:"Reflexes",desc:"5 answers under 5 seconds"},
    vol20:{label:"Endurance",desc:"Answer 20 ranked questions"},
    prec15:{label:"Sharpshooter",desc:"15 correct ranked answers"},
    streak7:{label:"On fire",desc:"Reach a streak of 7"},
    elo40:{label:"Progress",desc:"Gain 40 Elo points"},
    mul10:{label:"×10",desc:"10 correct multiplications"},
    pct6:{label:"Percentages",desc:"6 correct percentages"},
    vol35:{label:"Marathon",desc:"Answer 35 ranked questions"},
    prec25:{label:"Master",desc:"25 correct ranked answers"},
    streak12:{label:"Legend",desc:"Reach a streak of 12"},
    elo80:{label:"Ascension",desc:"Gain 80 Elo points"},
    expr8:{label:"Expressions",desc:"8 correct expressions"},
    sq6:{label:"Squares",desc:"6 correct squares"},
  },
  onboarding:[
    {icon:"∑",title:"Welcome to EloMath",body:"Train your brain with calculations adapted to your level. The better you get, the harder the questions become.",cta:"Next →"},
    {icon:"⚡",title:"The Elo system",body:"Your Elo starts at 1,200. Answer fast and correctly to climb. Each rank unlocks a legendary mathematician.",sub:"1,000 → 10,000",subColor:"#f5c842",cta:"Next →"},
    {icon:"⏱",title:"The timer",body:"You have 10 to 30 seconds depending on your Elo. Answering in the first half earns significantly more points.",sub:"Fast = more Elo",subColor:"#3ecf8e",cta:"Next →"},
    {icon:"⚔",title:"Ranked vs Casual",body:"Ranked: Elo goes up or down — main mode. Casual: play freely, no consequences. Perfect for exploring without risk.",sub:"Elo at stake · Or not",subColor:"#9b8afb",cta:"Next →"},
    {icon:"🎯",title:"Targeted Drill",body:"After a few sessions, a Drill block appears on the home screen. It shows your weak spots and lets you train on just that calculation type — in Casual, no Elo risk.",sub:"Red = weak point · Green = mastered",subColor:"#f25f5c",cta:"Let's go!"},
  ],
  personalities:[
    {name:"Thales",era:"~600 BC",quote:"The first to prove a theorem. He measured stars and pyramids by their shadows."},
    {name:"Fibonacci",era:"1170–1250",quote:"Brought Arabic numerals to Europe. Counted rabbits and changed math forever."},
    {name:"Descartes",era:"1596–1650",quote:"Put math on a grid. Methodical, precise. 'I think, therefore I calculate.'"},
    {name:"Newton",era:"1643–1727",quote:"Invented calculus to use it. Speed and precision in service of a goal."},
    {name:"Euler",era:"1707–1783",quote:"The most prolific mathematician in history. Kept producing theorems even after going blind."},
    {name:"Gauss",era:"1777–1855",quote:"As a child, summed 1 to 100 in seconds. Not by counting — by seeing the structure."},
    {name:"Galois",era:"1811–1832",quote:"Died at 20. Founded group theory the night before his duel. Pure genius under maximum pressure."},
    {name:"Ramanujan",era:"1887–1920",quote:"Self-taught, sending formulas without a library. Numbers spoke to him."},
    {name:"Einstein",era:"1879–1955",quote:"Not the best calculator — the best thinker. At this level you don't calculate, you see the answers."},
  ],
  methods:{
    mul:{title:"Mental Multiplication",icon:"×",intro:"Decompose to multiply fast.",steps:[
      {title:"Small × small (< 10)",body:"Memorize times tables up to 10×10.",ex:"7 × 8 = 56"},
      {title:"Large × small: decompose",body:"24×7 = (20×7)+(4×7) = 140+28 = 168.",ex:"24 × 7 = 168"},
      {title:"Large × large: cross",body:"47×13 = (47×10)+(47×3) = 470+141 = 611.",ex:"47 × 13 = 611"},
      {title:"Trick × 9",body:"N×9 = N×10 − N.",ex:"8 × 9 = 72"},
    ]},
    div:{title:"Mental Division",icon:"÷",intro:"Division is multiplication in reverse.",steps:[
      {title:"Think reverse multiplication",body:"56÷7: ask '7×? = 56'. Answer: 8.",ex:"56 ÷ 7 = 8"},
      {title:"Two-digit divisor",body:"168÷12: 12×10=120, rem 48. 12×4=48. So 14.",ex:"168 ÷ 12 = 14"},
      {title:"Large division: blocks",body:"840÷24: 24×30=720, rem 120. 24×5=120. So 35.",ex:"840 ÷ 24 = 35"},
      {title:"Simplify first",body:"120÷15 → divide both by 5 → 24÷3 = 8.",ex:"120 ÷ 15 = 8"},
    ]},
    pct:{title:"Percentages",icon:"%",intro:"Percentages are fractions in disguise.",steps:[
      {title:"10% and 1% as base",body:"10%=÷10, 1%=÷100. All others build from these.",ex:"10% of 80 = 8"},
      {title:"Key fractions",body:"25%=¼, 50%=½, 75%=¾, 20%=⅕.",ex:"25% of 80 = 20"},
      {title:"Compose: 35%",body:"35% = 30%+5% = 3×10% + 10%÷2.",ex:"35% of 60 = 21"},
      {title:"Useful symmetry",body:"12% of 350 = 350% of 12 = 42.",ex:"12% of 350 = 42"},
    ]},
    sq:{title:"Squares",icon:"²",intro:"(a+b)² = a²+2ab+b² — your best tool.",steps:[
      {title:"Memorize squares (1–15)",body:"1,4,9,16,25,36,49,64,81,100,121,144,169,196,225.",ex:"13² = 169"},
      {title:"Identity (a+b)²",body:"27² = (25+2)² = 625+100+4 = 729.",ex:"27² = 729"},
      {title:"Identity (a−b)²",body:"49² = (50−1)² = 2500−100+1 = 2401.",ex:"49² = 2401"},
      {title:"Difference of squares",body:"51×49 = (50+1)(50−1) = 2500−1 = 2499.",ex:"51 × 49 = 2499"},
    ]},
    cb:{title:"Cubes",icon:"³",intro:"N³ = N × N². Compute the square first.",steps:[
      {title:"Memorize cubes (1–10)",body:"1,8,27,64,125,216,343,512,729,1000.",ex:"7³ = 343"},
      {title:"Two-step method",body:"12³: 12²=144, then 144×12=1728.",ex:"12³ = 1728"},
      {title:"Large cube",body:"18³: 18²=324, then 324×18=5832.",ex:"18³ = 5832"},
      {title:"Parity trick",body:"Odd N → odd N³. Even N → even N³.",ex:"5³ = 125"},
    ]},
    expr:{title:"Expressions & priorities",icon:"∑",intro:"× and ÷ BEFORE + and −. Always.",steps:[
      {title:"Fundamental rule",body:"In a×b+c, compute a×b FIRST.",ex:"4×7+12 = 40"},
      {title:"Double product",body:"4×5+3×6: compute both products, then add.",ex:"4×5+3×6 = 38"},
      {title:"Chain with subtraction",body:"20+4×7−3: first 4×7=28, then 20+28=48, then 48−3=45.",ex:"20+4×7−3 = 45"},
      {title:"Two products − one term",body:"7×8+5×6−4: 56+30=86, then 86−4=82.",ex:"7×8+5×6−4 = 82"},
    ]},
  },
  typeHints:{
    mul:{hint:"Decompose: 24×7 = (20×7)+(4×7)",ex:"24 × 7 = 168"},
    div:{hint:"Think reverse multiply: ?×b = a",ex:"168 ÷ 12 = 14"},
    pct:{hint:"10%=÷10, then compose: 35%=3×10%+5%",ex:"35% of 60 = 21"},
    expr:{hint:"× and ÷ BEFORE + and −.",ex:"4×7+12 = 40"},
    sq:{hint:"Use (a+b)² = a²+2ab+b²",ex:"27² = 729"},
    cb:{hint:"N³ = N × N². Compute N² first.",ex:"12³ = 1728"},
  },
},
// ─── ESPAÑOL ──────────────────────────────────────────────────────────────────
es:{
  play:"⚔ Jugar — Ranked", train:"✦ Entrenar — Casual",
  statsNav:"📊 Stats y Rangos", historyNav:"🕓 Historial",
  next:"Siguiente →", skip:"Saltar", letsgo:"¡Empecemos!",
  close:"Cerrar", back:"Volver al inicio",
  endSession:"Terminar sesión", newSession:"Nueva sesión",
  reviewErrors:"Repasar errores",
  precision:"Precisión", bestStreak:"Mejor racha", currentStreak:"Racha actual",
  dailyGoalLabel:"Objetivo diario", streak:"Días seguidos",
  totalQuestions:"Preguntas totales", gems:"Gemas",
  dailyChallenges:"Desafíos del día", allDone:"✦ ¡Todo completado!",
  timeout:"Tiempo agotado", correct:"Correcto", yourAnswer:"Tu respuesta:",
  ranked:"ranked", casual:"casual",
  fatigue25:"⚠ Fatiga −25% ganancias Elo", fatigue50:"⚠ Fatiga −50% ganancias Elo",
  privacyPolicy:"Política de privacidad",
  shop:"Tienda", notEnoughGems:"Gemas insuficientes",
  dailyGoalShop:"Objetivo diario",
  drillTitle:"🎯 Entrenamiento dirigido", drillSub:"Casual · sin riesgo Elo",
  drillDesc:"Entrena en un solo tipo de cálculo.",
  drillRed:"Rojo", drillOrange:"naranja", drillGreen:"verde",
  drillWeakLegend:"= punto débil", drillMidLegend:"= regular", drillGoodLegend:"= dominado",
  revisionDone:"¡Revisión completada!", revision:"Revisión",
  recapPrecision:"Precisión", recapBestStreak:"Mejor racha",
  recapFastest:"Más rápida", recapEloGain:"Ganancia Elo",
  recapEloLoss:"Pérdida Elo", recapDuration:"Duración",
  weakYouFail:"Fallas el", weakOfType:"de", weakPractice:"— entrena en Casual.",
  weakPoint:"es tu punto débil en esta sesión", weakRate:"de aciertos",
  weakBest:"¡Sesión equilibrada — sigue así!",
  weakTitle:"Análisis · Puntos clave",
  adviceDifficult:"Sesión difícil — cambia a Casual para entrenar sin riesgo.",
  portrait:"La app funciona en modo retrato",
  types:{add:"Suma",sub:"Resta",mul:"Multiplicación",div:"División",pct:"Porcentaje",sq:"Cuadrado",cb:"Cubo",expr:"Expresión"},
  tiers:{1:"🥉 Bronce",2:"🥈 Plata",3:"🥇 Oro"},
  challenges:{
    vol10:{label:"Volumen",desc:"Responde 10 preguntas ranked"},
    prec8:{label:"Precisión",desc:"8 respuestas correctas ranked"},
    streak4:{label:"Racha",desc:"Alcanza una racha de 4"},
    mul6:{label:"Multiplicar",desc:"6 multiplicaciones correctas"},
    div5:{label:"Dividir",desc:"5 divisiones correctas"},
    fast5:{label:"Reflejos",desc:"5 respuestas en menos de 5s"},
    vol20:{label:"Resistencia",desc:"Responde 20 preguntas ranked"},
    prec15:{label:"Francotirador",desc:"15 respuestas correctas ranked"},
    streak7:{label:"En llamas",desc:"Alcanza una racha de 7"},
    elo40:{label:"Progreso",desc:"Gana 40 puntos de Elo"},
    mul10:{label:"×10",desc:"10 multiplicaciones correctas"},
    pct6:{label:"Porcentajes",desc:"6 porcentajes correctos"},
    vol35:{label:"Maratón",desc:"Responde 35 preguntas ranked"},
    prec25:{label:"Maestro",desc:"25 respuestas correctas ranked"},
    streak12:{label:"Leyenda",desc:"Alcanza una racha de 12"},
    elo80:{label:"Ascensión",desc:"Gana 80 puntos de Elo"},
    expr8:{label:"Expresiones",desc:"8 expresiones correctas"},
    sq6:{label:"Cuadrados",desc:"6 cuadrados correctos"},
  },
  onboarding:[
    {icon:"∑",title:"Bienvenido a EloMath",body:"Entrena tu mente con cálculos adaptados a tu nivel. Cuanto más avances, más difíciles serán las preguntas.",cta:"Siguiente →"},
    {icon:"⚡",title:"El sistema Elo",body:"Tu Elo comienza en 1.200. Responde rápido y bien para subir. Cada rango desbloquea un matemático histórico.",sub:"1.000 → 10.000",subColor:"#f5c842",cta:"Siguiente →"},
    {icon:"⏱",title:"El temporizador",body:"Tienes entre 10 y 30 segundos según tu Elo. Responder en la primera mitad del tiempo te da muchos más puntos.",sub:"Rápido = más Elo",subColor:"#3ecf8e",cta:"Siguiente →"},
    {icon:"⚔",title:"Ranked vs Casual",body:"Ranked: tu Elo sube o baja — modo principal. Casual: sin consecuencias, ideal para explorar sin riesgo.",sub:"Elo en juego · O no",subColor:"#9b8afb",cta:"Siguiente →"},
    {icon:"🎯",title:"Entrenamiento dirigido",body:"Tras varias partidas, aparece un bloque de Drill en la pantalla de inicio. Muestra tus puntos débiles y te permite entrenar solo ese tipo de cálculo — en Casual, sin riesgo Elo.",sub:"Rojo = punto débil · Verde = dominado",subColor:"#f25f5c",cta:"¡Empecemos!"},
  ],
  personalities:[
    {name:"Tales",era:"~600 a.C.",quote:"El primero en demostrar un teorema. Medía pirámides y estrellas con su sombra."},
    {name:"Fibonacci",era:"1170–1250",quote:"Introdujo los números árabes en Europa. Contó conejos y cambió las matemáticas para siempre."},
    {name:"Descartes",era:"1596–1650",quote:"Puso las matemáticas en un plano. Metódico, preciso. 'Pienso, luego calculo.'"},
    {name:"Newton",era:"1643–1727",quote:"Inventó el cálculo infinitesimal para usarlo. Velocidad y precisión al servicio de un objetivo."},
    {name:"Euler",era:"1707–1783",quote:"El matemático más prolífico de la historia. Siguió produciendo teoremas incluso después de quedarse ciego."},
    {name:"Gauss",era:"1777–1855",quote:"De niño, sumó del 1 al 100 en segundos. No contando — viendo la estructura."},
    {name:"Galois",era:"1811–1832",quote:"Murió a los 20 años. Fundó la teoría de grupos la noche antes de su duelo."},
    {name:"Ramanujan",era:"1887–1920",quote:"Autodidacta que enviaba fórmulas sin biblioteca. Los números le hablaban."},
    {name:"Einstein",era:"1879–1955",quote:"No el mejor calculador — el mejor pensador. A este nivel no calculas, ves las respuestas."},
  ],
  methods:{
    mul:{title:"Multiplicación mental",icon:"×",intro:"Descompone para multiplicar rápido.",steps:[
      {title:"Pequeño × pequeño (< 10)",body:"Memoriza las tablas hasta 10×10.",ex:"7 × 8 = 56"},
      {title:"Grande × pequeño: descompón",body:"24×7 = (20×7)+(4×7) = 140+28 = 168.",ex:"24 × 7 = 168"},
      {title:"Grande × grande: cruzado",body:"47×13 = (47×10)+(47×3) = 470+141 = 611.",ex:"47 × 13 = 611"},
      {title:"Truco × 9",body:"N×9 = N×10 − N.",ex:"8 × 9 = 72"},
    ]},
    div:{title:"División mental",icon:"÷",intro:"La división es la multiplicación al revés.",steps:[
      {title:"Piensa en multiplicación inversa",body:"56÷7: '7×? = 56'. Respuesta: 8.",ex:"56 ÷ 7 = 8"},
      {title:"Divisor de dos dígitos",body:"168÷12: 12×10=120, resto 48. 12×4=48. Total 14.",ex:"168 ÷ 12 = 14"},
      {title:"División grande: bloques",body:"840÷24: 24×30=720, resto 120. 24×5=120. Total 35.",ex:"840 ÷ 24 = 35"},
      {title:"Simplificar primero",body:"120÷15 → dividir ambos por 5 → 24÷3 = 8.",ex:"120 ÷ 15 = 8"},
    ]},
    pct:{title:"Porcentajes",icon:"%",intro:"Los porcentajes son fracciones disfrazadas.",steps:[
      {title:"10% y 1% como base",body:"10%=÷10, 1%=÷100. Todos los demás se construyen desde aquí.",ex:"10% de 80 = 8"},
      {title:"Fracciones clave",body:"25%=¼, 50%=½, 75%=¾, 20%=⅕.",ex:"25% de 80 = 20"},
      {title:"Componer: 35%",body:"35% = 30%+5% = 3×10%+10%÷2.",ex:"35% de 60 = 21"},
      {title:"Simetría útil",body:"12% de 350 = 350% de 12 = 42.",ex:"12% de 350 = 42"},
    ]},
    sq:{title:"Cuadrados",icon:"²",intro:"(a+b)² = a²+2ab+b² — tu mejor herramienta.",steps:[
      {title:"Memorizar cuadrados (1–15)",body:"1,4,9,16,25,36,49,64,81,100,121,144,169,196,225.",ex:"13² = 169"},
      {title:"Identidad (a+b)²",body:"27² = (25+2)² = 625+100+4 = 729.",ex:"27² = 729"},
      {title:"Identidad (a−b)²",body:"49² = (50−1)² = 2500−100+1 = 2401.",ex:"49² = 2401"},
      {title:"Diferencia de cuadrados",body:"51×49 = (50+1)(50−1) = 2500−1 = 2499.",ex:"51 × 49 = 2499"},
    ]},
    cb:{title:"Cubos",icon:"³",intro:"N³ = N × N². Calcula el cuadrado primero.",steps:[
      {title:"Memorizar cubos (1–10)",body:"1,8,27,64,125,216,343,512,729,1000.",ex:"7³ = 343"},
      {title:"Método en dos pasos",body:"12³: 12²=144, luego 144×12=1728.",ex:"12³ = 1728"},
      {title:"Cubo grande",body:"18³: 18²=324, luego 324×18=5832.",ex:"18³ = 5832"},
      {title:"Truco de paridad",body:"N impar → N³ impar. N par → N³ par.",ex:"5³ = 125"},
    ]},
    expr:{title:"Expresiones y prioridades",icon:"∑",intro:"× y ÷ ANTES que + y −. Siempre.",steps:[
      {title:"Regla fundamental",body:"En a×b+c, calcula a×b PRIMERO.",ex:"4×7+12 = 40"},
      {title:"Doble producto",body:"4×5+3×6: calcula los dos productos, luego suma.",ex:"4×5+3×6 = 38"},
      {title:"Cadena con resta",body:"20+4×7−3: primero 4×7=28, luego 20+28=48, finalmente 48−3=45.",ex:"20+4×7−3 = 45"},
      {title:"Dos productos − un término",body:"7×8+5×6−4: 56+30=86, luego 86−4=82.",ex:"7×8+5×6−4 = 82"},
    ]},
  },
  typeHints:{
    mul:{hint:"Descompón: 24×7 = (20×7)+(4×7)",ex:"24 × 7 = 168"},
    div:{hint:"Piensa multiplicación inversa: ?×b = a",ex:"168 ÷ 12 = 14"},
    pct:{hint:"10%=÷10, luego compón: 35%=3×10%+5%",ex:"35% de 60 = 21"},
    expr:{hint:"× y ÷ ANTES que + y −.",ex:"4×7+12 = 40"},
    sq:{hint:"Usa (a+b)² = a²+2ab+b²",ex:"27² = 729"},
    cb:{hint:"N³ = N × N². Calcula N² primero.",ex:"12³ = 1728"},
  },
},
// ─── ITALIANO ─────────────────────────────────────────────────────────────────
it:{
  play:"⚔ Gioca — Ranked", train:"✦ Allenati — Casual",
  statsNav:"📊 Stats e Ranghi", historyNav:"🕓 Cronologia",
  next:"Avanti →", skip:"Salta", letsgo:"Iniziamo!",
  close:"Chiudi", back:"Torna all'inizio",
  endSession:"Termina sessione", newSession:"Nuova sessione",
  reviewErrors:"Ripassare gli errori",
  precision:"Precisione", bestStreak:"Serie migliore", currentStreak:"Serie attuale",
  dailyGoalLabel:"Obiettivo del giorno", streak:"Giorni consecutivi",
  totalQuestions:"Domande totali", gems:"Gemme",
  dailyChallenges:"Sfide del giorno", allDone:"✦ Tutto completato!",
  timeout:"Tempo scaduto", correct:"Corretto", yourAnswer:"La tua risposta:",
  ranked:"ranked", casual:"casual",
  fatigue25:"⚠ Stanchezza −25% guadagni Elo", fatigue50:"⚠ Stanchezza −50% guadagni Elo",
  privacyPolicy:"Informativa sulla privacy",
  shop:"Negozio", notEnoughGems:"Gemme insufficienti",
  dailyGoalShop:"Obiettivo del giorno",
  drillTitle:"🎯 Allenamento mirato", drillSub:"Casual · senza rischio Elo",
  drillDesc:"Allenati su un solo tipo di calcolo.",
  drillRed:"Rosso", drillOrange:"arancione", drillGreen:"verde",
  drillWeakLegend:"= punto debole", drillMidLegend:"= nella media", drillGoodLegend:"= padroneggiato",
  revisionDone:"Revisione completata!", revision:"Revisione",
  recapPrecision:"Precisione", recapBestStreak:"Serie migliore",
  recapFastest:"Più veloce", recapEloGain:"Guadagno Elo",
  recapEloLoss:"Perdita Elo", recapDuration:"Durata",
  weakYouFail:"Sbagli il", weakOfType:"dei", weakPractice:"— allenati in Casual.",
  weakPoint:"è il tuo punto debole in questa sessione", weakRate:"di precisione",
  weakBest:"Sessione equilibrata — continua così!",
  weakTitle:"Analisi · Punti chiave",
  adviceDifficult:"Sessione difficile — passa al Casual per allenarti senza rischi.",
  portrait:"L'app funziona in modalità verticale",
  types:{add:"Addizione",sub:"Sottrazione",mul:"Moltiplicazione",div:"Divisione",pct:"Percentuale",sq:"Quadrato",cb:"Cubo",expr:"Espressione"},
  tiers:{1:"🥉 Bronzo",2:"🥈 Argento",3:"🥇 Oro"},
  challenges:{
    vol10:{label:"Volume",desc:"Rispondi a 10 domande ranked"},
    prec8:{label:"Precisione",desc:"8 risposte corrette ranked"},
    streak4:{label:"Serie",desc:"Raggiungi una serie di 4"},
    mul6:{label:"Moltiplicare",desc:"6 moltiplicazioni corrette"},
    div5:{label:"Dividere",desc:"5 divisioni corrette"},
    fast5:{label:"Riflessi",desc:"5 risposte in meno di 5s"},
    vol20:{label:"Resistenza",desc:"Rispondi a 20 domande ranked"},
    prec15:{label:"Cecchino",desc:"15 risposte corrette ranked"},
    streak7:{label:"In fiamme",desc:"Raggiungi una serie di 7"},
    elo40:{label:"Progresso",desc:"Guadagna 40 punti Elo"},
    mul10:{label:"×10",desc:"10 moltiplicazioni corrette"},
    pct6:{label:"Percentuali",desc:"6 percentuali corrette"},
    vol35:{label:"Maratona",desc:"Rispondi a 35 domande ranked"},
    prec25:{label:"Maestro",desc:"25 risposte corrette ranked"},
    streak12:{label:"Leggenda",desc:"Raggiungi una serie di 12"},
    elo80:{label:"Ascensione",desc:"Guadagna 80 punti Elo"},
    expr8:{label:"Espressioni",desc:"8 espressioni corrette"},
    sq6:{label:"Quadrati",desc:"6 quadrati corretti"},
  },
  onboarding:[
    {icon:"∑",title:"Benvenuto in EloMath",body:"Allena la tua mente con calcoli adattati al tuo livello. Più migliori, più le domande diventano impegnative.",cta:"Avanti →"},
    {icon:"⚡",title:"Il sistema Elo",body:"Il tuo Elo inizia a 1.200. Rispondi veloce e correttamente per salire. Ogni rango sblocca un matematico storico.",sub:"1.000 → 10.000",subColor:"#f5c842",cta:"Avanti →"},
    {icon:"⏱",title:"Il timer",body:"Hai tra 10 e 30 secondi in base al tuo Elo. Rispondere nella prima metà del tempo ti dà molti più punti.",sub:"Veloce = più Elo",subColor:"#3ecf8e",cta:"Avanti →"},
    {icon:"⚔",title:"Ranked vs Casual",body:"Ranked: il tuo Elo sale o scende — modalità principale. Casual: senza conseguenze, ideale per esplorare senza rischio.",sub:"Elo in gioco · O no",subColor:"#9b8afb",cta:"Avanti →"},
    {icon:"🎯",title:"Allenamento mirato",body:"Dopo alcune partite, un blocco Drill appare nella schermata principale. Mostra i tuoi punti deboli e ti permette di allenarti solo su quel tipo di calcolo — in Casual, senza rischio Elo.",sub:"Rosso = punto debole · Verde = padroneggiato",subColor:"#f25f5c",cta:"Iniziamo!"},
  ],
  personalities:[
    {name:"Talete",era:"~600 a.C.",quote:"Il primo a dimostrare un teorema. Misurava piramidi e stelle con la loro ombra."},
    {name:"Fibonacci",era:"1170–1250",quote:"Portò i numeri arabi in Europa. Contò conigli e cambiò la matematica per sempre."},
    {name:"Cartesio",era:"1596–1650",quote:"Mise la matematica su un piano. Metodico, preciso. 'Penso, dunque calcolo.'"},
    {name:"Newton",era:"1643–1727",quote:"Inventò il calcolo infinitesimale per usarlo. Velocità e precisione al servizio di un obiettivo."},
    {name:"Eulero",era:"1707–1783",quote:"Il matematico più prolifico della storia. Continuò a produrre teoremi anche dopo essere diventato cieco."},
    {name:"Gauss",era:"1777–1855",quote:"Da bambino, sommò da 1 a 100 in pochi secondi. Non contando — vedendo la struttura."},
    {name:"Galois",era:"1811–1832",quote:"Morì a 20 anni. Fondò la teoria dei gruppi la notte prima del suo duello."},
    {name:"Ramanujan",era:"1887–1920",quote:"Autodidatta che inviava formule senza biblioteca. I numeri gli parlavano."},
    {name:"Einstein",era:"1879–1955",quote:"Non il miglior calcolatore — il miglior pensatore. A questo livello non calcoli, vedi le risposte."},
  ],
  methods:{
    mul:{title:"Moltiplicazione mentale",icon:"×",intro:"Scomponi per moltiplicare velocemente.",steps:[
      {title:"Piccolo × piccolo (< 10)",body:"Memorizza le tabelline fino a 10×10.",ex:"7 × 8 = 56"},
      {title:"Grande × piccolo: scomponi",body:"24×7 = (20×7)+(4×7) = 140+28 = 168.",ex:"24 × 7 = 168"},
      {title:"Grande × grande: croce",body:"47×13 = (47×10)+(47×3) = 470+141 = 611.",ex:"47 × 13 = 611"},
      {title:"Trucco × 9",body:"N×9 = N×10 − N.",ex:"8 × 9 = 72"},
    ]},
    div:{title:"Divisione mentale",icon:"÷",intro:"La divisione è la moltiplicazione al contrario.",steps:[
      {title:"Pensa alla moltiplicazione inversa",body:"56÷7: '7×? = 56'. Risposta: 8.",ex:"56 ÷ 7 = 8"},
      {title:"Divisore a due cifre",body:"168÷12: 12×10=120, resto 48. 12×4=48. Totale 14.",ex:"168 ÷ 12 = 14"},
      {title:"Grande divisione: blocchi",body:"840÷24: 24×30=720, resto 120. 24×5=120. Totale 35.",ex:"840 ÷ 24 = 35"},
      {title:"Semplificare prima",body:"120÷15 → dividi entrambi per 5 → 24÷3 = 8.",ex:"120 ÷ 15 = 8"},
    ]},
    pct:{title:"Percentuali",icon:"%",intro:"Le percentuali sono frazioni in disguisa.",steps:[
      {title:"10% e 1% come base",body:"10%=÷10, 1%=÷100. Tutte le altre si costruiscono da qui.",ex:"10% di 80 = 8"},
      {title:"Frazioni chiave",body:"25%=¼, 50%=½, 75%=¾, 20%=⅕.",ex:"25% di 80 = 20"},
      {title:"Comporre: 35%",body:"35% = 30%+5% = 3×10%+10%÷2.",ex:"35% di 60 = 21"},
      {title:"Simmetria utile",body:"12% di 350 = 350% di 12 = 42.",ex:"12% di 350 = 42"},
    ]},
    sq:{title:"Quadrati",icon:"²",intro:"(a+b)² = a²+2ab+b² — il tuo strumento migliore.",steps:[
      {title:"Memorizza quadrati (1–15)",body:"1,4,9,16,25,36,49,64,81,100,121,144,169,196,225.",ex:"13² = 169"},
      {title:"Identità (a+b)²",body:"27² = (25+2)² = 625+100+4 = 729.",ex:"27² = 729"},
      {title:"Identità (a−b)²",body:"49² = (50−1)² = 2500−100+1 = 2401.",ex:"49² = 2401"},
      {title:"Differenza di quadrati",body:"51×49 = (50+1)(50−1) = 2500−1 = 2499.",ex:"51 × 49 = 2499"},
    ]},
    cb:{title:"Cubi",icon:"³",intro:"N³ = N × N². Calcola prima il quadrato.",steps:[
      {title:"Memorizza cubi (1–10)",body:"1,8,27,64,125,216,343,512,729,1000.",ex:"7³ = 343"},
      {title:"Metodo in due fasi",body:"12³: 12²=144, poi 144×12=1728.",ex:"12³ = 1728"},
      {title:"Cubo grande",body:"18³: 18²=324, poi 324×18=5832.",ex:"18³ = 5832"},
      {title:"Trucco della parità",body:"N dispari → N³ dispari. N pari → N³ pari.",ex:"5³ = 125"},
    ]},
    expr:{title:"Espressioni e priorità",icon:"∑",intro:"× e ÷ PRIMA di + e −. Sempre.",steps:[
      {title:"Regola fondamentale",body:"In a×b+c, calcola a×b PER PRIMO.",ex:"4×7+12 = 40"},
      {title:"Doppio prodotto",body:"4×5+3×6: calcola i due prodotti, poi addiziona.",ex:"4×5+3×6 = 38"},
      {title:"Catena con sottrazione",body:"20+4×7−3: prima 4×7=28, poi 20+28=48, infine 48−3=45.",ex:"20+4×7−3 = 45"},
      {title:"Due prodotti − un termine",body:"7×8+5×6−4: 56+30=86, poi 86−4=82.",ex:"7×8+5×6−4 = 82"},
    ]},
  },
  typeHints:{
    mul:{hint:"Scomponi: 24×7 = (20×7)+(4×7)",ex:"24 × 7 = 168"},
    div:{hint:"Pensa moltiplica inversa: ?×b = a",ex:"168 ÷ 12 = 14"},
    pct:{hint:"10%=÷10, poi componi: 35%=3×10%+5%",ex:"35% di 60 = 21"},
    expr:{hint:"× e ÷ PRIMA di + e −.",ex:"4×7+12 = 40"},
    sq:{hint:"Usa (a+b)² = a²+2ab+b²",ex:"27² = 729"},
    cb:{hint:"N³ = N × N². Calcola N² prima.",ex:"12³ = 1728"},
  },
},
// ─── PORTUGUÊS (BR) ──────────────────────────────────────────────────────────
pt:{
  play:"⚔ Jogar — Ranqueado", train:"✦ Treinar — Casual",
  statsNav:"📊 Stats & Ranks", historyNav:"🕓 Histórico",
  next:"Próximo →", skip:"Pular", letsgo:"Vamos lá!",
  close:"Fechar", back:"Voltar ao início",
  endSession:"Encerrar sessão", newSession:"Nova sessão",
  reviewErrors:"Revisar erros",
  precision:"Precisão", bestStreak:"Melhor sequência", currentStreak:"Sequência atual",
  dailyGoalLabel:"Meta do dia", streak:"Dias consecutivos",
  totalQuestions:"Total de questões", gems:"Gemas",
  dailyChallenges:"Desafios do dia", allDone:"✦ Tudo concluído!",
  timeout:"Tempo esgotado", correct:"Correto", yourAnswer:"Sua resposta:",
  ranked:"ranqueado", casual:"casual",
  fatigue25:"⚠ Fadiga −25% ganhos de Elo", fatigue50:"⚠ Fadiga −50% ganhos de Elo",
  privacyPolicy:"Política de privacidade",
  shop:"Loja", notEnoughGems:"Gemas insuficientes",
  dailyGoalShop:"Meta do dia",
  drillTitle:"🎯 Treino focado", drillSub:"Casual · sem risco de Elo",
  drillDesc:"Treine em um único tipo de cálculo.",
  drillRed:"Vermelho", drillOrange:"laranja", drillGreen:"verde",
  drillWeakLegend:"= ponto fraco", drillMidLegend:"= médio", drillGoodLegend:"= dominado",
  revisionDone:"Revisão concluída!", revision:"Revisão",
  recapPrecision:"Precisão", recapBestStreak:"Melhor sequência",
  recapFastest:"Mais rápida", recapEloGain:"Ganho de Elo",
  recapEloLoss:"Perda de Elo", recapDuration:"Duração",
  weakYouFail:"Você erra", weakOfType:"de", weakPractice:"— treine no Casual neste tipo.",
  weakPoint:"é seu ponto fraco nesta sessão", weakRate:"de acerto",
  weakBest:"Sessão bem equilibrada — continue assim!",
  weakTitle:"Análise · Pontos-chave",
  adviceDifficult:"Sessão difícil — mude para Casual para treinar sem risco.",
  portrait:"O app funciona em modo retrato",
  types:{add:"Adição",sub:"Subtração",mul:"Multiplicação",div:"Divisão",pct:"Porcentagem",sq:"Quadrado",cb:"Cubo",expr:"Expressão"},
  tiers:{1:"🥉 Bronze",2:"🥈 Prata",3:"🥇 Ouro"},
  challenges:{
    vol10:{label:"Volume",desc:"Responda 10 questões ranqueadas"},
    prec8:{label:"Precisão",desc:"8 respostas corretas ranqueadas"},
    streak4:{label:"Sequência",desc:"Alcance uma sequência de 4"},
    mul6:{label:"Multiplicar",desc:"6 multiplicações corretas"},
    div5:{label:"Dividir",desc:"5 divisões corretas"},
    fast5:{label:"Reflexos",desc:"5 respostas em menos de 5s"},
    vol20:{label:"Resistência",desc:"Responda 20 questões ranqueadas"},
    prec15:{label:"Atirador",desc:"15 respostas corretas ranqueadas"},
    streak7:{label:"Em chamas",desc:"Alcance uma sequência de 7"},
    elo40:{label:"Progresso",desc:"Ganhe 40 pontos de Elo"},
    mul10:{label:"×10",desc:"10 multiplicações corretas"},
    pct6:{label:"Porcentagens",desc:"6 porcentagens corretas"},
    vol35:{label:"Maratona",desc:"Responda 35 questões ranqueadas"},
    prec25:{label:"Mestre",desc:"25 respostas corretas ranqueadas"},
    streak12:{label:"Lenda",desc:"Alcance uma sequência de 12"},
    elo80:{label:"Ascensão",desc:"Ganhe 80 pontos de Elo"},
    expr8:{label:"Expressões",desc:"8 expressões corretas"},
    sq6:{label:"Quadrados",desc:"6 quadrados corretos"},
  },
  onboarding:[
    {icon:"∑",title:"Bem-vindo ao EloMath",body:"Treine seu cérebro com cálculos adaptados ao seu nível. Quanto melhor você fica, mais difíceis ficam as questões.",cta:"Próximo →"},
    {icon:"⚡",title:"O sistema Elo",body:"Seu Elo começa em 1.200. Responda rápido e corretamente para subir. Cada rank desbloqueia um matemático histórico lendário.",sub:"1.000 → 10.000",subColor:"#f5c842",cta:"Próximo →"},
    {icon:"⏱",title:"O cronômetro",body:"Você tem entre 10 e 30 segundos conforme seu Elo. Responder na primeira metade do tempo rende muito mais pontos.",sub:"Rápido = mais Elo",subColor:"#3ecf8e",cta:"Próximo →"},
    {icon:"⚔",title:"Ranqueado vs Casual",body:"Ranqueado: seu Elo sobe ou desce — o modo principal. Casual: sem consequências, ideal para explorar sem risco.",sub:"Elo em jogo · Ou não",subColor:"#9b8afb",cta:"Próximo →"},
    {icon:"🎯",title:"Treino focado",body:"Após algumas partidas, um bloco de Treino aparece na tela inicial. Ele mostra seus pontos fracos e permite treinar apenas naquele tipo de cálculo — no Casual, sem risco de Elo.",sub:"Vermelho = ponto fraco · Verde = dominado",subColor:"#f25f5c",cta:"Vamos lá!"},
  ],
  personalities:[
    {name:"Tales",era:"~600 a.C.",quote:"O primeiro a provar um teorema. Mediu pirâmides e estrelas com suas sombras."},
    {name:"Fibonacci",era:"1170–1250",quote:"Trouxe os algarismos arábicos à Europa. Contou coelhos e mudou a matemática para sempre."},
    {name:"Descartes",era:"1596–1650",quote:"Colocou a matemática num plano. Metódico, preciso. 'Penso, logo calculo.'"},
    {name:"Newton",era:"1643–1727",quote:"Inventou o cálculo para usá-lo. Velocidade e precisão a serviço de um objetivo."},
    {name:"Euler",era:"1707–1783",quote:"O matemático mais prolífico da história. Continuou produzindo teoremas mesmo após ficar cego."},
    {name:"Gauss",era:"1777–1855",quote:"Em criança, somou de 1 a 100 em segundos. Não contando — enxergando a estrutura."},
    {name:"Galois",era:"1811–1832",quote:"Morreu aos 20 anos. Fundou a teoria dos grupos na noite antes de seu duelo."},
    {name:"Ramanujan",era:"1887–1920",quote:"Autodidata que enviava fórmulas sem biblioteca. Os números lhe falavam."},
    {name:"Einstein",era:"1879–1955",quote:"Não o melhor calculista — o melhor pensador. Neste nível você não calcula, você vê as respostas."},
  ],
  methods:{
    mul:{title:"Multiplicação mental",icon:"×",intro:"Decomponha para multiplicar rápido.",steps:[
      {title:"Pequeno × pequeno (< 10)",body:"Memorize as tabuadas até 10×10.",ex:"7 × 8 = 56"},
      {title:"Grande × pequeno: decomponha",body:"24×7 = (20×7)+(4×7) = 140+28 = 168.",ex:"24 × 7 = 168"},
      {title:"Grande × grande: cruzado",body:"47×13 = (47×10)+(47×3) = 470+141 = 611.",ex:"47 × 13 = 611"},
      {title:"Truque × 9",body:"N×9 = N×10 − N.",ex:"8 × 9 = 72"},
    ]},
    div:{title:"Divisão mental",icon:"÷",intro:"Divisão é multiplicação ao contrário.",steps:[
      {title:"Pense na multiplicação inversa",body:"56÷7: '7×? = 56'. Resposta: 8.",ex:"56 ÷ 7 = 8"},
      {title:"Divisor de dois dígitos",body:"168÷12: 12×10=120, resto 48. 12×4=48. Total 14.",ex:"168 ÷ 12 = 14"},
      {title:"Divisão grande: blocos",body:"840÷24: 24×30=720, resto 120. 24×5=120. Total 35.",ex:"840 ÷ 24 = 35"},
      {title:"Simplificar primeiro",body:"120÷15 → divida os dois por 5 → 24÷3 = 8.",ex:"120 ÷ 15 = 8"},
    ]},
    pct:{title:"Porcentagens",icon:"%",intro:"Porcentagens são frações disfarçadas.",steps:[
      {title:"10% e 1% como base",body:"10%=÷10, 1%=÷100. Todas as outras se constroem a partir daí.",ex:"10% de 80 = 8"},
      {title:"Frações-chave",body:"25%=¼, 50%=½, 75%=¾, 20%=⅕.",ex:"25% de 80 = 20"},
      {title:"Compor: 35%",body:"35% = 30%+5% = 3×10% + 10%÷2.",ex:"35% de 60 = 21"},
      {title:"Simetria útil",body:"12% de 350 = 350% de 12 = 42.",ex:"12% de 350 = 42"},
    ]},
    sq:{title:"Quadrados",icon:"²",intro:"(a+b)² = a²+2ab+b² — sua melhor ferramenta.",steps:[
      {title:"Memorize quadrados (1–15)",body:"1,4,9,16,25,36,49,64,81,100,121,144,169,196,225.",ex:"13² = 169"},
      {title:"Identidade (a+b)²",body:"27² = (25+2)² = 625+100+4 = 729.",ex:"27² = 729"},
      {title:"Identidade (a−b)²",body:"49² = (50−1)² = 2500−100+1 = 2401.",ex:"49² = 2401"},
      {title:"Diferença de quadrados",body:"51×49 = (50+1)(50−1) = 2500−1 = 2499.",ex:"51 × 49 = 2499"},
    ]},
    cb:{title:"Cubos",icon:"³",intro:"N³ = N × N². Calcule o quadrado primeiro.",steps:[
      {title:"Memorize cubos (1–10)",body:"1,8,27,64,125,216,343,512,729,1000.",ex:"7³ = 343"},
      {title:"Método em duas etapas",body:"12³: 12²=144, depois 144×12=1728.",ex:"12³ = 1728"},
      {title:"Cubo grande",body:"18³: 18²=324, depois 324×18=5832.",ex:"18³ = 5832"},
      {title:"Truque da paridade",body:"N ímpar → N³ ímpar. N par → N³ par.",ex:"5³ = 125"},
    ]},
    expr:{title:"Expressões e prioridades",icon:"∑",intro:"× e ÷ ANTES de + e −. Sempre.",steps:[
      {title:"Regra fundamental",body:"Em a×b+c, calcule a×b PRIMEIRO.",ex:"4×7+12 = 40"},
      {title:"Duplo produto",body:"4×5+3×6: calcule os dois produtos, depois some.",ex:"4×5+3×6 = 38"},
      {title:"Cadeia com subtração",body:"20+4×7−3: primeiro 4×7=28, depois 20+28=48, por fim 48−3=45.",ex:"20+4×7−3 = 45"},
      {title:"Dois produtos − um termo",body:"7×8+5×6−4: 56+30=86, depois 86−4=82.",ex:"7×8+5×6−4 = 82"},
    ]},
  },
  typeHints:{
    mul:{hint:"Decomponha: 24×7 = (20×7)+(4×7)",ex:"24 × 7 = 168"},
    div:{hint:"Pense multiplicação inversa: ?×b = a",ex:"168 ÷ 12 = 14"},
    pct:{hint:"10%=÷10, depois componha: 35%=3×10%+5%",ex:"35% de 60 = 21"},
    expr:{hint:"× e ÷ ANTES de + e −.",ex:"4×7+12 = 40"},
    sq:{hint:"Use (a+b)² = a²+2ab+b²",ex:"27² = 729"},
    cb:{hint:"N³ = N × N². Calcule N² primeiro.",ex:"12³ = 1728"},
  },
},
};
// Static defaults (used outside React for PERSONALITIES, METHOD_SHEETS etc.)
const LANG_DEFAULT = detectLang();
let LANG = LANG_DEFAULT;
let T18 = I18N[LANG] || I18N.en;
let t = (key) => T18[key] ?? key;
// Called by App when user changes language — updates module-level vars
function setAppLang(l){
  LANG = l;
  T18 = I18N[l] || I18N.en;
  t = (key) => T18[key] ?? key;
}
const LANG_OPTIONS = [{code:"fr",flag:"🇫🇷"},{code:"en",flag:"🇬🇧"},{code:"es",flag:"🇪🇸"},{code:"it",flag:"🇮🇹"},{code:"pt",flag:"🇧🇷",customFlag:"flag-pt-br.png"}];

// ─── PERSONALITIES ────────────────────────────────────────────────────────────
const PERSONALITY_ICONS=["⊙","🐚","✦","◎","∞","Σ","⚡","∾","≈"];
const PERSONALITY_ELOS=[1000,1400,1800,2400,3200,4200,5500,7000,8500];
const PERSONALITIES=PERSONALITY_ELOS.map((elo,i)=>({
  elo, icon:PERSONALITY_ICONS[i],
  ...(T18.personalities[i]||I18N.fr.personalities[i]),
}));
const getPersonality = elo => { let p=PERSONALITIES[0]; for(const x of PERSONALITIES) if(elo>=x.elo) p=x; return p; };

// ─── ELO SYSTEM ───────────────────────────────────────────────────────────────
const ELO_MIN=1000, ELO_MAX=10000, ELO_START=1200;
const getTimeLimit = elo => { const t=(elo-ELO_MIN)/(ELO_MAX-ELO_MIN); return Math.max(10,Math.round(30-Math.pow(t,0.55)*20)); };
const calcEloGain  = (elo,timeLeft,timeLimit,streak,sessMin=0) => { const r=timeLeft/timeLimit; const speed=r>=0.5?1.0:0.1+(r/0.5)*0.9; const base=14+Math.floor((elo-ELO_MIN)/300); const fatigue=sessMin>=45?0.5:sessMin>=30?0.75:1.0; return Math.max(1,Math.round(base*speed*getStreakMult(streak)*fatigue)); };
const calcEloLoss  = (elo,isTimeout) => Math.round((isTimeout?24:16)*(1+(elo-ELO_MIN)/3500));

// ─── STREAK ───────────────────────────────────────────────────────────────────
const STREAK_TIERS=[{min:0,mult:1.0,label:null,color:null},{min:3,mult:1.5,label:"×1.5",color:GOLD},{min:6,mult:2.0,label:"×2",color:BLUE},{min:10,mult:3.0,label:"×3",color:PURPLE}];
const getStreakTier = s => { let t=STREAK_TIERS[0]; for(const x of STREAK_TIERS) if(s>=x.min) t=x; return t; };
const getStreakMult = s => getStreakTier(s).mult;

// ─── RANKS ────────────────────────────────────────────────────────────────────
const RANKS=[
  {from:1000,label:"Novice",       color:"#78909c",glow:"rgba(120,144,156,0.3)"},
  {from:1400,label:"Apprenti",     color:"#66bb6a",glow:"rgba(102,187,106,0.3)"},
  {from:1800,label:"Confirmé",     color:"#42a5f5",glow:"rgba(66,165,245,0.3)"},
  {from:2400,label:"Expert",       color:"#ab47bc",glow:"rgba(171,71,188,0.3)"},
  {from:3200,label:"Maître",       color:GOLD,     glow:"rgba(245,200,66,0.3)"},
  {from:4200,label:"Grand Maître", color:GOLD,     glow:"rgba(245,200,66,0.4)"},
  {from:5500,label:"Légendaire",   color:RED,      glow:"rgba(242,95,92,0.4)"},
  {from:7000,label:"Transcendant", color:PURPLE,   glow:"rgba(155,138,251,0.4)"},
  {from:8500,label:"Absolu",       color:"#fff",   glow:"rgba(255,255,255,0.5)"},
];
const getRank      = elo => { let r=RANKS[0]; for(const x of RANKS) if(elo>=x.from) r=x; return r; };
const getNextRank  = elo => RANKS.find(r=>r.from>elo)||null;
const rankProgress = elo => { const c=getRank(elo),n=getNextRank(elo); if(!n)return 1; return(elo-c.from)/(n.from-c.from); };
const fmtElo       = n => n.toLocaleString("fr-FR");
const clamp        = (v,lo,hi) => Math.max(lo,Math.min(hi,v));

// ─── DAILY GOAL ───────────────────────────────────────────────────────────────
const DAILY_GOAL = 20;
const todayKey   = () => new Date().toISOString().slice(0,10);

// ─── BOUTIQUE ─────────────────────────────────────────────────────────────────
const GEMS_DAILY    = 5;   // objectif quotidien complété
const GEMS_DAILY_CHALLENGE   = 10;  // par défi hebdo complété
const GEMS_LOGIN  = 3;   // bonus connexion quotidien
const GEMS_AD     = 10;  // pub rewarded
const ADS_PER_DAY = 3;   // max pubs rewarded par jour

const SHOP_ITEMS = [
  { id:"time_plus", icon:"\u23f3", label:"Temps +10s",    desc:"+10s par question pendant 5 minutes de jeu",  cost:8,  color:"#42a5f5" },
  { id:"time_inf",  icon:"\u221e", label:"Temps infini",  desc:"Aucun timer pendant 5 minutes de jeu",         cost:20, color:"#9b8afb" },
  { id:"shield",    icon:"\ud83d\udee1\ufe0f", label:"Bouclier 5 min", desc:"Aucune perte d'Elo pendant 5 minutes",         cost:15, color:"#3ecf8e" },
  { id:"elo_boost", icon:"\u26a1", label:"Boost Elo ×2", desc:"Gains d'Elo doublés pendant 5 minutes",        cost:25, color:"#f25f5c" },
];


// ─── LESSON SYSTEM (Duolingo-style micro-courses) ─────────────────────────────
// Each lesson: 3 slides (theory → example → guided exercise) + 3 practice Qs
const LESSON_CATALOG = [
  {
    id:"add_basics", type:"add", minElo:1000, icon:"➕",
    color:"#4f7ef8",
    title:{fr:"Additions rapides",en:"Fast additions",es:"Sumas rápidas",it:"Addizioni veloci",pt:"Adições rápidas"},
    slides:[
      {fr:{title:"Regrouper les dizaines",body:"Pour 47+38, décompose : 47+30=77, puis 77+8=85. Plus simple !",tip:"Ajoute d'abord les dizaines"},
       en:{title:"Group the tens",body:"For 47+38, decompose: 47+30=77, then 77+8=85. Much easier!",tip:"Add tens first"},
       es:{title:"Agrupar decenas",body:"Para 47+38: 47+30=77, luego 77+8=85. ¡Más fácil!",tip:"Suma primero las decenas"},
       it:{title:"Raggruppare le decine",body:"Per 47+38: 47+30=77, poi 77+8=85. Più semplice!",tip:"Prima aggiungi le decine"},
       pt:{title:"Agrupar dezenas",body:"Para 47+38: 47+30=77, depois 77+8=85. Muito mais fácil!",tip:"Some as dezenas primeiro"}},
      {fr:{title:"Complément à 10",body:"63+27 : 3+7=10, donc 60+20+10=90. Le complément accélère tout.",tip:"Cherche le complément à 10"},
       en:{title:"Complement to 10",body:"63+27: 3+7=10, so 60+20+10=90. Complements speed things up.",tip:"Find the complement to 10"},
       es:{title:"Complemento a 10",body:"63+27: 3+7=10, por tanto 60+20+10=90.",tip:"Busca el complemento a 10"},
       it:{title:"Complemento a 10",body:"63+27: 3+7=10, quindi 60+20+10=90.",tip:"Cerca il complemento a 10"},
       pt:{title:"Complemento a 10",body:"63+27: 3+7=10, logo 60+20+10=90.",tip:"Procure o complemento a 10"}},
      {fr:{title:"À toi !",body:"Essaie : 56 + 37 = ?",tip:"Décompose en dizaines + unités"},
       en:{title:"Your turn!",body:"Try: 56 + 37 = ?",tip:"Break into tens + units"},
       es:{title:"¡Tu turno!",body:"Intenta: 56 + 37 = ?",tip:"Descompón en decenas + unidades"},
       it:{title:"Tocca a te!",body:"Prova: 56 + 37 = ?",tip:"Scomponi in decine + unità"},
       pt:{title:"Sua vez!",body:"Tente: 56 + 37 = ?",tip:"Decomponha em dezenas + unidades"}},
    ],
    practiceElo:1050,
  },
  {
    id:"mul_basics", type:"mul", minElo:1100, icon:"✖",
    color:"#9b8afb",
    title:{fr:"Tables de multiplication",en:"Times tables",es:"Tablas de multiplicar",it:"Tabelline",pt:"Tabuada"},
    slides:[
      {fr:{title:"La astuce du ×9",body:"N×9 = N×10 − N. Exemple : 7×9 = 70−7 = 63. Rapide et fiable !",tip:"Multiplier par 10 puis soustraire"},
       en:{title:"The ×9 trick",body:"N×9 = N×10 − N. Example: 7×9 = 70−7 = 63. Fast and reliable!",tip:"Multiply by 10 then subtract"},
       es:{title:"El truco del ×9",body:"N×9 = N×10 − N. Ejemplo: 7×9 = 70−7 = 63.",tip:"Multiplica por 10 y resta"},
       it:{title:"Il trucco del ×9",body:"N×9 = N×10 − N. Esempio: 7×9 = 70−7 = 63.",tip:"Moltiplica per 10 e sottrai"},
       pt:{title:"O truque do ×9",body:"N×9 = N×10 − N. Exemplo: 7×9 = 70−7 = 63.",tip:"Multiplique por 10 e subtraia"}},
      {fr:{title:"Décomposer les grands",body:"24×7 = (20×7)+(4×7) = 140+28 = 168. Divise pour régner !",tip:"Sépare dizaines et unités"},
       en:{title:"Break down large numbers",body:"24×7 = (20×7)+(4×7) = 140+28 = 168. Divide and conquer!",tip:"Separate tens and units"},
       es:{title:"Descomponer los grandes",body:"24×7 = (20×7)+(4×7) = 140+28 = 168.",tip:"Separa decenas y unidades"},
       it:{title:"Scomporre i grandi",body:"24×7 = (20×7)+(4×7) = 140+28 = 168.",tip:"Separa decine e unità"},
       pt:{title:"Decompor os grandes",body:"24×7 = (20×7)+(4×7) = 140+28 = 168.",tip:"Separe dezenas e unidades"}},
      {fr:{title:"À toi !",body:"Essaie : 16 × 8 = ?",tip:"16×8 = (10×8)+(6×8)"},
       en:{title:"Your turn!",body:"Try: 16 × 8 = ?",tip:"16×8 = (10×8)+(6×8)"},
       es:{title:"¡Tu turno!",body:"Intenta: 16 × 8 = ?",tip:"16×8 = (10×8)+(6×8)"},
       it:{title:"Tocca a te!",body:"Prova: 16 × 8 = ?",tip:"16×8 = (10×8)+(6×8)"},
       pt:{title:"Sua vez!",body:"Tente: 16 × 8 = ?",tip:"16×8 = (10×8)+(6×8)"}},
    ],
    practiceElo:1200,
  },
  {
    id:"div_basics", type:"div", minElo:1400, icon:"➗",
    color:"#3ecf8e",
    title:{fr:"Division mentale",en:"Mental division",es:"División mental",it:"Divisione mentale",pt:"Divisão mental"},
    slides:[
      {fr:{title:"Pense à l'inverse",body:"56÷7 : demande-toi '7×?=56'. La division c'est la multiplication à l'envers !",tip:"Cherche le facteur manquant"},
       en:{title:"Think in reverse",body:"56÷7: ask yourself '7×?=56'. Division is just reverse multiplication!",tip:"Find the missing factor"},
       es:{title:"Piensa al revés",body:"56÷7: pregúntate '7×?=56'. ¡La división es multiplicación al revés!",tip:"Encuentra el factor faltante"},
       it:{title:"Pensa al contrario",body:"56÷7: chiediti '7×?=56'. La divisione è moltiplicazione al contrario!",tip:"Trova il fattore mancante"},
       pt:{title:"Pense ao contrário",body:"56÷7: pergunte-se '7×?=56'. A divisão é multiplicação ao contrário!",tip:"Encontre o fator ausente"}},
      {fr:{title:"Simplifier d'abord",body:"120÷15 : divise les deux par 5 → 24÷3=8. Simplifier avant de calculer !",tip:"Cherche un diviseur commun"},
       en:{title:"Simplify first",body:"120÷15: divide both by 5 → 24÷3=8. Simplify before computing!",tip:"Find a common divisor"},
       es:{title:"Simplificar primero",body:"120÷15: divide ambos por 5 → 24÷3=8.",tip:"Busca un divisor común"},
       it:{title:"Semplificare prima",body:"120÷15: dividi entrambi per 5 → 24÷3=8.",tip:"Trova un divisore comune"},
       pt:{title:"Simplificar primeiro",body:"120÷15: divida os dois por 5 → 24÷3=8.",tip:"Encontre um divisor comum"}},
      {fr:{title:"À toi !",body:"Essaie : 72 ÷ 9 = ?",tip:"Pense : 9×?=72"},
       en:{title:"Your turn!",body:"Try: 72 ÷ 9 = ?",tip:"Think: 9×?=72"},
       es:{title:"¡Tu turno!",body:"Intenta: 72 ÷ 9 = ?",tip:"Piensa: 9×?=72"},
       it:{title:"Tocca a te!",body:"Prova: 72 ÷ 9 = ?",tip:"Pensa: 9×?=72"},
       pt:{title:"Sua vez!",body:"Tente: 72 ÷ 9 = ?",tip:"Pense: 9×?=72"}},
    ],
    practiceElo:1500,
  },
  {
    id:"pct_basics", type:"pct", minElo:1800, icon:"%",
    color:"#f5c842",
    title:{fr:"Pourcentages",en:"Percentages",es:"Porcentajes",it:"Percentuali",pt:"Porcentagens"},
    slides:[
      {fr:{title:"10% = ÷10",body:"10% de 80 = 8. Facile ! 1%=÷100. Tous les % se construisent à partir de là.",tip:"10% est la clé de tout"},
       en:{title:"10% = ÷10",body:"10% of 80 = 8. Easy! 1%=÷100. All percentages build from these.",tip:"10% is the key to everything"},
       es:{title:"10% = ÷10",body:"10% de 80 = 8. ¡Fácil! 1%=÷100. Todo parte de ahí.",tip:"10% es la clave de todo"},
       it:{title:"10% = ÷10",body:"10% di 80 = 8. Facile! 1%=÷100. Tutto si costruisce da qui.",tip:"10% è la chiave di tutto"},
       pt:{title:"10% = ÷10",body:"10% de 80 = 8. Fácil! 1%=÷100. Tudo se constrói a partir daí.",tip:"10% é a chave de tudo"}},
      {fr:{title:"Composer les %",body:"35% de 60 : 30%=18, 5%=3, total=21. Décompose en multiples de 10%.",tip:"30%+5% = 3×10% + 10%÷2"},
       en:{title:"Compose percentages",body:"35% of 60: 30%=18, 5%=3, total=21. Break into multiples of 10%.",tip:"30%+5% = 3×10% + 10%÷2"},
       es:{title:"Componer porcentajes",body:"35% de 60: 30%=18, 5%=3, total=21.",tip:"30%+5% = 3×10% + 10%÷2"},
       it:{title:"Comporre le percentuali",body:"35% di 60: 30%=18, 5%=3, totale=21.",tip:"30%+5% = 3×10% + 10%÷2"},
       pt:{title:"Compor porcentagens",body:"35% de 60: 30%=18, 5%=3, total=21.",tip:"30%+5% = 3×10% + 10%÷2"}},
      {fr:{title:"À toi !",body:"Essaie : 20% de 45 = ?",tip:"20% = 2×10% = 2×4.5"},
       en:{title:"Your turn!",body:"Try: 20% of 45 = ?",tip:"20% = 2×10% = 2×4.5"},
       es:{title:"¡Tu turno!",body:"Intenta: 20% de 45 = ?",tip:"20% = 2×10% = 2×4.5"},
       it:{title:"Tocca a te!",body:"Prova: 20% di 45 = ?",tip:"20% = 2×10% = 2×4.5"},
       pt:{title:"Sua vez!",body:"Tente: 20% de 45 = ?",tip:"20% = 2×10% = 2×4.5"}},
    ],
    practiceElo:1900,
  },
  {
    id:"sq_basics", type:"sq", minElo:2800, icon:"²",
    color:"#f25f5c",
    title:{fr:"Carrés parfaits",en:"Perfect squares",es:"Cuadrados perfectos",it:"Quadrati perfetti",pt:"Quadrados perfeitos"},
    slides:[
      {fr:{title:"(a+b)² = a²+2ab+b²",body:"27² = (25+2)² = 625+100+4 = 729. L'identité remarquable !",tip:"Choisis a proche de 27"},
       en:{title:"(a+b)² = a²+2ab+b²",body:"27² = (25+2)² = 625+100+4 = 729. The remarkable identity!",tip:"Pick a close to 27"},
       es:{title:"(a+b)² = a²+2ab+b²",body:"27² = (25+2)² = 625+100+4 = 729.",tip:"Elige a cercano a 27"},
       it:{title:"(a+b)² = a²+2ab+b²",body:"27² = (25+2)² = 625+100+4 = 729.",tip:"Scegli a vicino a 27"},
       pt:{title:"(a+b)² = a²+2ab+b²",body:"27² = (25+2)² = 625+100+4 = 729.",tip:"Escolha a próximo de 27"}},
      {fr:{title:"Différence de carrés",body:"51×49 = (50+1)(50−1) = 2500−1 = 2499. Deux carrés qui s'annulent !",tip:"(a+b)(a−b) = a²−b²"},
       en:{title:"Difference of squares",body:"51×49 = (50+1)(50−1) = 2500−1 = 2499. Two squares that cancel!",tip:"(a+b)(a−b) = a²−b²"},
       es:{title:"Diferencia de cuadrados",body:"51×49 = (50+1)(50−1) = 2500−1 = 2499.",tip:"(a+b)(a−b) = a²−b²"},
       it:{title:"Differenza di quadrati",body:"51×49 = (50+1)(50−1) = 2500−1 = 2499.",tip:"(a+b)(a−b) = a²−b²"},
       pt:{title:"Diferença de quadrados",body:"51×49 = (50+1)(50−1) = 2500−1 = 2499.",tip:"(a+b)(a−b) = a²−b²"}},
      {fr:{title:"À toi !",body:"Essaie : 23² = ?",tip:"23 = (20+3), donc 400+120+9"},
       en:{title:"Your turn!",body:"Try: 23² = ?",tip:"23 = (20+3), so 400+120+9"},
       es:{title:"¡Tu turno!",body:"Intenta: 23² = ?",tip:"23 = (20+3), así 400+120+9"},
       it:{title:"Tocca a te!",body:"Prova: 23² = ?",tip:"23 = (20+3), quindi 400+120+9"},
       pt:{title:"Sua vez!",body:"Tente: 23² = ?",tip:"23 = (20+3), logo 400+120+9"}},
    ],
    practiceElo:2900,
  },
];

function getLessonsForElo(elo) {
  return LESSON_CATALOG.filter(l => elo >= l.minElo - 100);
}

// ─── DAILY QUESTION (Wordle-mode) ─────────────────────────────────────────────
// Seed based on date — same question for everyone on same day
function getDailyQuestion(dateKey) {
  // Seeded PRNG — same result for everyone on the same day
  let seed = 0;
  for (let i = 0; i < dateKey.length; i++) seed = (seed * 31 + dateKey.charCodeAt(i)) >>> 0;
  const rng = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 0xFFFFFFFF; };
  const ri = (lo, hi) => Math.floor(rng() * (hi - lo + 1)) + lo;
  // Burn entropy based on day for better monthly distribution
  const dayNum = parseInt(dateKey.slice(8,10),10) + parseInt(dateKey.slice(5,7),10)*31;
  for (let k=0; k<dayNum%13; k++) rng();

  // 10 BRUTAL multi-operation types — requires sustained mental calculation
  const types = [
    "t1_triple_mul",    // a×b×c  e.g. 17×24×13
    "t2_sq_plus_mul",   // a²+b×c−d  e.g. 47²+38×29−156
    "t3_chain_div",     // (a×b+c)÷d  e.g. (648+216)÷24
    "t4_pct_of_expr",   // p% de (a×b)  e.g. 35% de 480 + 17×28
    "t5_sq_minus_sq",   // a²−b²  e.g. 73²−58²
    "t6_four_ops",      // a×b+c×d−e×f  e.g. 47×13+38×21−29×16
    "t7_cb_plus_sq",    // a³+b²  e.g. 17³+43²
    "t8_nested",        // (a+b)²−c×d  e.g. (34+19)²−47×38
    "t9_big_pct_chain", // p1% de N + p2% de M  e.g. 35% de 840+18% de 650
    "t10_monster",      // a²×b − c³  e.g. 23²×14−12³
  ];
  const type = types[Math.floor(rng() * types.length)];

  let display, answer, steps;

  if (type === "t1_triple_mul") {
    // a×b×c — all 2-digit, brutal
    const a=ri(13,29), b=ri(12,24), c=ri(11,19);
    const ab=a*b;
    display = `${a}\u00d7${b}\u00d7${c}`;
    answer = ab*c;
    steps = [
      `${a}\u00d7${b} = ${ab}`,
      `${ab}\u00d7${c} = ${answer}`
    ];

  } else if (type === "t2_sq_plus_mul") {
    // a²+b×c−d  (priority: sq and mul first)
    const a=ri(22,49), b=ri(14,38), c=ri(13,27);
    const d=ri(10,99);
    const sq=a*a, bc=b*c;
    answer = sq+bc-d;
    // ensure positive
    const dSafe = answer<=0 ? Math.max(1, sq+bc-1) : d;
    const ans2 = sq+bc-dSafe;
    display = `${a}\u00b2+${b}\u00d7${c}\u2212${dSafe}`;
    answer = ans2;
    steps = [
      `${a}\u00b2 = ${sq}`,
      `${b}\u00d7${c} = ${bc}`,
      `${sq}+${bc} = ${sq+bc}`,
      `${sq+bc}\u2212${dSafe} = ${answer}`
    ];

  } else if (type === "t3_chain_div") {
    // (a×b + c) ÷ d — result must be integer
    const divisors=[12,14,15,16,18,21,24,25,28,32,35,36,42,45,48];
    const d=divisors[ri(0,divisors.length-1)];
    const q=ri(15,55);
    const r=ri(1,d-1);
    // a×b = d×q - r → choose a and b such that a×b is close
    const target=d*q;
    const a=ri(12,32);
    const b=Math.round(target/a);
    const actual=a*b;
    const c=target-actual;
    if(Math.abs(c)>200||b<5){
      // fallback simple
      const a2=ri(8,18), b2=ri(8,18);
      const t2=a2*b2; const c2=d*Math.ceil(t2/d)-t2;
      display = `(${a2}\u00d7${b2}+${c2})\u00f7${d}`;
      answer = (t2+c2)/d;
      steps=[`${a2}\u00d7${b2}=${t2}`,`${t2}+${c2}=${t2+c2}`,`${t2+c2}\u00f7${d}=${answer}`];
    } else {
      display = `(${a}\u00d7${b}${c>=0?'+'+c:c})\u00f7${d}`;
      answer = target/d;
      steps=[`${a}\u00d7${b}=${actual}`,`${actual}${c>=0?'+':''}${c}=${target}`,`${target}\u00f7${d}=${answer}`];
    }

  } else if (type === "t4_pct_of_expr") {
    // p% de (a×b) — e.g. 35% de 840
    const pcts=[15,18,22,24,28,32,35,36,42,45,48];
    const p=pcts[ri(0,pcts.length-1)];
    const a=ri(4,12)*5; // multiple of 5 → nicer
    const b=ri(3,9)*4;  // multiple of 4 → nicer product
    const prod=a*b;
    answer=Math.round(p*prod/100);
    display = `${p}% de (${a}\u00d7${b})`;
    steps=[
      `${a}\u00d7${b}=${prod}`,
      `10% de ${prod}=${prod/10}`,
      `${p}% = ${p}\u00f710 \u00d7 ${prod/10}`,
      `= ${answer}`
    ];

  } else if (type === "t5_sq_minus_sq") {
    // a²−b² = (a+b)(a−b)
    const a=ri(35,79), b=ri(20,a-5);
    const apb=a+b, amb=a-b;
    display = `${a}\u00b2\u2212${b}\u00b2`;
    answer = a*a-b*b;
    steps=[
      `(${a}+${b})\u00d7(${a}\u2212${b})`,
      `${apb}\u00d7${amb}`,
      `= ${answer}`
    ];

  } else if (type === "t6_four_ops") {
    // a×b + c×d − e×f  (3 products)
    const a=ri(14,38), b=ri(12,27);
    const c=ri(13,29), d=ri(11,23);
    const e=ri(11,22), f=ri(11,18);
    const ab=a*b, cd=c*d, ef=e*f;
    const raw=ab+cd-ef;
    // ensure positive
    if(raw<=0){
      const e2=ri(6,12), f2=ri(6,10);
      const ef2=e2*f2;
      answer=ab+cd-ef2;
      display = `${a}\u00d7${b}+${c}\u00d7${d}\u2212${e2}\u00d7${f2}`;
      steps=[`${a}\u00d7${b}=${ab}`,`${c}\u00d7${d}=${cd}`,`${e2}\u00d7${f2}=${ef2}`,`${ab}+${cd}\u2212${ef2}=${answer}`];
    } else {
      display = `${a}\u00d7${b}+${c}\u00d7${d}\u2212${e}\u00d7${f}`;
      answer = raw;
      steps=[`${a}\u00d7${b}=${ab}`,`${c}\u00d7${d}=${cd}`,`${e}\u00d7${f}=${ef}`,`${ab}+${cd}=${ab+cd}`,`${ab+cd}\u2212${ef}=${answer}`];
    }

  } else if (type === "t7_cb_plus_sq") {
    // a³ + b²
    const a=ri(11,19), b=ri(22,49);
    const cb=a*a*a, sq=b*b;
    display = `${a}\u00b3+${b}\u00b2`;
    answer = cb+sq;
    steps=[
      `${a}\u00b2=${a*a}`,
      `${a}\u00b3=${a*a}\u00d7${a}=${cb}`,
      `${b}\u00b2=${sq}`,
      `${cb}+${sq}=${answer}`
    ];

  } else if (type === "t8_nested") {
    // (a+b)² − c×d
    const a=ri(22,45), b=ri(11,28);
    const sum=a+b;
    const sq=sum*sum;
    const c=ri(14,38), d=ri(12,26);
    const cd=c*d;
    answer = sq-cd;
    if(answer<=0){
      const d2=ri(5,12);
      answer=sq-c*d2;
      display = `(${a}+${b})\u00b2\u2212${c}\u00d7${d2}`;
      steps=[`${a}+${b}=${sum}`,`${sum}\u00b2=${sq}`,`${c}\u00d7${d2}=${c*d2}`,`${sq}\u2212${c*d2}=${answer}`];
    } else {
      display = `(${a}+${b})\u00b2\u2212${c}\u00d7${d}`;
      steps=[`${a}+${b}=${sum}`,`${sum}\u00b2=${sq}`,`${c}\u00d7${d}=${cd}`,`${sq}\u2212${cd}=${answer}`];
    }

  } else if (type === "t9_big_pct_chain") {
    // p1% de N + p2% de M
    const pList=[10,15,20,25,30,35,40,45,50];
    const p1=pList[ri(0,pList.length-1)];
    const p2=pList[ri(0,pList.length-1)];
    const N=ri(4,18)*50; // 200–900 multiples of 50
    const M=ri(3,14)*40; // 120–560 multiples of 40
    const v1=Math.round(p1*N/100), v2=Math.round(p2*M/100);
    display = `${p1}%\u00d7${N}+${p2}%\u00d7${M}`;
    answer = v1+v2;
    steps=[
      `${p1}% de ${N}=${v1}`,
      `${p2}% de ${M}=${v2}`,
      `${v1}+${v2}=${answer}`
    ];

  } else {
    // t10_monster: a²×b − c³
    const a=ri(13,25), b=ri(8,16), c=ri(8,14);
    const sq=a*a, cb=c*c*c;
    const sqb=sq*b;
    answer=sqb-cb;
    if(answer<=0){
      const c2=ri(4,7);
      const cb2=c2*c2*c2;
      answer=sqb-cb2;
      display = `${a}\u00b2\u00d7${b}\u2212${c2}\u00b3`;
      steps=[`${a}\u00b2=${sq}`,`${sq}\u00d7${b}=${sqb}`,`${c2}\u00b3=${cb2}`,`${sqb}\u2212${cb2}=${answer}`];
    } else {
      display = `${a}\u00b2\u00d7${b}\u2212${c}\u00b3`;
      steps=[`${a}\u00b2=${sq}`,`${sq}\u00d7${b}=${sqb}`,`${c}\u00b3=${cb}`,`${sqb}\u2212${cb}=${answer}`];
    }
  }

  return { display, answer: Math.round(answer), steps, type };
}

// ─── LOCALSTORAGE ─────────────────────────────────────────────────────────────
const LS_KEY = "calcul_mental_v3";
const saveLS = s => { try { localStorage.setItem(LS_KEY,JSON.stringify(s)); } catch(_){} };
const loadLS = () => { try { const r=localStorage.getItem(LS_KEY); return r?JSON.parse(r):null; } catch(_){ return null; } };

// ─── QUESTION GENERATOR ───────────────────────────────────────────────────────
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
function gcd(a,b){return b===0?a:gcd(b,a%b);}
const sc=(elo,lo,hi,eFrom,eTo)=>{const t=Math.min(1,Math.max(0,(elo-eFrom)/(eTo-eFrom)));return Math.round(lo+t*(hi-lo));};

// ─── QUESTION GENERATOR — DIFFICULTÉ LINÉAIRE 1000→8500 ─────────────────────
// t = 0 (Elo 1000) → t = 1 (Elo 8500+)
// Chaque type génère des nombres calibrés exactement selon t.
// Plus t est grand, plus les nombres sont grands ET les opérations complexes.

const eloT = elo => Math.max(0, Math.min(1, (elo - 1000) / 7500));
const iLerp = (lo, hi, x) => Math.max(lo, Math.round(lo + x * (hi - lo)));

// ── POOL CONTINU : poids de chaque famille selon t ──────────────────────────
// Retourne un tableau de types (avec répétitions = poids)
const TYPE_GROUP={
  add:"add", sub:"sub",
  mul:"mul", div:"div", pct:"pct", expr:"expr", sq:"sq", cb:"cb",
};

function getPool(elo) {
  const x = eloT(elo);
  const pool = [];
  // ADD : toujours présent, décroît légèrement avec le niveau
  const wAdd = Math.max(1, Math.round(4 - x * 2));
  for(let i=0;i<wAdd;i++) pool.push("add");
  // SUB : toujours présent
  const wSub = Math.max(1, Math.round(3 - x * 1.5));
  for(let i=0;i<wSub;i++) pool.push("sub");
  // MUL : débloqué dès t≥0.02 (Elo ~1150), monte en importance
  if(x >= 0.02){ const w=Math.max(1,Math.round(1+x*2.5)); for(let i=0;i<w;i++) pool.push("mul"); }
  // DIV : débloqué à t≥0.07 (Elo ~1525)
  if(x >= 0.07){ const w=Math.max(1,Math.round(0.5+x*2.5)); for(let i=0;i<w;i++) pool.push("div"); }
  // PCT : débloqué à t≥0.13 (Elo ~1975)
  if(x >= 0.13){ const w=Math.max(1,Math.round(x*2)); for(let i=0;i<w;i++) pool.push("pct"); }
  // EXPR : débloqué à t≥0.16 (Elo ~2200)
  if(x >= 0.16){ const w=Math.max(1,Math.round(x*2.5)); for(let i=0;i<w;i++) pool.push("expr"); }
  // SQ : débloqué à t≥0.27 (Elo ~3025)
  if(x >= 0.27){ const w=Math.max(1,Math.round((x-0.2)*2.5)); for(let i=0;i<w;i++) pool.push("sq"); }
  // CB : débloqué à t≥0.40 (Elo ~4000)
  if(x >= 0.40){ const w=Math.max(1,Math.round((x-0.3)*2)); for(let i=0;i<w;i++) pool.push("cb"); }
  return pool;
}

function genQuestion(elo, hist, drillType=null, sessStats=null){
  // hist = { displays:Set, answers:[], types:[] }
  let q, type, tries=0;
  do {
    let pool;
    if(drillType){
      pool=[drillType];
    } else {
      pool=getPool(elo);
      // boost les types faibles en session (taux<50%, min 3q)
      if(sessStats){
        const bonus=[];
        for(const [t,s] of Object.entries(sessStats)){
          if(s.total>=3 && s.ok/s.total<0.5 && pool.includes(t)) bonus.push(t,t);
        }
        pool=[...pool,...bonus];
      }
    }
    type = pool[rnd(0, pool.length-1)];
    q = makeQ(type, elo);
    tries++;
    const lastGroup  = hist.types.length>0 ? TYPE_GROUP[hist.types[hist.types.length-1]] || hist.types[hist.types.length-1] : null;
    const thisGroup  = TYPE_GROUP[type] || type;
    const dupDisplay = hist.displays.has(q.display);
    const dupAnswer  = hist.answers.slice(-5).includes(q.answer);
    const dupType    = lastGroup && thisGroup===lastGroup && tries<40;
    if(!dupDisplay && !dupAnswer && !dupType) break;
  } while(tries < 80);

  hist.displays.add(q.display);
  hist.answers = [...hist.answers.slice(-9), q.answer];
  hist.types   = [...hist.types.slice(-4),   type];
  return {...q, qtype:type};
}
function makeQ(type, elo){
  // ── INTERPOLATION PAR PALIERS ────────────────────────────────────────────
  // Chaque tableau d'ancres définit des valeurs cibles à des Elos précis.
  // pw() interpole linéairement entre deux ancres consécutives.
  // Avantage : on contrôle exactement la difficulté à chaque niveau clé.
  function pw(anchors){
    if(elo<=anchors[0][0]) return anchors[0].slice(1);
    if(elo>=anchors[anchors.length-1][0]) return anchors[anchors.length-1].slice(1);
    for(let i=0;i<anchors.length-1;i++){
      const [e0,...v0]=anchors[i], [e1,...v1]=anchors[i+1];
      if(elo>=e0&&elo<=e1){
        const p=(elo-e0)/(e1-e0);
        return v0.map((v,j)=>Math.round(v+p*(v1[j]-v)));
      }
    }
    return anchors[anchors.length-1].slice(1);
  }

  let a,b,c,d,e,ans,display,steps=null;

  switch(type){

    // ── ADD ──────────────────────────────────────────────────────────────────
    // 1000: 3+7   1200: 8+14   1500: 15+35   2000: 35+70   2500: 80+160
    // 3500: 150+350   5000: 280+700   7000: 550+1400   8500: 750+2000
    case"add":{
      const[lo,hi]=pw([
        [1000, 3, 10],[1200, 5, 18],[1500,10, 40],[2000,25, 80],[2500, 60,180],
        [3500,120,400],[5000,250,750],[7000,500,1500],[8500,700,2200]
      ]);
      a=rnd(lo,hi); b=rnd(lo,hi);
      ans=a+b; display=`${a} + ${b}`; break;
    }

    // ── SUB ──────────────────────────────────────────────────────────────────
    // b = 8–35% de a selon le niveau
    case"sub":{
      const[lo,hi]=pw([
        [1000, 5, 15],[1200, 8, 25],[1500,15, 50],[2000,30, 90],[2500, 70,200],
        [3500,130,420],[5000,260,800],[7000,520,1600],[8500,750,2300]
      ]);
      a=rnd(lo,hi);
      const bPctHi=Math.min(0.50,0.08+((elo-1000)/7500)*0.42);
      b=Math.max(1,rnd(Math.round(a*0.08),Math.max(2,Math.round(a*bPctHi))));
      ans=a-b; display=`${a} \u2212 ${b}`; break;
    }

    // ── MUL ──────────────────────────────────────────────────────────────────
    // (lo_a, hi_a, lo_b, hi_b) — colonnes des deux facteurs
    // 1200–1700 : tables  2×2 → 9×9
    // 2000–3500 : (2 chiffres)×(1 chiffre)
    // 4000–8500 : (2 chiffres)×(2 chiffres)
    case"mul":{
      const[lo_a,hi_a,lo_b,hi_b]=pw([
        [1200, 2, 6,  2,  6],[1400, 2, 8,  2,  8],[1700, 2, 9,  2,  9],
        [2000, 2, 9,  2,  9],[2200,10,20,  2,  7],[2500,12,30,  3,  9],
        [3000,15,45,  3,  9],[3500,18,60,  4, 12],[4000,15,40, 12, 25],
        [5000,20,55, 15, 35],[6000,30,70, 20, 50],[7000,40,85, 28, 65],[8500,50,99, 35, 99]
      ]);
      a=rnd(lo_a,hi_a); b=rnd(lo_b,hi_b);
      if(b>a){const tmp=a;a=b;b=tmp;}
      ans=a*b; display=`${a} \u00d7 ${b}`; break;
    }

    // ── DIV ──────────────────────────────────────────────────────────────────
    // (hi_b, lo_q, hi_q) — diviseur et quotient
    // 1600: 18÷3  2000: 72÷6  3000: 225÷15  5000: 880÷22  8500: 3024÷54
    case"div":{
      const[hi_b,lo_q,hi_q]=pw([
        [1600, 5, 3, 9],[1800, 6, 4,12],[2000, 7, 4,15],[2500, 9, 5,18],
        [3000,12, 5,25],[3500,15, 6,30],[4500,20, 6,40],[5500,28, 7,50],
        [6500,38, 8,60],[8500,55, 8,70]
      ]);
      b=rnd(2,Math.max(2,hi_b));
      ans=rnd(lo_q,Math.max(lo_q,hi_q));
      a=b*ans; display=`${a} \u00f7 ${b}`; break;
    }

    // ── PCT ──────────────────────────────────────────────────────────────────
    // (kMax, pool_idx) — taille de la base et palette de %
    // 2000: 10% de 20  2500: 25% de 36  3500: 15% de 80  5500: 12% de 375  8500: 17% de 2600
    case"pct":{
      const PCT_POOLS=[
        [10,20,25,50],
        [5,10,20,25,50,75],
        [5,10,15,20,25,30,50,75],
        [5,8,10,12,15,20,25,30,35,40,50,60,75],
        [3,4,6,7,8,9,11,12,14,15,17,18,21,22,24,26,28,33,36,42,48,66,72]
      ];
      const[kMax,pool_idx]=pw([
        [2000, 3,0],[2200, 5,0],[2500, 6,1],[3000,10,1],
        [3500,15,2],[4000,20,2],[4500,25,3],[5500,38,3],
        [7000,52,4],[8500,65,4]
      ]);
      const pool=PCT_POOLS[Math.min(4,pool_idx)];
      const p=pool[rnd(0,pool.length-1)];
      const f=Math.round(100/gcd(p,100));
      const k=rnd(1,Math.max(1,kMax));
      a=k*f; ans=Math.round(a*p/100);
      if(!Number.isInteger(ans)||ans<=0){a=100;ans=p;}
      display=`${p}% de ${a}`; break;
    }

    // ── EXPR ─────────────────────────────────────────────────────────────────
    // 4 niveaux progressifs déclenchés par l'Elo :
    //   <2500 : a×b + c           facteurs 2–12
    //  <3500  : a×b − c
    //  <5000  : a×b + c×d
    //  ≥5000  : ch3 / ch4 / e4
    case"expr":{
      if(elo<2500){
        // a×b + c
        const[mHi,cHi]=pw([[2200,3,5],[2500,14,80]]);
        a=rnd(2,mHi); b=rnd(2,mHi); c=rnd(2,cHi);
        ans=a*b+c; display=`${a} \u00d7 ${b} + ${c}`;
        steps=[`${a} \u00d7 ${b} = ${a*b}`,`${a*b} + ${c} = ${ans}`];
      } else if(elo<3500){
        // a×b − c
        const[mHi]=pw([[2500,5],[3500,22]]);
        a=rnd(3,mHi); b=rnd(3,mHi);
        c=rnd(1,Math.max(1,a*b-2)); ans=a*b-c;
        if(ans<=0){c=1;ans=a*b-1;}
        display=`${a} \u00d7 ${b} \u2212 ${c}`;
        steps=[`${a} \u00d7 ${b} = ${a*b}`,`${a*b} \u2212 ${c} = ${ans}`];
      } else if(elo<5000){
        // a×b + c×d
        const[h1,h2]=pw([[3500,5,3],[5000,24,15]]);
        a=rnd(3,h1); b=rnd(3,h1); c=rnd(2,h2); d=rnd(2,h2);
        ans=a*b+c*d; display=`${a} \u00d7 ${b} + ${c} \u00d7 ${d}`;
        steps=[`${a} \u00d7 ${b} = ${a*b}`,`${c} \u00d7 ${d} = ${c*d}`,`${a*b} + ${c*d} = ${ans}`];
      } else {
        // Haut niveau : ch3 / ch4 / e4 en rotation
        const[mHi]=pw([[5000,8],[8500,24]]);
        const roll=rnd(0,2);
        if(roll===0){
          // ch3 : a + b×c − d
          b=rnd(4,mHi); c=rnd(4,mHi);
          const[aLo,aHi]=pw([[5000,10,50],[8500,40,180]]);
          a=rnd(aLo,aHi);
          const prod=b*c; d=rnd(1,Math.max(1,a+prod-2)); ans=a+prod-d;
          if(ans<=0){d=1;ans=a+prod-1;}
          display=`${a} + ${b} \u00d7 ${c} \u2212 ${d}`;
          steps=[`${b} \u00d7 ${c} = ${prod}`,`${a} + ${prod} = ${a+prod}`,`${a+prod} \u2212 ${d} = ${ans}`];
        } else if(roll===1){
          // ch4 : a×b − c×d
          a=rnd(4,mHi); b=rnd(4,mHi); const prod=a*b;
          c=rnd(2,Math.min(8,Math.max(2,Math.floor(Math.sqrt(prod-1)))));
          d=rnd(2,Math.min(8,Math.max(2,Math.floor((prod-1)/c))));
          ans=prod-c*d;
          if(ans<=0){c=2;d=2;ans=prod-4;}
          if(ans<=0){ans=1;}
          display=`${a} \u00d7 ${b} \u2212 ${c} \u00d7 ${d}`;
          steps=[`${a} \u00d7 ${b} = ${prod}`,`${c} \u00d7 ${d} = ${c*d}`,`${prod} \u2212 ${c*d} = ${ans}`];
        } else {
          // e4 : a×b + c×d − e
          const[h1,h2]=pw([[5000,5,4],[8500,18,13]]);
          a=rnd(4,h1); b=rnd(4,h1); c=rnd(3,h2); d=rnd(3,h2);
          e=rnd(1,Math.max(1,a*b-1)); ans=a*b+c*d-e;
          if(ans<=0){e=1;ans=a*b+c*d-1;}
          display=`${a} \u00d7 ${b} + ${c} \u00d7 ${d} \u2212 ${e}`;
          steps=[`${a} \u00d7 ${b} = ${a*b}`,`${c} \u00d7 ${d} = ${c*d}`,`${a*b} + ${c*d} = ${a*b+c*d}`,`${a*b+c*d} \u2212 ${e} = ${ans}`];
        }
      }
      break;
    }

    // ── SQ ───────────────────────────────────────────────────────────────────
    // 3000: 11²–13²   3500: 13²–17²   5000: 25²–36²   8500: 58²–78²
    case"sq":{
      const[lo,hi]=pw([
        [3000,11,13],[3200,12,16],[3500,13,18],[4000,16,24],
        [4500,20,30],[5000,25,38],[5500,30,44],[6500,38,55],
        [7500,46,65],[8500,58,80]
      ]);
      a=rnd(lo,hi); ans=a*a; display=`${a}\u00b2`; break;
    }

    // ── CB ───────────────────────────────────────────────────────────────────
    // 4000: 2³–4³   5000: 5³–8³   6500: 8³–13³   8500: 13³–21³
    case"cb":{
      const[lo,hi]=pw([
        [4000, 2, 4],[4500, 3, 6],[5000, 5, 9],[5500, 6,11],
        [6000, 8,13],[6500, 9,14],[7000,10,17],[8000,12,20],[8500,13,22]
      ]);
      a=rnd(lo,hi); ans=a**3; display=`${a}\u00b3`; break;
    }

    default:{
      const[lo,hi]=pw([[1000,3,10],[8500,700,2200]]);
      a=rnd(lo,hi); b=rnd(lo,hi); ans=a+b; display=`${a} + ${b}`;
    }
  }

  if(!Number.isInteger(ans)||ans<=0){
    a=rnd(3,20); b=rnd(3,20); ans=a+b; display=`${a} + ${b}`;
  }
  return{display,answer:ans,steps};
}

// ─── SPARKLINE ────────────────────────────────────────────────────────────────
function Spark({data,color,h=48}){
  if(!data||data.length<2)return null;
  const W=300,PAD=6;
  const mn=Math.min(...data),mx=Math.max(...data),range=mx-mn||1;
  const xOf=i=>(i/(data.length-1))*(W-PAD*2)+PAD;
  const yOf=v=>h-PAD-((v-mn)/range)*(h-PAD*2.5);
  const pts=data.map((v,i)=>`${xOf(i)},${yOf(v)}`).join(" ");
  const lx=xOf(data.length-1), ly=yOf(data[data.length-1]);
  const id=`sp${color.replace(/[^a-z0-9]/gi,"")}`;
  // ligne de valeur courante (horizontal dashed)
  const curY=yOf(data[data.length-1]);
  return(
    <svg viewBox={`0 0 ${W} ${h}`} style={{width:"100%",height:h,overflow:"visible"}} preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      {/* grille horizontale légère */}
      {[0.25,0.5,0.75].map(t=>{
        const gy=PAD+(1-t)*(h-PAD*2.5);
        return <line key={t} x1={PAD} y1={gy} x2={W-PAD} y2={gy} stroke={color} strokeOpacity="0.1" strokeWidth="1"/>;
      })}
      {/* aire sous la courbe */}
      <polygon points={`${PAD},${h} ${pts} ${W-PAD},${h}`} fill={`url(#${id})`}/>
      {/* courbe principale — plus épaisse */}
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
      {/* ligne pointillée valeur courante */}
      <line x1={PAD} y1={curY} x2={lx-6} y2={curY} stroke={color} strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 3"/>
      {/* point courant — plus gros et visible */}
      <circle cx={lx} cy={ly} r="5" fill={color} opacity="0.25"/>
      <circle cx={lx} cy={ly} r="3" fill={color}/>
    </svg>
  );
}

// ─── RANK UP OVERLAY ──────────────────────────────────────────────────────────
function RankUpOverlay({rank,personality,onDone}){
  useEffect(()=>{const t=setTimeout(onDone,3500);return()=>clearTimeout(t);},[]);
  return(
    <div onClick={onDone} style={{position:"fixed",inset:0,zIndex:100,background:"rgba(0,0,0,0.9)",backdropFilter:"blur(8px)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",animation:"fadeIn 0.3s ease",cursor:"pointer"}}>
      <div style={{width:130,height:130,borderRadius:"50%",marginBottom:22,background:`radial-gradient(circle,${rank.color}22 0%,transparent 70%)`,border:`2px solid ${rank.color}66`,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 0 60px ${rank.color}44`,fontSize:52}}>
        {personality.icon}
      </div>
      <div style={{fontSize:10,color:"rgba(255,255,255,0.35)",fontFamily:FM,letterSpacing:2,textTransform:"uppercase",marginBottom:6}}>Nouveau rang débloqué</div>
      <div style={{fontSize:34,fontWeight:800,color:rank.color,fontFamily:FM,marginBottom:4,textShadow:`0 0 30px ${rank.color}`}}>{rank.label}</div>
      <div style={{fontSize:16,fontWeight:700,color:"rgba(255,255,255,0.85)",marginBottom:14,fontFamily:FM}}>{personality.name} · {personality.era}</div>
      <div style={{maxWidth:260,textAlign:"center",fontSize:12,color:"rgba(255,255,255,0.45)",lineHeight:1.7,fontFamily:`"Syne",sans-serif`,padding:"0 20px",fontStyle:"italic"}}>"{personality.quote}"</div>
      <div style={{marginTop:24,fontSize:10,color:"rgba(255,255,255,0.2)",fontFamily:FM}}>Appuie pour continuer</div>
    </div>
  );
}

// ─── METHOD CARDS DATA ───────────────────────────────────────────────────────
const METHOD_CARDS = {
  add: {
    icon:"＋", color:GREEN, title:"Addition",
    intro:"Additionner vite, c'est décomposer intelligemment.",
    methods:[
      {title:"Arrondir puis ajuster", steps:["Arrondis l'un des termes à un chiffre rond","Ajoute l'arrondi","Ajuste la différence"], ex:"47 + 38 → 47 + 40 − 2 = 85"},
      {title:"Décomposer en dizaines", steps:["Sépare chaque nombre en dizaines et unités","Additionne les dizaines ensemble","Additionne les unités, puis les deux résultats"], ex:"234 + 158 → (200+100) + (34+58) = 300 + 92 = 392"},
    ],
    tip:"Pour les grands nombres, repère d'abord si la somme des unités dépasse 10 (retenue)."
  },
  sub: {
    icon:"−", color:RED, title:"Soustraction",
    intro:"Soustraire, c'est mesurer une distance.",
    methods:[
      {title:"Compléments", steps:["Au lieu de soustraire, cherche ce qu'il faut ajouter","Monte par étapes vers le nombre du haut"], ex:"83 − 47 → de 47 à 50 (+3), de 50 à 83 (+33) = 36"},
      {title:"Arrondir le soustracteur", steps:["Arrondis le nombre à soustraire","Soustrais l'arrondi","Rajoute ou enlève la différence"], ex:"214 − 98 → 214 − 100 + 2 = 116"},
    ],
    tip:"La méthode des compléments (ou 'counting up') est souvent plus rapide que la soustraction directe."
  },
  mul: {
    icon:"×", color:BLUE, title:"Multiplication",
    intro:"Multiplier vite repose sur 3 techniques complémentaires.",
    methods:[
      {title:"Tables de base", steps:["Mémorise les tables jusqu'à 12×12","Les tables de 9 : n×9 = n×10 − n"], ex:"9 × 8 = 90 − 8 = 72 · 7 × 8 = 56"},
      {title:"Décomposer (distributivité)", steps:["Sépare l'un des facteurs en somme plus simple","Multiplie chaque partie","Additionne"], ex:"23 × 7 = (20 × 7) + (3 × 7) = 140 + 21 = 161"},
      {title:"Arrondir + ajuster", steps:["Arrondis à un multiple commode","Multiplie","Retire le surplus"], ex:"19 × 6 = 20 × 6 − 6 = 120 − 6 = 114"},
    ],
    tip:"Pour ×11 : pose le nombre, additionne ses chiffres adjacents deux à deux de droite à gauche."
  },
  div: {
    icon:"÷", color:PURPLE, title:"Division",
    intro:"Diviser, c'est trouver combien de fois un nombre tient dans un autre.",
    methods:[
      {title:"Penser en multiplication", steps:["Reformule : a ÷ b = ?  ↔  ? × b = a","Cherche le multiplicateur"], ex:"168 ÷ 12 → ? × 12 = 168 → 14 × 12 = 168 ✓"},
      {title:"Factoriser le diviseur", steps:["Décompose le diviseur en facteurs plus simples","Divise successivement"], ex:"144 ÷ 16 = 144 ÷ 4 ÷ 4 = 36 ÷ 4 = 9"},
    ],
    tip:"Vérif rapide : multiplie ton résultat par le diviseur. Tu dois retrouver le dividende."
  },
  pct: {
    icon:"%", color:GOLD, title:"Pourcentages",
    intro:"Tout pourcentage se ramène à des fractions simples.",
    methods:[
      {title:"Fractions clés", steps:["50% = ÷2  |  25% = ÷4  |  10% = ÷10","Combine-les pour les autres pourcentages"], ex:"30% = 10% × 3 · 75% = 50% + 25%"},
      {title:"1% comme base", steps:["Calcule 1% en divisant par 100","Multiplie par le pourcentage voulu"], ex:"7% de 350 → 1% = 3.5 → 7 × 3.5 = 24.5"},
      {title:"Commutatif %", steps:["a% de b = b% de a","Choisis la version la plus simple"], ex:"8% de 25 = 25% de 8 = 8 ÷ 4 = 2"},
    ],
    tip:"12% de 75 semble dur. Mais 75% de 12 = ¾ × 12 = 9. Même réponse, calcul trivial."
  },
  sq: {
    icon:"²", color:BLUE, title:"Carrés",
    intro:"Quelques identités remarquables suffisent pour tout calculer.",
    methods:[
      {title:"Carrés à mémoriser", steps:["1²→25² : mémorise-les progressivement","11²=121, 12²=144, 15²=225, 20²=400, 25²=625"], ex:"13² = 169 · 16² = 256"},
      {title:"Identité (a±b)²", steps:["(a+b)² = a² + 2ab + b²","Choisis a comme multiple de 10 proche"], ex:"28² = (30−2)² = 900 − 120 + 4 = 784"},
      {title:"Différence de carrés", steps:["a² = (a+b)(a−b) + b²","Choisis b pour avoir un facteur simple"], ex:"47² = (47+3)(47−3) + 3² = 50×44 + 9 = 2200+9 = 2209"},
    ],
    tip:"Pour N² quand N se termine par 5 : (N÷5)×(N÷5+1) suivi de 25. Ex: 35² = 3×4=12 → 1225."
  },
  cb: {
    icon:"³", color:PURPLE, title:"Cubes",
    intro:"Les cubes à connaître par cœur, plus une décomposition pour les autres.",
    methods:[
      {title:"Cubes clés", steps:["2³=8, 3³=27, 4³=64, 5³=125","6³=216, 7³=343, 8³=512, 9³=729, 10³=1000"], ex:"7³ = 343 · 12³ = 1728"},
      {title:"Identité (a+b)³", steps:["(a+b)³ = a³ + 3a²b + 3ab² + b³","Utile si b est petit (1 ou 2)"], ex:"12³ = (10+2)³ = 1000 + 300×2 + 30×4 + 8 = 1728"},
    ],
    tip:"Pour 11³ : 1331. Pour 12³ : 1728. Pour 15³ : 3375. Ce sont les plus fréquents."
  },
  expr: {
    icon:"∑", color:GREEN, title:"Expressions",
    intro:"Deux règles absolues : priorités opératoires, puis calcul de gauche à droite.",
    methods:[
      {title:"Ordre des opérations", steps:["1. × et ÷ AVANT + et −","2. De gauche à droite en cas d'égalité","3. Parenthèses en priorité absolue"], ex:"20 + 4 × 7 − 3 → 20 + 28 − 3 = 45"},
      {title:"Mémoriser l'intermédiaire", steps:["Calcule le ou les produits d'abord","Garde le résultat en mémoire de travail","Fais ensuite les additions/soustractions"], ex:"8×9 − 3×4 → mémo: 72 et 12 → 72−12 = 60"},
    ],
    tip:"Pour les doubles expressions (a×b + c×d), calcule les deux produits en parallèle et mémorise-les avant d'additionner."
  },
};

// ─── METHOD SCREEN ───────────────────────────────────────────────────────────
function MethodScreen({typeGroup, dark, onClose}){
  const T=dark?DARK:LIGHT;
  const card=METHOD_CARDS[typeGroup];
  if(!card) return null;
  return(
    <div style={{position:"fixed",inset:0,zIndex:95,background:T.bg,display:"flex",flexDirection:"column",fontFamily:`"Syne",sans-serif`,color:T.text,overflow:"hidden",animation:"slideUp 0.3s ease"}}>
      {/* header */}
      <div style={{padding:"14px 16px 0",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
        <button onClick={onClose} style={{background:"none",border:"none",color:T.sub,fontSize:22,cursor:"pointer",padding:"4px 8px",fontFamily:"Space Mono,monospace",WebkitTapHighlightColor:"transparent"}}>‹</button>
        <div style={{width:36,height:36,borderRadius:12,background:`${card.color}20`,border:`1.5px solid ${card.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontFamily:"Space Mono,monospace",color:card.color,flexShrink:0}}>{card.icon}</div>
        <div>
          <div style={{fontSize:15,fontWeight:800,color:card.color}}>{card.title}</div>
          <div style={{fontSize:10,color:T.sub}}>Fiche méthode</div>
        </div>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:"14px 16px 32px",display:"flex",flexDirection:"column",gap:12}}>
        {/* intro */}
        <div style={{background:`${card.color}10`,border:`1px solid ${card.color}30`,borderRadius:14,padding:"12px 16px"}}>
          <p style={{margin:0,fontSize:13,color:T.text,lineHeight:1.7}}>{card.intro}</p>
        </div>

        {/* methods */}
        {card.methods.map((m,i)=>(
          <div key={i} style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"14px 16px"}}>
            <div style={{fontSize:12,fontWeight:800,color:card.color,marginBottom:10}}>Méthode {i+1} · {m.title}</div>
            <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:12}}>
              {m.steps.map((s,j)=>(
                <div key={j} style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                  <div style={{width:20,height:20,borderRadius:6,background:`${card.color}20`,border:`1px solid ${card.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:card.color,flexShrink:0,marginTop:1}}>{j+1}</div>
                  <span style={{fontSize:12,color:T.sub,lineHeight:1.6}}>{s}</span>
                </div>
              ))}
            </div>
            <div style={{background:T.surf2,borderRadius:10,padding:"8px 12px",borderLeft:`3px solid ${card.color}`}}>
              <span style={{fontSize:10,color:T.muted,fontWeight:700,letterSpacing:0.5}}>EX · </span>
              <span style={{fontSize:11,fontFamily:"Space Mono,monospace",color:T.text}}>{m.ex}</span>
            </div>
          </div>
        ))}

        {/* tip */}
        <div style={{background:`${GOLD}10`,border:`1px solid ${GOLD}33`,borderRadius:14,padding:"12px 16px",display:"flex",gap:10}}>
          <span style={{fontSize:16,flexShrink:0}}>💡</span>
          <p style={{margin:0,fontSize:11,color:T.sub,lineHeight:1.7}}>{card.tip}</p>
        </div>
      </div>
    </div>
  );
}

// ─── FICHES DE MÉTHODE ───────────────────────────────────────────────────────
const METHOD_SHEETS=T18.methods||I18N.fr.methods;
const TYPE_TO_SHEET = {
  mul:"mul", div:"div", pct:"pct", sq:"sq", cb:"cb", expr:"expr",
};

function MethodSheet({sheetKey, dark, onClose}){
  const T = dark?DARK:LIGHT;
  const sheet = METHOD_SHEETS[sheetKey];
  if(!sheet) return null;
  return(
    <div style={{position:"fixed",inset:0,zIndex:300,background:"rgba(0,0,0,0.65)",backdropFilter:"blur(8px)",display:"flex",alignItems:"flex-end",animation:"fadeIn 0.2s ease"}}
      onClick={onClose}>
      <div style={{width:"100%",maxHeight:"88vh",background:T.bg,borderRadius:"24px 24px 0 0",overflow:"hidden",display:"flex",flexDirection:"column",animation:"slideUp 0.35s cubic-bezier(0.22,1,0.36,1)"}}
        onClick={e=>e.stopPropagation()}>
        <div style={{padding:"16px 20px 0",display:"flex",alignItems:"center",gap:12,flexShrink:0}}>
          <div style={{width:40,height:40,borderRadius:12,background:`${sheet.color}20`,border:`1.5px solid ${sheet.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,color:sheet.color,fontFamily:FM,flexShrink:0}}>{sheet.icon}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:15,fontWeight:800,color:T.text}}>{sheet.title}</div>
            <div style={{fontSize:11,color:T.sub,marginTop:1}}>{sheet.intro}</div>
          </div>
          <button onClick={onClose} style={{background:"none",border:"none",color:T.muted,fontSize:24,cursor:"pointer",padding:"4px 8px",WebkitTapHighlightColor:"transparent",lineHeight:1}}>×</button>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"14px 20px 36px",display:"flex",flexDirection:"column",gap:10}}>
          {sheet.steps.map((step,i)=>(
            <div key={i} style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"14px 16px"}}>
              <div style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8}}>
                <div style={{width:22,height:22,borderRadius:7,background:`${sheet.color}20`,border:`1px solid ${sheet.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:sheet.color,flexShrink:0,marginTop:1}}>{i+1}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,fontWeight:800,color:T.text,marginBottom:4}}>{step.title}</div>
                  <div style={{fontSize:11,color:T.sub,lineHeight:1.65}}>{step.body}</div>
                </div>
              </div>
              <div style={{padding:"6px 10px",background:`${sheet.color}10`,border:`1px solid ${sheet.color}33`,borderRadius:8,fontFamily:FM,fontSize:11,color:sheet.color,fontWeight:700}}>
                ex : {step.ex}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── DÉFIS HEBDOMADAIRES ──────────────────────────────────────────────────────

// ─── DÉFIS QUOTIDIENS ────────────────────────────────────────────────────────
// 3 défis par jour : 1 bronze + 1 argent + 1 or — change chaque nuit à minuit
const GEMS_TIER    = {1:4, 2:8, 3:14};
const TIER_COLORS  = {1:"#cd7f32", 2:"#a8a9ad", 3:GOLD};
const TIER_LABELS  = (T18.tiers||I18N.fr.tiers);
const CHALLENGE_POOL = [
  // Bronze — faisables en 1 courte session
  { tier:1, type:"questions_ranked", icon:"🎯", label:"Volume",       desc:"Fais 10 questions ranked",     target:10, color:BLUE   , cid:"vol10"},
  { tier:1, type:"correct_ranked",   icon:"✓",  label:t("precision"),    desc:"8 bonnes réponses ranked",     target:8,  color:GREEN  , cid:"prec8"},
  { tier:1, type:"best_streak",      icon:"🔥", label:"Série",        desc:"Atteins une série de 4",       target:4,  color:GOLD   , cid:"streak4"},
  { tier:1, type:"mul_ok",           icon:"×",  label:"Calcul ×",     desc:"6 multiplications correctes",  target:6,  color:PURPLE , cid:"mul6"},
  { tier:1, type:"div_ok",           icon:"÷",  label:"Calcul ÷",     desc:"5 divisions correctes",        target:5,  color:BLUE   , cid:"div5"},
  { tier:1, type:"fast5s_ok",        icon:"⚡", label:"Réflexes",     desc:"5 réponses en moins de 5s",   target:5,  color:RED    , cid:"fast5"},
  // Argent — 2-3 parties
  { tier:2, type:"questions_ranked", icon:"🎯", label:"Endurance",    desc:"Fais 20 questions ranked",     target:20, color:BLUE   , cid:"vol20"},
  { tier:2, type:"correct_ranked",   icon:"✓",  label:"Sharpshooter", desc:"15 bonnes réponses ranked",    target:15, color:GREEN  , cid:"prec15"},
  { tier:2, type:"best_streak",      icon:"🔥", label:"En feu",       desc:"Atteins une série de 7",       target:7,  color:GOLD   , cid:"streak7"},
  { tier:2, type:"elo_gain",         icon:"📈", label:"Progression",  desc:"Gagne 40 pts d'Elo",           target:40, color:PURPLE , cid:"elo40"},
  { tier:2, type:"mul_ok",           icon:"×",  label:"×10",          desc:"10 multiplications correctes", target:10, color:PURPLE , cid:"mul10"},
  { tier:2, type:"pct_ok",           icon:"%",  label:"Pourcentages", desc:"6 pourcentages corrects",      target:6,  color:GREEN  , cid:"pct6"},
  // Or — exigeants
  { tier:3, type:"questions_ranked", icon:"🎯", label:"Marathon",     desc:"Fais 35 questions ranked",     target:35, color:BLUE   , cid:"vol35"},
  { tier:3, type:"correct_ranked",   icon:"✓",  label:"Maître",       desc:"25 bonnes réponses ranked",    target:25, color:GREEN  , cid:"prec25"},
  { tier:3, type:"best_streak",      icon:"🔥", label:"Légende",      desc:"Atteins une série de 12",      target:12, color:GOLD   , cid:"streak12"},
  { tier:3, type:"elo_gain",         icon:"📈", label:"Ascension",    desc:"Gagne 80 pts d'Elo",           target:80, color:PURPLE , cid:"elo80"},
  { tier:3, type:"expr_ok",          icon:"∑",  label:"Expressions",  desc:"8 expressions correctes",     target:8,  color:RED    , cid:"expr8"},
  { tier:3, type:"sq_ok",            icon:"²",  label:"Carrés",       desc:"6 carrés corrects",            target:6,  color:GOLD   , cid:"sq6"},
];

// 1 défi par tier, seed quotidienne pure
const getDailyChallenges = (dayKey) => {
  let h = 0;
  for(const ch of dayKey) h = (Math.imul(h, 31) + ch.charCodeAt(0)) | 0;
  let seed = Math.abs(h);
  return [1,2,3].map(tier => {
    const pool = CHALLENGE_POOL.filter(c=>c.tier===tier);
    const i = seed % pool.length;
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return pool[i];
  });
};

// ─── CALENDRIER ───────────────────────────────────────────────────────────────
function CalendarView({eloByDay, dark}){
  const T = dark?DARK:LIGHT;
  const today = new Date();
  const year = today.getFullYear(), month = today.getMonth();
  const daysInMonth = new Date(year,month+1,0).getDate();
  const offset = (new Date(year,month,1).getDay()+6)%7; // 0=Lun
  const monthName = today.toLocaleDateString("fr-FR",{month:"long",year:"numeric"});

  const rankColor = elo => {
    if(elo>=5500) return RED;
    if(elo>=4200) return GOLD;
    if(elo>=3200) return GOLD;
    if(elo>=2400) return PURPLE;
    if(elo>=1800) return BLUE;
    if(elo>=1400) return "#66bb6a";
    return "#78909c";
  };

  const cells = [...Array(offset).fill(null), ...Array.from({length:daysInMonth},(_,i)=>i+1)];

  return(
    <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"14px 16px"}}>
      <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:10}}>{monthName}</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:4}}>
        {["L","M","M","J","V","S","D"].map((d,i)=>(
          <div key={i} style={{textAlign:"center",fontSize:8,color:T.muted,fontWeight:700,fontFamily:FM}}>{d}</div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2}}>
        {cells.map((day,i)=>{
          if(!day) return <div key={i}/>;
          const dk = `${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
          const elo = eloByDay?.[dk];
          const isToday = day===today.getDate();
          const col = elo!=null ? rankColor(elo) : null;
          return(
            <div key={i} style={{aspectRatio:"1",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",borderRadius:7,background:isToday?`${BLUE}18`:"transparent",border:isToday?`1.5px solid ${BLUE}55`:"1.5px solid transparent"}}>
              <span style={{fontSize:9,color:col||T.muted,fontFamily:FM,fontWeight:col?700:400,lineHeight:1}}>{day}</span>
              {col&&<div style={{width:4,height:4,borderRadius:"50%",background:col,marginTop:1,boxShadow:`0 0 4px ${col}88`}}/>}
            </div>
          );
        })}
      </div>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:10,paddingTop:8,borderTop:`1px solid ${T.border}`}}>
        {[["#78909c","Novice"],["#66bb6a","Apprenti"],[BLUE,"Confirmé"],[PURPLE,"Expert"],[GOLD,"Maître"],[RED,"Légendaire+"]].map(([c,l])=>(
          <div key={l} style={{display:"flex",alignItems:"center",gap:3}}>
            <div style={{width:5,height:5,borderRadius:"50%",background:c}}/>
            <span style={{fontSize:8,color:T.muted}}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RevisionScreen({queue, dark, numKey, onDone, sound, haptic, T}){
  const [revIdx,   setRevIdx]   = useState(0);
  const [revInput, setRevInput] = useState("");
  const [revFlash, setRevFlash] = useState(null);
  const [revOk,    setRevOk]    = useState(0);

  const scr={display:"flex",flexDirection:"column",position:"absolute",inset:0,background:T.bg,fontFamily:`"Syne",sans-serif`,color:T.text,overflow:"hidden"};
  const current = queue[revIdx];

  if(!current) return(
    <div style={{...scr,alignItems:"center",justifyContent:"center",gap:16}}>
      <div style={{fontSize:44}}>🎉</div>
      <div style={{fontSize:17,fontWeight:800,color:T.text}}>{t("revisionDone")}</div>
      <div style={{fontSize:13,color:T.sub,fontFamily:"Space Mono,monospace"}}>{revOk}/{queue.length} correctes</div>
      <button onClick={onDone} style={{background:GREEN,color:"#000",border:"none",borderRadius:14,padding:"14px 32px",fontWeight:800,fontSize:14,cursor:"pointer",fontFamily:`"Syne",sans-serif`,marginTop:8,WebkitTapHighlightColor:"transparent"}}>
        Retour à l'accueil
      </button>
    </div>
  );

  const handleRev=()=>{
    if(revFlash) return;
    const raw=revInput.replace(/[^0-9]/g,"");
    const ok=raw.length>0&&parseInt(raw,10)===current.answer;
    setRevFlash(ok?"good":"bad");
    if(ok) setRevOk(n=>n+1);
    sound(ok?"ok":"ko"); haptic(ok?"ok":"ko");
    setTimeout(()=>{setRevFlash(null);setRevInput("");setRevIdx(i=>i+1);}, ok?500:1000);
  };

  const flashBg=revFlash==="good"?"rgba(62,207,142,0.07)":revFlash==="bad"?"rgba(242,95,92,0.07)":"transparent";

  return(
    <div style={{...scr,position:"relative"}}>
      {/* header */}
      <div style={{padding:"12px 16px 0",display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
        <button onClick={onDone} style={{background:"none",border:"none",color:T.sub,fontSize:20,cursor:"pointer",padding:"4px 8px",fontFamily:"Space Mono,monospace",WebkitTapHighlightColor:"transparent"}}>‹</button>
        <span style={{fontSize:13,fontWeight:800,flex:1}}>{t("revision")}</span>
        <span style={{fontFamily:"Space Mono,monospace",fontSize:11,color:T.muted}}>{revIdx+1} / {queue.length}</span>
      </div>

      {/* progress bar */}
      <div style={{height:3,background:T.surf3,margin:"8px 16px 0",borderRadius:99,flexShrink:0}}>
        <div style={{height:"100%",width:`${(revIdx/queue.length)*100}%`,background:BLUE,borderRadius:99,transition:"width 0.3s ease"}}/>
      </div>

      {/* badge original */}
      <div style={{padding:"10px 20px 0",flexShrink:0}}>
        <div style={{background:T.surf2,border:`1px solid ${RED}33`,borderRadius:12,padding:"8px 14px",display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:10,color:RED,fontWeight:700,letterSpacing:0.5,flexShrink:0}}>✗ Ta réponse</span>
          <span style={{fontFamily:"Space Mono,monospace",fontSize:12,color:T.sub}}>{current.display} = <span style={{color:RED}}>{current.given}</span></span>
        </div>
      </div>

      {/* zone question */}
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 20px",gap:10,background:flashBg,transition:"background 0.15s"}}>
        <div key={revIdx} style={{fontSize:48,fontWeight:700,color:T.text,fontFamily:"Space Mono,monospace",letterSpacing:-2,lineHeight:1,textAlign:"center",animation:"questionIn 0.25s cubic-bezier(0.22,1,0.36,1) both"}}>
          {current.display} =
        </div>
        <div style={{minWidth:120,textAlign:"center",fontSize:44,fontWeight:800,fontFamily:"Space Mono,monospace",color:revInput?T.text:T.muted,letterSpacing:-1,lineHeight:1}}>
          {revInput||"?"}
        </div>
        {revFlash==="bad"&&(
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:14,color:T.sub,fontFamily:"Space Mono,monospace"}}>→ <span style={{color:GREEN,fontWeight:700}}>{current.answer}</span></div>
            {current.steps&&(
              <div style={{display:"flex",flexWrap:"wrap",gap:4,justifyContent:"center",marginTop:4}}>
                {current.steps.map((s,i)=>(
                  <span key={i} style={{fontSize:11,fontFamily:"Space Mono,monospace",background:T.surf2,border:`1px solid ${T.border}`,borderRadius:8,padding:"3px 8px",color:i===current.steps.length-1?GREEN:T.sub,fontWeight:i===current.steps.length-1?700:400}}>{s}</span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* numpad */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,padding:"6px 14px 14px",flexShrink:0}}>
        {[7,8,9,4,5,6,1,2,3].map(n=>(
          <button key={n} style={numKey} onClick={()=>{sound("tap");setRevInput(v=>v.length<7?v+String(n):v)}}>{n}</button>
        ))}
        <button style={{...numKey,fontSize:18,color:T.sub}} onClick={()=>{sound("tap");setRevInput(v=>v.slice(0,-1))}}>⌫</button>
        <button style={numKey} onClick={()=>{sound("tap");setRevInput(v=>v.length<7?v+"0":v)}}>0</button>
        <button onClick={handleRev} style={{...numKey,background:revInput?GREEN:T.surf,color:revInput?(dark?"#000":"#fff"):T.muted,border:`1px solid ${revInput?GREEN:T.border}`,fontSize:22,boxShadow:revInput?`0 2px 16px ${GREEN}55`:"none",transition:"all 0.15s"}}>✓</button>
      </div>
    </div>
  );
}


const TYPE_LABEL={
  add:"Addition", sub:"Soustraction",
  mul:"Multiplication", div:"Division", pct:"Pourcentage",
  sq:"Carré", cb:"Cube", expr:"Expression",
};
const TYPE_GROUP_LABEL=T18.types||I18N.fr.types;
// regroupe les stats par famille
function groupTypeStats(ts){
  const groups={};
  for(const[type,stat]of Object.entries(ts)){
    const g=TYPE_GROUP[type]||type;
    if(!groups[g])groups[g]={ok:0,total:0};
    groups[g].ok+=stat.ok; groups[g].total+=stat.total;
  }
  return groups;
}

function WeaknessAnalysis({typeStats,dark,total,onOpenSheet}){
  const T=dark?DARK:LIGHT;
  if(!typeStats||total<5)return null; // pas assez de données
  const groups=groupTypeStats(typeStats);
  const entries=Object.entries(groups).filter(([,s])=>s.total>=2);
  if(entries.length<2)return null;

  // trier par taux d'échec
  const sorted=entries.map(([g,s])=>({g,ok:s.ok,total:s.total,rate:Math.round(s.ok/s.total*100)}))
    .sort((a,b)=>a.rate-b.rate);

  const worst=sorted[0];
  const best=sorted[sorted.length-1];
  const hasSheet = onOpenSheet && METHOD_SHEETS[worst.g];

  // message contextuel
  let msg="";
  if(worst.rate<=40) msg=`${t('weakYouFail')} ${100-worst.rate}% ${t('weakOfType')} ${TYPE_GROUP_LABEL[worst.g]||worst.g}s ${t('weakPractice')}`;
  else if(worst.rate<=65) msg=`${TYPE_GROUP_LABEL[worst.g]||worst.g}s ${t('weakPoint')} (${worst.rate}% ${t('weakRate')}).`;
  else msg=t("weakBest");

  return(
    <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"14px 16px"}}>
      <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:12}}>{t("weakTitle")}</div>

      {/* barre par type */}
      <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:12}}>
        {sorted.slice(0,4).map(({g,rate,total:t})=>(
          <div key={g}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
              <span style={{fontSize:11,color:T.text,fontWeight:600}}>{TYPE_GROUP_LABEL[g]||g}</span>
              <span style={{fontSize:10,fontFamily:FM,color:rate>=70?GREEN:rate>=45?GOLD:RED,fontWeight:700}}>{rate}% <span style={{color:T.muted,fontWeight:400}}>({t}q)</span></span>
            </div>
            <div style={{height:4,background:T.surf3,borderRadius:99,overflow:"hidden"}}>
              <div style={{height:"100%",width:`${rate}%`,background:rate>=70?GREEN:rate>=45?GOLD:RED,borderRadius:99,transition:"width 0.6s ease"}}/>
            </div>
          </div>
        ))}
      </div>

      {/* message + bouton fiche */}
      <div style={{borderTop:`1px solid ${T.border}`,paddingTop:10,display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10}}>
        <div style={{fontSize:11,color:T.sub,lineHeight:1.6,flex:1}}>
          {worst.rate<=65&&<span style={{color:RED,fontWeight:700}}>⚠ </span>}
          {worst.rate>65&&best.rate>=85&&<span style={{color:GREEN,fontWeight:700}}>✦ </span>}
          {msg}
        </div>
        {hasSheet&&worst.rate<=65&&(
          <button
            onClick={()=>onOpenSheet(worst.g)}
            style={{flexShrink:0,background:`${PURPLE}15`,border:`1px solid ${PURPLE}44`,borderRadius:9,padding:"5px 10px",fontSize:10,fontWeight:700,color:PURPLE,cursor:"pointer",fontFamily:FF,WebkitTapHighlightColor:"transparent",whiteSpace:"nowrap"}}>
            Fiche →
          </button>
        )}
      </div>
    </div>
  );
}


function SessionRecap({recap,dark,onClose,onRevise,onOpenSheet}){
  const T=dark?DARK:LIGHT;
  const {eloBefore,eloAfter,correct,total,bestStreak,duration,ranked,eloHistory,fastestQ,typeStats}=recap;
  const delta=eloAfter-eloBefore;
  const acc=total>0?Math.round((correct/total)*100):0;
  const mins=Math.floor(duration/60),secs=duration%60;
  const rank=getRank(eloAfter);

  // ── Message contextuel post-session ──────────────────────────────
  const getSessionMsg = () => {
    if(total<3) return null;
    if(acc===100 && total>=10) return {icon:"🔥", text:"Session parfaite ! Aucune erreur sur "+total+" questions.", color:GREEN};
    if(acc===100) return {icon:"✦", text:"100% de précision — impeccable.", color:GREEN};
    if(ranked && delta>=50) return {icon:"⬆", text:`+${delta} pts d'Elo, excellente progression !`, color:GREEN};
    if(ranked && delta<=-40) return {icon:"⚠", text:t("adviceDifficult"), color:RED};
    if(bestStreak>=10) return {icon:"🔥", text:`Série de ${bestStreak} ! Tu étais dans la zone.`, color:GOLD};
    if(bestStreak>=5) return {icon:"⚡", text:`Belle série de ${bestStreak} réponses consécutives.`, color:GOLD};
    if(acc>=80) return {icon:"✓", text:"Bonne précision, continue comme ça !", color:GREEN};
    if(acc<40 && total>=5) return {icon:"💡", text:"Consulte les fiches méthode dans Stats pour progresser.", color:PURPLE};
    if(fastestQ && fastestQ.time<=3) return {icon:"⚡", text:`Rapidité exemplaire : ${fastestQ.display} en ${fastestQ.time}s.`, color:BLUE};
    return null;
  };
  const msg = getSessionMsg();

  // ── Partage de score ─────────────────────────────────────────────
  const shareScore = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 640; canvas.height = 360;
    const ctx = canvas.getContext("2d");
    const personality = getPersonality(eloAfter);

    // fond
    ctx.fillStyle = "#09090f";
    ctx.fillRect(0, 0, 640, 360);

    // gradient glow
    const grd = ctx.createRadialGradient(100, 100, 10, 100, 100, 280);
    grd.addColorStop(0, rank.color + "22");
    grd.addColorStop(1, "transparent");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 640, 360);

    // titre app
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.font = "bold 13px monospace";
    ctx.fillText("CALCUL MENTAL", 40, 44);

    // Elo
    ctx.fillStyle = rank.color;
    ctx.font = "bold 80px monospace";
    ctx.fillText(fmtElo(eloAfter), 40, 136);

    // rang + personnalité
    ctx.fillStyle = rank.color;
    ctx.font = "bold 18px monospace";
    ctx.fillText(rank.label + " · " + personality.name, 40, 172);

    // séparateur
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath(); ctx.moveTo(40, 194); ctx.lineTo(600, 194); ctx.stroke();

    // stats de session
    if(ranked && delta !== 0){
      ctx.fillStyle = delta >= 0 ? GREEN : RED;
      ctx.font = "bold 28px monospace";
      ctx.fillText((delta >= 0 ? "+" : "") + delta + " pts", 40, 234);
    }
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.font = "14px monospace";
    ctx.fillText(`${correct}/${total} correctes  ·  ${acc}%  ·  série max ${bestStreak}`, 40, 262);

    // icône personnalité
    ctx.font = "52px serif";
    ctx.fillText(personality.icon, 540, 180);

    // watermark
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    ctx.font = "12px monospace";
    ctx.fillText("calculmental.app", 40, 336);

    // date
    const d = new Date().toLocaleDateString("fr-FR");
    ctx.textAlign = "right";
    ctx.fillText(d, 600, 336);

    // téléchargement
    canvas.toBlob(blob => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `elomath-${fmtElo(eloAfter)}.png`;
      a.click(); URL.revokeObjectURL(url);
    });
  };
  return(
    <div style={{position:"fixed",inset:0,zIndex:90,background:T.bg,display:"flex",flexDirection:"column",fontFamily:`"Syne",sans-serif`,color:T.text,overflow:"hidden",animation:"slideUp 0.35s ease"}}>
      <div style={{padding:"16px 20px 0",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
        <span style={{fontSize:15,fontWeight:800}}>Récap de session</span>
        {!ranked&&<span style={{fontSize:10,color:T.muted,fontFamily:FM,background:T.surf2,padding:"3px 8px",borderRadius:99}}>CASUAL</span>}
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"14px 20px 24px",display:"flex",flexDirection:"column",gap:10}}>

        {/* Elo delta */}
        {ranked&&(
          <div style={{background:T.surf,border:`1.5px solid ${delta>=0?GREEN:RED}44`,borderRadius:18,padding:"18px 20px",textAlign:"center",boxShadow:`0 0 30px ${delta>=0?"rgba(62,207,142,0.15)":"rgba(242,95,92,0.15)"}`}}>
            <div style={{fontSize:11,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:6}}>Elo {delta>=0?"gagné":"perdu"}</div>
            <div style={{fontSize:64,fontWeight:800,fontFamily:FM,lineHeight:1,letterSpacing:-3,color:delta>=0?GREEN:RED,textShadow:`0 0 28px ${delta>=0?GREEN:RED}66`}}>{delta>=0?"+":""}{delta}</div>
            <div style={{fontSize:13,color:T.sub,marginTop:8,fontFamily:FM}}>{fmtElo(eloBefore)} → <span style={{color:rank.color,fontWeight:700}}>{fmtElo(eloAfter)}</span></div>
          </div>
        )}
        {!ranked&&(
          <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:18,padding:"16px 20px",textAlign:"center"}}>
            <div style={{fontSize:13,color:T.sub,marginBottom:4}}>Session libre — Elo inchangé</div>
            <div style={{fontSize:28,fontWeight:800,color:BLUE,fontFamily:FM}}>{fmtElo(eloAfter)}</div>
          </div>
        )}

        {/* Sparkline session */}
        {ranked&&eloHistory.length>2&&(
          <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:14,padding:"12px 14px"}}>
            <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:8}}>Courbe de session</div>
            <Spark data={eloHistory} color={delta>=0?GREEN:RED} h={40}/>
          </div>
        )}

        {/* Stats grid */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {[
            {label:t("precision"),  val:`${acc}%`,  color:acc>70?GREEN:acc>40?GOLD:RED},
            {label:"Questions",  val:total,       color:BLUE},
            {label:"Bonnes",     val:correct,     color:GREEN},
            {label:t("bestStreak"),val:bestStreak,color:GOLD},
            {label:"Durée",      val:mins>0?`${mins}m ${secs}s`:`${secs}s`,color:PURPLE},
            {label:"Temps / q",  val:total>0?`${Math.round(duration/total)}s`:"—",color:T.sub},
          ].map(({label,val,color})=>(
            <div key={label} style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:14,padding:"12px 14px"}}>
              <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.3,textTransform:"uppercase",marginBottom:4}}>{label}</div>
              <div style={{fontSize:22,fontWeight:800,color,fontFamily:FM,lineHeight:1}}>{val}</div>
            </div>
          ))}
        </div>

        {/* Fastest question */}
        {fastestQ&&(
          <div style={{background:T.surf,border:`1px solid ${GREEN}33`,borderRadius:14,padding:"12px 16px",display:"flex",alignItems:"center",gap:12}}>
            <span style={{fontSize:10,color:GREEN,fontWeight:700,letterSpacing:1,textTransform:"uppercase",flexShrink:0}}>⚡ Plus rapide</span>
            <span style={{fontFamily:FM,fontSize:13,fontWeight:700,color:T.text,flex:1}}>{fastestQ.display} = {fastestQ.answer}</span>
            <span style={{fontSize:10,color:T.muted,fontFamily:FM,flexShrink:0}}>{fastestQ.time}s</span>
          </div>
        )}

        {/* Analyse faiblesses */}
        <WeaknessAnalysis typeStats={typeStats} dark={dark} total={total} onOpenSheet={onOpenSheet}/>

        {/* Message contextuel */}
        {msg&&(
          <div
            onClick={msg.color===PURPLE&&onOpenSheet?()=>{/* navigate to stats */}:undefined}
            style={{background:`${msg.color}10`,border:`1px solid ${msg.color}33`,borderRadius:14,padding:"12px 16px",display:"flex",alignItems:"center",gap:10,cursor:msg.color===PURPLE&&onOpenSheet?"pointer":"default"}}>
            <span style={{fontSize:20,flexShrink:0}}>{msg.icon}</span>
            <div style={{flex:1}}>
              <span style={{fontSize:12,color:T.sub,lineHeight:1.6}}>{msg.text}</span>
              {msg.color===PURPLE&&onOpenSheet&&(
                <div style={{marginTop:6,display:"flex",gap:6,flexWrap:"wrap"}}>
                  {Object.entries(METHOD_CARDS).slice(0,4).map(([k,c])=>(
                    <button key={k} onClick={e=>{e.stopPropagation();onOpenSheet(k);}}
                      style={{background:`${c.color}15`,border:`1px solid ${c.color}44`,borderRadius:8,padding:"3px 8px",fontSize:10,fontWeight:700,color:c.color,cursor:"pointer",fontFamily:FF,WebkitTapHighlightColor:"transparent"}}>
                      {c.icon} {c.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div style={{padding:"0 20px 32px",flexShrink:0,display:"flex",flexDirection:"column",gap:8}}>
        {/* Bouton partage */}
        <button onClick={shareScore} style={{width:"100%",background:"none",border:`1.5px solid ${T.border}`,borderRadius:14,padding:"12px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:`"Syne",sans-serif`,color:T.sub,WebkitTapHighlightColor:"transparent",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
          <span style={{fontSize:16}}>📤</span> Partager mon score
        </button>
        {/* Bouton révision si des questions ont été ratées */}
        {recap.qHistory&&recap.qHistory.filter(h=>!h.ok).length>0&&(
          <button onClick={onRevise} style={{width:"100%",background:"none",border:`1.5px solid ${BLUE}`,borderRadius:16,padding:"14px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:`"Syne",sans-serif`,color:BLUE,WebkitTapHighlightColor:"transparent"}}>
            🔁 Réviser les {recap.qHistory.filter(h=>!h.ok).length} question{recap.qHistory.filter(h=>!h.ok).length>1?"s":""} ratée{recap.qHistory.filter(h=>!h.ok).length>1?"s":""}
          </button>
        )}
        <button onClick={onClose} style={{width:"100%",background:rank.color,color:"#000",border:"none",borderRadius:16,padding:"18px",fontSize:15,fontWeight:800,cursor:"pointer",fontFamily:`"Syne",sans-serif`,boxShadow:`0 6px 24px ${rank.color}55`}}>
          Continuer
        </button>
      </div>
    </div>
  );
}

// ─── ONBOARDING ───────────────────────────────────────────────────────────────
const ONBOARDING_SLIDES=(T18.onboarding||I18N.fr.onboarding).map((s,i)=>({...s,iconBg:[
  `linear-gradient(135deg,#4f7ef8,#9b8afb)`,
  `linear-gradient(135deg,#f5c842,#f25f5c)`,
  `linear-gradient(135deg,#3ecf8e,#4f7ef8)`,
  `linear-gradient(135deg,#9b8afb,#f25f5c)`,
  `linear-gradient(135deg,#f25f5c,#f5c842)`,
][i]}));

function Onboarding({dark, onDone}){
  const [slide, setSlide] = useState(0);
  const T = dark?DARK:LIGHT;
  const s = ONBOARDING_SLIDES[slide];
  const isLast = slide === ONBOARDING_SLIDES.length-1;

  return(
    <div style={{
      position:"fixed",inset:0,zIndex:200,
      background:T.bg,display:"flex",flexDirection:"column",
      fontFamily:`"Syne",sans-serif`,color:T.text,
      animation:"fadeIn 0.3s ease",
    }}>
      {/* skip */}
      <div style={{display:"flex",justifyContent:"flex-end",padding:"16px 20px 0",flexShrink:0}}>
        {!isLast&&(
          <button onClick={onDone} style={{background:"none",border:"none",color:T.muted,fontSize:12,cursor:"pointer",fontFamily:`"Syne",sans-serif`,padding:"4px 8px",WebkitTapHighlightColor:"transparent"}}>
            Passer
          </button>
        )}
      </div>

      {/* content */}
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 32px 24px",gap:0}}>
        {/* icon */}
        {slide===0?(
          <img src="icon-192.png" alt="EloMath" style={{
            width:96,height:96,borderRadius:28,marginBottom:32,
            objectFit:"cover",
            boxShadow:`0 12px 40px rgba(79,126,248,0.35)`,
            animation:"popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)",
          }}/>
        ):(
          <div style={{
            width:96,height:96,borderRadius:28,marginBottom:32,
            background:s.iconBg,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:44,fontWeight:900,color:"#fff",fontFamily:`"Space Mono",monospace`,
            boxShadow:`0 12px 40px rgba(0,0,0,0.3)`,
            animation:"popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)",
          }}>
            {s.icon}
          </div>
        )}

        {/* title */}
        <div style={{
          fontSize:26,fontWeight:800,color:T.text,
          textAlign:"center",lineHeight:1.2,marginBottom:16,
          whiteSpace:"pre-line",
        }}>
          {s.title}
        </div>

        {/* body */}
        <div style={{
          fontSize:15,color:T.sub,textAlign:"center",
          lineHeight:1.7,marginBottom:s.sub?16:0,maxWidth:300,
        }}>
          {s.body}
        </div>

        {/* sub badge */}
        {s.sub&&(
          <div style={{
            fontSize:11,fontWeight:700,color:s.subColor,
            fontFamily:`"Space Mono",monospace`,letterSpacing:0.5,
            background:`${s.subColor}14`,border:`1px solid ${s.subColor}44`,
            borderRadius:99,padding:"5px 14px",
          }}>
            {s.sub}
          </div>
        )}
      </div>

      {/* dots + CTA */}
      <div style={{padding:"0 24px 48px",flexShrink:0,display:"flex",flexDirection:"column",gap:20,alignItems:"center"}}>
        {/* progress dots */}
        <div style={{display:"flex",gap:6}}>
          {ONBOARDING_SLIDES.map((_,i)=>(
            <div key={i} style={{
              height:4,width:i===slide?24:8,borderRadius:99,
              background:i===slide?"#4f7ef8":T.surf3,
              transition:"all 0.3s ease",
            }}/>
          ))}
        </div>

        <button
          onClick={()=>isLast?onDone():setSlide(s=>s+1)}
          style={{
            width:"100%",maxWidth:320,
            background:`linear-gradient(135deg,#4f7ef8,#9b8afb)`,
            color:"#fff",border:"none",borderRadius:16,padding:"18px",
            fontSize:16,fontWeight:800,cursor:"pointer",
            fontFamily:`"Syne",sans-serif`,
            boxShadow:"0 6px 28px rgba(79,126,248,0.4)",
            WebkitTapHighlightColor:"transparent",
          }}>
          {s.cta}
        </button>
      </div>

      <style>{`@keyframes popIn{from{transform:scale(0.5);opacity:0}to{transform:scale(1);opacity:1}}`}</style>
    </div>
  );
}

// ─── SOUND ENGINE ─────────────────────────────────────────────────────────────
const AudioCtx = typeof window !== "undefined"
  ? (window.AudioContext || window.webkitAudioContext)
  : null;

let _actx = null;
const getACtx = () => {
  if (!AudioCtx) return null;
  if (!_actx) _actx = new AudioCtx();
  if (_actx.state === "suspended") _actx.resume();
  return _actx;
};

// iOS Safari exige un geste explicite pour débloquer AudioContext.
// On crée + résume le contexte dès le premier touchstart/click sur la page.
if (typeof window !== "undefined") {
  const unlock = () => {
    if (_actx) { _actx.resume(); return; }
    if (!AudioCtx) return;
    _actx = new AudioCtx();
    // bruit silencieux pour débloquer le contexte
    const buf = _actx.createBuffer(1, 1, 22050);
    const src = _actx.createBufferSource();
    src.buffer = buf; src.connect(_actx.destination); src.start(0);
    _actx.resume().then(() => {
      document.removeEventListener("touchstart", unlock, true);
      document.removeEventListener("mousedown",  unlock, true);
    });
  };
  document.addEventListener("touchstart", unlock, true);
  document.addEventListener("mousedown",  unlock, true);
}

const playSound = (type) => {
  const ctx = getACtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (type === "ok") {
    // Deux notes montantes — satisfaction nette
    [[440, 0, 0.06], [660, 0.07, 0.08]].forEach(([freq, t, dur]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.type = "sine"; o.frequency.value = freq;
      g.gain.setValueAtTime(0, now + t);
      g.gain.linearRampToValueAtTime(0.18, now + t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + dur);
      o.start(now + t); o.stop(now + t + dur + 0.05);
    });
  } else if (type === "ko") {
    // Son grave descendant — erreur claire mais pas agressif
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = "sawtooth"; o.frequency.setValueAtTime(220, now);
    o.frequency.exponentialRampToValueAtTime(110, now + 0.18);
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    o.start(now); o.stop(now + 0.25);
  } else if (type === "timeout") {
    // Bip court grave
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = "sine"; o.frequency.value = 160;
    g.gain.setValueAtTime(0.10, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    o.start(now); o.stop(now + 0.3);
  } else if (type === "rank") {
    // Fanfare montante sur 4 notes
    [[330,0],[440,0.10],[550,0.20],[660,0.30],[880,0.42]].forEach(([freq,t]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.type = "sine"; o.frequency.value = freq;
      g.gain.setValueAtTime(0, now + t);
      g.gain.linearRampToValueAtTime(0.15, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.12);
      o.start(now + t); o.stop(now + t + 0.15);
    });
  } else if (type === "tap") {
    // Tick discret sur chaque touche du numpad
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = "sine"; o.frequency.value = 800;
    g.gain.setValueAtTime(0.04, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    o.start(now); o.stop(now + 0.05);
  } else if (type === "newtype") {
    // Son doux "découverte" — nouveau type de question
    [[523,0],[659,0.12],[784,0.24]].forEach(([freq,t]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.type = "sine"; o.frequency.value = freq;
      g.gain.setValueAtTime(0, now + t);
      g.gain.linearRampToValueAtTime(0.12, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.18);
      o.start(now + t); o.stop(now + t + 0.22);
    });
  }
};


function ResetEloButton({dark, onConfirm}){
  const T=dark?DARK:LIGHT;
  const [step, setStep] = useState(0);
  if(step===0) return(
    <button onClick={()=>setStep(1)} style={{
      background:"none",border:`1px solid ${T.border}`,borderRadius:12,
      padding:"12px 16px",width:"100%",cursor:"pointer",
      fontFamily:`"Syne",sans-serif`,fontSize:12,fontWeight:600,
      color:T.muted,WebkitTapHighlightColor:"transparent",
      display:"flex",alignItems:"center",justifyContent:"center",gap:8,
    }}>
      <span style={{fontSize:14}}>↺</span> Réinitialiser ma progression
    </button>
  );
  return(
    <div style={{background:`${RED}10`,border:`1.5px solid ${RED}44`,borderRadius:14,padding:"14px 16px"}}>
      <div style={{fontSize:12,fontWeight:700,color:RED,marginBottom:4}}>Confirmer la réinitialisation ?</div>
      <div style={{fontSize:11,color:T.sub,marginBottom:12,lineHeight:1.5}}>
        Ton Elo, ton historique et tes stats seront remis à zéro. Irréversible.
      </div>
      <div style={{display:"flex",gap:8}}>
        <button onClick={()=>setStep(0)} style={{
          flex:1,background:T.surf2,border:`1px solid ${T.border}`,borderRadius:10,
          padding:"10px",fontSize:12,fontWeight:700,cursor:"pointer",
          fontFamily:`"Syne",sans-serif`,color:T.sub,WebkitTapHighlightColor:"transparent",
        }}>Annuler</button>
        <button onClick={()=>{onConfirm();setStep(0);}} style={{
          flex:1,background:RED,border:"none",borderRadius:10,
          padding:"10px",fontSize:12,fontWeight:800,cursor:"pointer",
          fontFamily:`"Syne",sans-serif`,color:"#fff",WebkitTapHighlightColor:"transparent",
          boxShadow:`0 4px 14px ${RED}44`,
        }}>Réinitialiser</button>
      </div>
    </div>
  );
}

// ─── WEEKLY CHALLENGES ───────────────────────────────────────────────────────
// ─── CALENDAR HELPER ─────────────────────────────────────────────────────────
const getMonthCalendar = (activeDates) => {
  const today = new Date();
  const year=today.getFullYear(), month=today.getMonth();
  const firstDow = (new Date(year,month,1).getDay()+6)%7; // lundi=0
  const daysInMonth = new Date(year,month+1,0).getDate();
  const todayStr = today.toISOString().slice(0,10);
  const cells = [];
  for(let i=0;i<firstDow;i++) cells.push(null);
  for(let d=1;d<=daysInMonth;d++){
    const ds=`${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    cells.push({day:d,date:ds,isToday:ds===todayStr,active:activeDates.has(ds),future:ds>todayStr});
  }
  return { cells, monthName:today.toLocaleDateString("fr-FR",{month:"long",year:"numeric"}) };
};


// ─── BOUTIQUE SCREEN ──────────────────────────────────────────────────────────
function ShopScreen({gems, inventory, onBuy, onClose, dark, completedThisWeek, dailyDone, dayStreak, adWatchCount, adWatchDate, onWatchAd}){
  const T = dark?DARK:LIGHT;
  const [flash, setFlash] = useState(null); // {id, msg, color}

  const handleBuy = (item) => {
    if(gems < item.cost){ setFlash({id:item.id, msg:t("notEnoughGems"), color:RED}); setTimeout(()=>setFlash(null),1500); return; }
    onBuy(item);
    setFlash({id:item.id, msg:"Acheté !", color:GREEN});
    setTimeout(()=>setFlash(null),1200);
  };

  const owned = (id) => (inventory[id]||0) > 0;

  return(
    <div style={{position:"fixed",inset:0,zIndex:200,background:T.bg,display:"flex",flexDirection:"column",fontFamily:`"Syne",sans-serif`,color:T.text,overflow:"hidden",animation:"slideUp 0.3s ease"}}>
      {/* Header */}
      <div style={{padding:"14px 16px 0",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
        <button onClick={onClose} style={{background:"none",border:"none",color:T.sub,fontSize:22,cursor:"pointer",padding:"4px 8px",fontFamily:"Space Mono,monospace",WebkitTapHighlightColor:"transparent"}}>‹</button>
        <div style={{flex:1}}>
          <div style={{fontSize:15,fontWeight:800}}>{t("shop")}</div>
          <div style={{fontSize:10,color:T.sub}}>Dépense tes gemmes en bonus</div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6,background:`${GOLD}18`,border:`1px solid ${GOLD}44`,borderRadius:99,padding:"6px 14px"}}>
          <span style={{fontSize:16}}>🔷</span>
          <span style={{fontFamily:"Space Mono,monospace",fontSize:15,fontWeight:800,color:GOLD}}>{gems}</span>
        </div>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:"12px 16px 32px",display:"flex",flexDirection:"column",gap:10}}>

        {/* Inventaire actif */}
        {Object.entries(inventory).filter(([,v])=>v>0).length>0&&(
          <div style={{background:T.surf,border:`1px solid ${GREEN}44`,borderRadius:16,padding:"12px 14px"}}>
            <div style={{fontSize:9,color:GREEN,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:8}}>Bonus actifs</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
              {SHOP_ITEMS.filter(i=>(inventory[i.id]||0)>0).map(i=>(
                <div key={i.id} style={{display:"flex",alignItems:"center",gap:5,background:`${i.color}15`,border:`1px solid ${i.color}44`,borderRadius:99,padding:"4px 10px"}}>
                  <span style={{fontSize:13}}>{i.icon}</span>
                  <span style={{fontSize:11,fontWeight:700,color:i.color}}>{i.label}</span>
                  {inventory[i.id]>1&&<span style={{fontSize:10,fontFamily:"Space Mono,monospace",color:i.color}}>×{inventory[i.id]}</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sources de gemmes */}
        <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"12px 14px"}}>
          <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:8}}>Comment gagner des gemmes 🔷</div>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {(()=>{
              const today=new Date().toISOString().slice(0,10);
              const adsToday=adWatchDate===today?adWatchCount:0;
              const adsLeft=ADS_PER_DAY-adsToday;
              return [
                {icon:"🎯", label:`${t("dailyGoalShop")} (${Math.min(dailyDone,20)}/20)`, reward:`+${GEMS_DAILY}`, done:dailyDone>=20, color:BLUE},
                {icon:"🎁", label:"Connexion quotidienne", reward:`+${GEMS_LOGIN}`, done:true, color:GREEN},
                {icon:"⚔", label:`Défi du jour complété`, reward:`+${GEMS_DAILY_CHALLENGE} par défi`, done:completedThisWeek>0, color:PURPLE},
              ].map(r=>(
                <div key={r.label} style={{display:"flex",alignItems:"center",gap:10,padding:"6px 0",borderBottom:`1px solid ${T.border}`}}>
                  <span style={{fontSize:16,width:24,textAlign:"center"}}>{r.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{fontSize:11,color:r.done?r.color:T.text,fontWeight:r.done?700:400}}>{r.label}</div>
                  </div>
                  <span style={{fontFamily:"Space Mono,monospace",fontSize:11,fontWeight:700,color:r.color}}>{r.reward}</span>
                </div>
              ));
            })()}
            {/* Rewarded ad row */}
            {(()=>{
              const today=new Date().toISOString().slice(0,10);
              const adsToday=adWatchDate===today?adWatchCount:0;
              const adsLeft=ADS_PER_DAY-adsToday;
              const canWatch=adsLeft>0;
              return(
                <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 0 4px"}}>
                  <span style={{fontSize:16,width:24,textAlign:"center"}}>📺</span>
                  <div style={{flex:1}}>
                    <div style={{fontSize:11,color:canWatch?T.text:T.muted,fontWeight:canWatch?600:400}}>Regarder une publicité</div>
                    <div style={{fontSize:9,color:T.muted,marginTop:1}}>{canWatch?`${adsLeft} restante${adsLeft>1?"s":""} aujourd'hui`:"Reviens demain"}</div>
                  </div>
                  <button onClick={onWatchAd} disabled={!canWatch}
                    style={{display:"flex",alignItems:"center",gap:5,background:canWatch?`${GOLD}20`:`${T.surf3}`,border:`1px solid ${canWatch?GOLD+"55":T.border}`,borderRadius:10,padding:"6px 12px",cursor:canWatch?"pointer":"not-allowed",WebkitTapHighlightColor:"transparent",transition:"all 0.2s"}}>
                    <span style={{fontSize:12}}>🔷</span>
                    <span style={{fontFamily:"Space Mono,monospace",fontSize:12,fontWeight:800,color:canWatch?GOLD:T.muted}}>+{GEMS_AD}</span>
                  </button>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Articles */}
        <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginTop:4}}>Articles disponibles</div>
        {SHOP_ITEMS.map(item=>{
          const canAfford = gems >= item.cost;
          const isFlashing = flash?.id === item.id;
          return(
            <div key={item.id} style={{background:T.surf,border:`1.5px solid ${isFlashing?(flash.color==="green"?GREEN:flash.color):owned(item.id)?item.color+"44":T.border}`,borderRadius:16,padding:"14px 16px",display:"flex",alignItems:"center",gap:12,transition:"border-color 0.2s"}}>
              <div style={{width:44,height:44,borderRadius:14,background:`${item.color}18`,border:`1.5px solid ${item.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>
                {item.icon}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,fontWeight:800,color:item.color,marginBottom:2}}>{item.label}</div>
                <div style={{fontSize:11,color:T.sub,lineHeight:1.5}}>{item.desc}</div>
                {isFlashing&&<div style={{fontSize:11,fontWeight:700,color:flash.color,marginTop:3}}>{flash.msg}</div>}
              </div>
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4,flexShrink:0}}>
                <button
                  onClick={()=>handleBuy(item)}
                  style={{background:canAfford?item.color:`${item.color}33`,border:"none",borderRadius:10,padding:"7px 12px",fontSize:12,fontWeight:800,color:canAfford?"#000":"rgba(255,255,255,0.3)",cursor:canAfford?"pointer":"not-allowed",fontFamily:`"Syne",sans-serif`,WebkitTapHighlightColor:"transparent",display:"flex",alignItems:"center",gap:4,transition:"all 0.15s"}}>
                  <span style={{fontSize:13}}>🔷</span>{item.cost}
                </button>
                {owned(item.id)&&<span style={{fontSize:9,color:item.color,fontWeight:700,fontFamily:"Space Mono,monospace"}}>EN STOCK ×{inventory[item.id]}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


function LangPicker({lang, changeLang, dark}){
  const T = dark?DARK:LIGHT;
  const [open, setOpen] = useState(false);
  const cur = LANG_OPTIONS.find(o=>o.code===lang)||LANG_OPTIONS[0];
  return(
    <div style={{position:"relative"}}>
      <button onClick={()=>setOpen(o=>!o)}
        style={{width:38,height:32,borderRadius:10,background:T.surf2,border:`1px solid ${T.border}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:16,WebkitTapHighlightColor:"transparent",gap:2}}>
        {cur.customFlag
          ? <img src={cur.customFlag} alt={cur.code} style={{width:20,height:20,borderRadius:3,objectFit:"cover"}}/>
          : <span>{cur.flag}</span>}
        <span style={{fontSize:8,color:T.muted}}>▾</span>
      </button>
      {open&&(
        <div style={{position:"absolute",top:38,right:0,background:T.surf,border:`1px solid ${T.border}`,borderRadius:12,overflow:"hidden",zIndex:50,boxShadow:"0 8px 24px rgba(0,0,0,0.3)",minWidth:56}}>
          {LANG_OPTIONS.map(o=>(
            <button key={o.code} onClick={()=>{changeLang(o.code);setOpen(false);}}
              style={{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"9px 14px",background:lang===o.code?`${BLUE}18`:"transparent",border:"none",cursor:"pointer",fontSize:15,WebkitTapHighlightColor:"transparent"}}>
              {o.customFlag
                ? <img src={o.customFlag} alt={o.code} style={{width:22,height:22,borderRadius:4,objectFit:"cover"}}/>
                : <span>{o.flag}</span>}
              <span style={{fontSize:10,fontWeight:700,color:lang===o.code?BLUE:T.sub,fontFamily:`"Syne",sans-serif`,textTransform:"uppercase"}}>{o.code}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}


// ─── LESSON SCREEN (Duolingo-style) ──────────────────────────────────────────
function LessonScreen({lesson, lang, dark, onComplete, onClose}){
  const T=dark?DARK:LIGHT;
  const [slide, setSlide]=useState(0);
  const [practiceMode, setPracticeMode]=useState(false);
  const [practiceQ, setPracticeQ]=useState(null);
  const [input, setInput]=useState("");
  const [result, setResult]=useState(null); // null | "ok" | "bad"
  const [practiceCount, setPracticeCount]=useState(0);
  const [practiceOk, setPracticeOk]=useState(0);
  const totalSlides=lesson.slides.length;
  const s=lesson.slides[slide];
  const sl=s[lang]||s.en;

  // Generate practice questions
  const getNextQ=()=>{
    const hist={displays:new Set(),answers:[],types:[]};
    return genQuestion(lesson.practiceElo, hist, lesson.type, {});
  };

  useEffect(()=>{
    if(practiceMode && !practiceQ) setPracticeQ(getNextQ());
  },[practiceMode]);

  const handlePracticeAnswer=()=>{
    if(!practiceQ||!input) return;
    const ok=parseInt(input,10)===practiceQ.answer;
    setResult(ok?"ok":"bad");
    setPracticeCount(c=>c+1);
    if(ok) setPracticeOk(c=>c+1);
    setTimeout(()=>{
      setResult(null); setInput("");
      if(practiceCount+1>=3){ onComplete(); return; }
      setPracticeQ(getNextQ());
    }, ok?600:1200);
  };

  const numKey={height:56,borderRadius:12,border:`1px solid ${T.border}`,background:T.surf,
    color:T.text,fontSize:20,fontWeight:700,fontFamily:`"Space Mono",monospace`,cursor:"pointer",
    display:"flex",alignItems:"center",justifyContent:"center",WebkitTapHighlightColor:"transparent"};

  return(
    <div style={{position:"fixed",inset:0,zIndex:200,background:T.bg,display:"flex",flexDirection:"column",fontFamily:`"Syne",sans-serif`,color:T.text,animation:"fadeIn 0.3s ease"}}>
      {/* Header */}
      <div style={{display:"flex",alignItems:"center",padding:"14px 16px 0",gap:10,flexShrink:0}}>
        <button onClick={onClose} style={{background:"none",border:"none",color:T.sub,fontSize:22,cursor:"pointer",padding:"4px",WebkitTapHighlightColor:"transparent"}}>✕</button>
        <div style={{flex:1,height:6,background:T.surf3,borderRadius:99,overflow:"hidden"}}>
          <div style={{height:"100%",background:lesson.color,borderRadius:99,
            width: practiceMode ? `${((practiceCount/3)*100)}%` : `${((slide/totalSlides)*100)}%`,
            transition:"width 0.4s ease"}}/>
        </div>
        <span style={{fontSize:11,color:T.sub,fontFamily:`"Space Mono",monospace`,minWidth:36,textAlign:"right"}}>
          {practiceMode?`${practiceCount}/3`:`${slide+1}/${totalSlides}`}
        </span>
      </div>

      {!practiceMode?(
        /* ── Theory slides ── */
        <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px 28px"}}>
          {/* Icon */}
          <div style={{width:80,height:80,borderRadius:24,background:`${lesson.color}22`,border:`2px solid ${lesson.color}55`,
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,marginBottom:28,
            animation:"popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)"}}>
            {lesson.icon}
          </div>
          {/* Tip badge */}
          <div style={{background:`${lesson.color}18`,border:`1px solid ${lesson.color}44`,borderRadius:99,
            padding:"4px 14px",fontSize:10,fontWeight:700,color:lesson.color,marginBottom:16,fontFamily:`"Space Mono",monospace`,letterSpacing:0.5}}>
            {sl.tip}
          </div>
          {/* Title */}
          <div style={{fontSize:22,fontWeight:800,color:T.text,textAlign:"center",marginBottom:14,lineHeight:1.2}}>
            {sl.title}
          </div>
          {/* Body */}
          <div style={{fontSize:15,color:T.sub,textAlign:"center",lineHeight:1.7,maxWidth:300}}>
            {sl.body}
          </div>
        </div>
      ):(
        /* ── Practice mode ── */
        <div style={{flex:1,display:"flex",flexDirection:"column"}}>
          <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 20px",gap:12}}>
            <div style={{fontSize:10,color:lesson.color,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",fontFamily:`"Space Mono",monospace`}}>
              Pratique · {practiceCount+1}/3
            </div>
            <div style={{fontSize:52,fontWeight:700,fontFamily:`"Space Mono",monospace`,color:T.text,letterSpacing:-2,
              animation:result==="bad"?"shake 0.3s ease":"none"}}>
              {practiceQ?.display} =
            </div>
            <div style={{fontSize:44,fontWeight:800,fontFamily:`"Space Mono",monospace`,
              color:result==="ok"?GREEN:result==="bad"?RED:input?T.text:T.muted}}>
              {input||"?"}
            </div>
            {result==="bad"&&practiceQ&&(
              <div style={{background:T.surf2,border:`1px solid ${GREEN}33`,borderRadius:10,padding:"8px 14px",textAlign:"center"}}>
                <span style={{fontSize:13,color:T.sub}}>→ </span>
                <span style={{fontSize:16,fontWeight:800,color:GREEN,fontFamily:`"Space Mono",monospace`}}>{practiceQ.answer}</span>
              </div>
            )}
          </div>
          {/* Numpad */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,padding:"6px 14px 20px",flexShrink:0}}>
            {[7,8,9,4,5,6,1,2,3].map(n=>(
              <button key={n} style={numKey} onClick={()=>setInput(v=>v.length<6?v+String(n):v)}>{n}</button>
            ))}
            <button style={{...numKey,fontSize:16,color:T.sub}} onClick={()=>setInput(v=>v.slice(0,-1))}>⌫</button>
            <button style={numKey} onClick={()=>setInput(v=>v.length<6?v+"0":v)}>0</button>
            <button onClick={handlePracticeAnswer} style={{...numKey,background:input?lesson.color:T.surf,
              color:input?"#fff":T.muted,border:"none",fontSize:22}}>✓</button>
          </div>
        </div>
      )}

      {/* Bottom CTA (theory mode only) */}
      {!practiceMode&&(
        <div style={{padding:"0 20px 40px",flexShrink:0}}>
          <button
            onClick={()=>{ if(slide<totalSlides-1){setSlide(s=>s+1);} else {setPracticeMode(true);} }}
            style={{width:"100%",background:lesson.color,color:"#fff",border:"none",borderRadius:16,
              padding:"18px",fontSize:16,fontWeight:800,cursor:"pointer",fontFamily:`"Syne",sans-serif`,
              boxShadow:`0 6px 24px ${lesson.color}55`,WebkitTapHighlightColor:"transparent"}}>
            {slide<totalSlides-1?"Suivant →":"Commencer la pratique ✦"}
          </button>
        </div>
      )}
    </div>
  );
}

// ─── DAILY QUESTION SCREEN (Wordle-mode) ──────────────────────────────────────
function DailyQuestionScreen({dark, lang, onClose, onDone, alreadyDone, result: existingResult}){
  const T=dark?DARK:LIGHT;
  const today=todayKey();
  const dq=getDailyQuestion(today);
  const [input, setInput]=useState("");
  const [submitted, setSubmitted]=useState(alreadyDone);
  const [localResult, setLocalResult]=useState(existingResult); // {ok, time, answer}
  const [startTime]=useState(Date.now());

  // No timer — daily question is untimed

  const numKey={height:58,borderRadius:12,border:`1px solid ${T.border}`,background:T.surf,
    color:T.text,fontSize:20,fontWeight:700,fontFamily:`"Space Mono",monospace`,cursor:"pointer",
    display:"flex",alignItems:"center",justifyContent:"center",WebkitTapHighlightColor:"transparent"};

  const handleSubmit=()=>{
    if(!input||submitted) return;
    const ok=parseInt(input,10)===dq.answer;
    const t=Math.floor((Date.now()-startTime)/1000);
    const r={ok,time:t,answer:dq.answer};
    setLocalResult(r); setSubmitted(true);
    onDone(r);
  };

  const shareText=localResult
    ? (lang==="fr"
        ? `EloMath — Question du jour 📅
${dq.display} = ${localResult.ok?"✅":"❌"}
${localResult.ok?`Résolu en ${localResult.time}s !`:`La réponse était ${localResult.answer}`}
https://elomath.app`
        : `EloMath — Daily Question 📅
${dq.display} = ${localResult.ok?"✅":"❌"}
${localResult.ok?`Solved in ${localResult.time}s!`:`The answer was ${localResult.answer}`}
https://elomath.app`)
    : "";

  return(
    <div style={{position:"fixed",inset:0,zIndex:200,background:T.bg,display:"flex",flexDirection:"column",fontFamily:`"Syne",sans-serif`,color:T.text,animation:"fadeIn 0.3s ease"}}>
      {/* Header */}
      <div style={{display:"flex",alignItems:"center",padding:"14px 16px 0",gap:10,flexShrink:0}}>
        <button onClick={onClose} style={{background:"none",border:"none",color:T.sub,fontSize:22,cursor:"pointer",padding:"4px",WebkitTapHighlightColor:"transparent"}}>✕</button>
        <div style={{flex:1}}>
          <div style={{fontSize:14,fontWeight:800,color:T.text}}>
            {lang==="fr"?"Question du jour":lang==="pt"?"Questão do dia":lang==="es"?"Pregunta del día":lang==="it"?"Domanda del giorno":"Daily Question"}
          </div>
          <div style={{fontSize:10,color:T.sub,fontFamily:`"Space Mono",monospace`}}>{today}</div>
        </div>
        <div style={{fontFamily:`"Space Mono",monospace`,fontSize:11,fontWeight:700,color:PURPLE,background:`${PURPLE}15`,border:`1px solid ${PURPLE}33`,borderRadius:99,padding:"3px 10px"}}>∞</div>
      </div>

      {!submitted?(
        <div style={{flex:1,display:"flex",flexDirection:"column"}}>
          <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 20px",gap:14}}>
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
              <div style={{fontSize:10,color:PURPLE,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",fontFamily:`"Space Mono",monospace`}}>
                {lang==="fr"?"1 question · 1 chance":lang==="pt"?"1 questão · 1 chance":lang==="es"?"1 pregunta · 1 oportunidad":lang==="it"?"1 domanda · 1 chance":"1 question · 1 chance"}
              </div>
              <div style={{display:"flex",gap:6}}>
                <span style={{fontSize:9,color:T.muted,background:T.surf2,borderRadius:99,padding:"2px 8px",fontFamily:`"Space Mono",monospace`}}>∞ {lang==="fr"?"sans limite de temps":lang==="pt"?"sem limite de tempo":lang==="es"?"sin límite de tiempo":"no time limit"}</span>
                <span style={{fontSize:9,color:RED,background:`${RED}15`,border:`1px solid ${RED}33`,borderRadius:99,padding:"2px 8px",fontFamily:`"Space Mono",monospace`,fontWeight:700}}>{lang==="fr"?"NIVEAU EXPERT":"EXPERT LEVEL"}</span>
              </div>
            </div>
            <div style={{fontSize:dq.display.length>12?36:dq.display.length>8?44:54,fontWeight:700,fontFamily:`"Space Mono",monospace`,color:T.text,letterSpacing:-1,textAlign:"center",lineHeight:1.2}}>
              {dq.display} =
            </div>
            <div style={{fontSize:48,fontWeight:800,fontFamily:`"Space Mono",monospace`,color:input?T.text:T.muted,letterSpacing:-1}}>
              {input||"?"}
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,padding:"6px 14px 28px",flexShrink:0}}>
            {[7,8,9,4,5,6,1,2,3].map(n=>(
              <button key={n} style={numKey} onClick={()=>setInput(v=>v.length<7?v+String(n):v)}>{n}</button>
            ))}
            <button style={{...numKey,fontSize:16,color:T.sub}} onClick={()=>setInput(v=>v.slice(0,-1))}>⌫</button>
            <button style={numKey} onClick={()=>setInput(v=>v.length<7?v+"0":v)}>0</button>
            <button onClick={handleSubmit} style={{...numKey,background:input?PURPLE:T.surf,
              color:input?"#fff":T.muted,border:"none",fontSize:22}}>✓</button>
          </div>
        </div>
      ):(
        /* ── Result screen ── */
        <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px 28px",gap:20}}>
          <div style={{fontSize:64}}>{localResult?.ok?"🎉":"😅"}</div>
          <div style={{fontSize:28,fontWeight:800,color:localResult?.ok?GREEN:RED,textAlign:"center"}}>
            {localResult?.ok
              ? (lang==="fr"?"Bravo !":lang==="pt"?"Parabéns!":lang==="es"?"¡Bravo!":lang==="it"?"Bravo!":"Great job!")
              : (lang==="fr"?"Presque !":lang==="pt"?"Quase!":lang==="es"?"¡Casi!":lang==="it"?"Quasi!":"Almost!")}
          </div>
          <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"16px 20px",width:"100%",maxWidth:300}}>
            <div style={{fontSize:13,color:T.sub,marginBottom:8,textAlign:"center",fontFamily:`"Space Mono",monospace`}}>{dq.display}</div>
            <div style={{fontSize:36,fontWeight:800,color:GREEN,textAlign:"center",fontFamily:`"Space Mono",monospace`}}>{dq.answer}</div>
            {localResult?.ok&&<div style={{fontSize:11,color:T.muted,textAlign:"center",marginTop:6,fontFamily:`"Space Mono",monospace`}}>
              {lang==="fr"?`Résolu en ${localResult.time}s`:`Solved in ${localResult.time}s`}
            </div>}
          </div>
          {/* Steps */}
          {dq.steps&&dq.steps.length>1&&(
            <div style={{background:T.surf2,border:`1px solid ${GREEN}33`,borderRadius:12,padding:"10px 14px",width:"100%",maxWidth:300}}>
              <div style={{fontSize:9,color:GREEN,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:8}}>{lang==="fr"?"Étapes":"Steps"}</div>
              {dq.steps.map((s,i)=>(
                <div key={i} style={{fontSize:12,fontFamily:`"Space Mono",monospace`,color:i===dq.steps.length-1?GREEN:T.sub,fontWeight:i===dq.steps.length-1?700:400,marginBottom:i<dq.steps.length-1?4:0}}>
                  {i+1}. {s}
                </div>
              ))}
            </div>
          )}
          {/* Share button */}
          <button
            onClick={()=>{ if(navigator.share){navigator.share({text:shareText}).catch(()=>{});} else if(navigator.clipboard){navigator.clipboard.writeText(shareText);} }}
            style={{display:"flex",alignItems:"center",gap:8,background:PURPLE,color:"#fff",border:"none",borderRadius:14,
              padding:"13px 24px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:`"Syne",sans-serif`,WebkitTapHighlightColor:"transparent"}}>
            <span>🔗</span>
            {lang==="fr"?"Partager mon score":lang==="pt"?"Compartilhar pontuação":lang==="es"?"Compartir puntuación":"Share my score"}
          </button>
          <div style={{fontSize:11,color:T.muted,textAlign:"center"}}>
            {lang==="fr"?"Reviens demain pour une nouvelle question 📅":
             lang==="pt"?"Volte amanhã para uma nova questão 📅":
             lang==="es"?"Vuelve mañana para una nueva pregunta 📅":
             lang==="it"?"Torna domani per una nuova domanda 📅":
             "Come back tomorrow for a new question 📅"}
          </div>
        </div>
      )}
    </div>
  );
}

function App(){
  // ── thème : suit le système si jamais défini manuellement ────────
  const prefersDark = typeof window!=="undefined"
    ? window.matchMedia("(prefers-color-scheme: dark)").matches
    : true;
  const [dark,        setDark]        = useState(prefersDark);
  const [lang,        setLangState]   = useState(()=>{ const s=loadLS(); return s?.lang||LANG_DEFAULT; });
  // Reactive translator — re-derives on every render when lang changes
  const _T18r = I18N[lang] || I18N.en;
  const t = (key) => _T18r[key] ?? key;
  const changeLang = (l) => { setLangState(l); setAppLang(l); };
  const T = dark?DARK:LIGHT;

  // persistent
  const [elo,         setElo]         = useState(ELO_START);
  const [eloHist,     setEloHist]     = useState([ELO_START]);
  const [bestElo,     setBestElo]     = useState(ELO_START);
  const [totalAllTime,setTotalAllTime]= useState(0);
  const [bestAll,     setBestAll]     = useState(0);
  const [dayStreak,   setDayStreak]   = useState(1);
  const [lastPlayDate,setLastPlayDate]= useState(null);
  const [dailyDone,   setDailyDone]   = useState(0);
  const [dailyDate,   setDailyDate]   = useState(null);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [seenTypes,   setSeenTypes]   = useState(new Set());
  const seenTypesRef  = useRef(new Set()); // ref pour éviter closure périmée dans nextQ
  const [muted,       setMuted]       = useState(false); // types de questions déjà rencontrés

  // screens
  const [screen,      setScreen]      = useState("home");
  const [screenAnim,  setScreenAnim]  = useState(""); // "slideInRight"|"slideInLeft"|"fadeIn"

  // navigation avec transition
  const navigateTo  = useCallback((next, dir)=>{
    const anim = dir==="right" ? "slideInRight"
               : dir==="left"  ? "slideInLeft"
               : "fadeIn";
    setScreen(next);
    setScreenAnim(anim);
    setTimeout(()=>setScreenAnim(""), 350);
  },[]);

  // game
  const [ranked,      setRanked]      = useState(true);
  const [drillType,   setDrillType]   = useState(null);
  const [q,           setQ]           = useState(null);
  const [input,       setInput]       = useState("");
  const [timer,       setTimer]       = useState(0);
  const [tLimit,      setTLimit]      = useState(30);
  const [streak,      setStreak]      = useState(0);
  const [bestStreak,  setBestStreak]  = useState(0);
  const [flash,       setFlash]       = useState(null);
  const [shake,       setShake]       = useState(false);
  const [lastDelta,   setLastDelta]   = useState(null);
  const [sessionQ,    setSessionQ]    = useState(0);
  const [sessionOk,   setSessionOk]   = useState(0);
  const [sessStart,   setSessStart]   = useState(null);
  const [sessEloStart,setSessEloStart]= useState(ELO_START);
  const [sessEloHist, setSessEloHist] = useState([]);
  const [fastestQ,    setFastestQ]    = useState(null);
  const [qHistory,    setQHistory]    = useState([]); // persisted — 10 dernières
  const [recentResults,setRecentResults]= useState([]); // rolling 50 — non persisté
  const [sessTypeStats,setSessTypeStats]=useState({}); // {type:{ok,total}} pour analyse faiblesses
  const [allTypeStats, setAllTypeStats] = useState({});
  // défis hebdomadaires
  const [dailyChallProg, setDailyChallProg] = useState({questions_ranked:0, best_streak:0, elo_gain:0});
  const [dailyChallKey,      setDailyChallKey]      = useState("");
  const [dailyStartElo, setDailyStartElo] = useState(null);
  // calendrier — on stocke l'Elo par jour
  const [eloByDay, setEloByDay] = useState({});
  // fiche méthode
  const [showMethod, setShowMethod] = useState(null); // typeGroup string // persisté — stats cumulées par type
  const [activeDates, setActiveDates] = useState(new Set()); // jours joués ce mois
  // ticker pour countdown bonus
  const [bonusTick, setBonusTick] = useState(0);

  // boutique
  const [gems,             setGems]             = useState(0);
  const [inventory,        setInventory]        = useState({});
  const [showShop,         setShowShop]         = useState(false);
  const [activeBonus,      setActiveBonus]      = useState({});
  const [gemsClaimedDaily, setGemsClaimedDaily] = useState(null);
  const [gemsClaimedWeekly,setGemsClaimedWeekly]= useState("");
  const [dailyGemsGiven,  setDailyGemsGiven]  = useState(0);
  const [adWatchCount,    setAdWatchCount]    = useState(0);
  const [adWatchDate,     setAdWatchDate]     = useState("");

  // lessons
  const [showLesson,     setShowLesson]    = useState(null);  // lesson object
  const [completedLessons, setCompletedLessons] = useState(new Set());
  // daily question (Wordle mode)
  const [showDailyQ,     setShowDailyQ]    = useState(false);
  const [dailyQDone,     setDailyQDone]    = useState(false);  // completed today
  const [dailyQDate,     setDailyQDate]    = useState("");
  const [dailyQInput,    setDailyQInput]   = useState("");
  const [dailyQResult,   setDailyQResult]  = useState(null);  // {ok, time}
  const [dailyQTime,     setDailyQTime]    = useState(0);
  const [dailyQTimerRef] = useState({start:0, raf:null});
  // notifications
  const [notifGranted,   setNotifGranted]  = useState(false);
  const [showNotifBanner,setShowNotifBanner]= useState(false);

  // overlays
  const [gemToast,    setGemToast]    = useState(null); // {amount, reason}
  const [rankUpData,  setRankUpData]  = useState(null);
  const [recap,       setRecap]       = useState(null);
  const [prevRankIdx, setPrevRankIdx] = useState(0);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [newTypeHint, setNewTypeHint] = useState(null);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const [revisionQueue, setRevisionQueue] = useState([]); // questions ratées à réviser

  // show onboarding on first launch (after LS loaded)
  const lsLoadedRef = useRef(false);

  const timerRef   = useRef(null);
  const historyRef = useRef({ displays: new Set(), answers: [], types: [] }); // anti-redondance

  // ── localStorage load ────────────────────────────────────────────
  useEffect(()=>{
    const s=loadLS();
    // Dismiss splash — works for both first launch and returning users
    requestAnimationFrame(()=>{
      const splash=document.getElementById('splash');
      if(splash){ splash.classList.add('hidden'); setTimeout(()=>splash.remove(),500); }
    });
    if(!s){ setShowOnboarding(true); return; }
    if(s.elo)              setElo(clamp(s.elo,ELO_MIN,ELO_MAX));
    if(s.eloHist)          setEloHist(s.eloHist.slice(-100));
    if(s.bestElo)          setBestElo(clamp(s.bestElo,ELO_MIN,ELO_MAX));
    if(s.totalAllTime)     setTotalAllTime(s.totalAllTime);
    if(s.bestAll)          setBestAll(s.bestAll);
    if(s.dayStreak)        setDayStreak(s.dayStreak);
    if(s.lastPlayDate)     setLastPlayDate(s.lastPlayDate);
    if(s.dailyDone!=null)  setDailyDone(s.dailyDone);
    if(s.dailyDate)        setDailyDate(s.dailyDate);
    if(s.dark!=null)       setDark(s.dark);
    if(s.qHistory)         setQHistory(s.qHistory.slice(0,10));
    if(s.onboardingDone)   setOnboardingDone(true);
    else                   setShowOnboarding(true);
    if(s.seenTypes){
      const st=new Set(s.seenTypes);
      setSeenTypes(st);
      seenTypesRef.current=st;
    }
    if(s.allTypeStats)    setAllTypeStats(s.allTypeStats);
    // défis hebdo — reset si nouvelle semaine
    const today3=todayKey();
    if(s.dailyChallKey===today3 && s.dailyChallProg){
      setDailyChallProg(s.dailyChallProg);
    } else {
      setDailyChallProg({});
      setDailyGemsGiven(0);
    }
    setDailyChallKey(today3);
    if(s.dailyStartElo!=null) setDailyStartElo(s.dailyStartElo);
    else setDailyStartElo(s.elo||ELO_START);
    // calendrier
    if(s.eloByDay) setEloByDay(s.eloByDay);
    if(s.activeDates) setActiveDates(new Set(s.activeDates));
    if(s.muted!=null)        setMuted(s.muted);
    setGems(s.gems!=null ? s.gems : 0);
    if(s.inventory)          setInventory(s.inventory);
    if(s.gemsClaimedDaily)   setGemsClaimedDaily(s.gemsClaimedDaily);
    if(s.gemsClaimedWeekly)  setGemsClaimedWeekly(s.gemsClaimedWeekly);
    if(s.dailyGemsGiven!=null)  setDailyGemsGiven(s.dailyGemsGiven);
    if(s.adWatchCount!=null)   setAdWatchCount(s.adWatchCount);
    if(s.adWatchDate)          setAdWatchDate(s.adWatchDate);
    if(s.activeBonus){
      // purger les bonus expirés au rechargement
      const ab=s.activeBonus; const now=Date.now();
      const cleaned={};
      if(ab.time_inf  && ab.time_inf_until  > now){ cleaned.time_inf=true;  cleaned.time_inf_until=ab.time_inf_until; }
      if(ab.time_plus && ab.time_plus_until > now){ cleaned.time_plus=true; cleaned.time_plus_until=ab.time_plus_until; }
      if(ab.shield    && ab.shield_until    > now){ cleaned.shield=true;    cleaned.shield_until=ab.shield_until; }
      if(ab.elo_boost && ab.elo_boost_until > now){ cleaned.elo_boost=true; cleaned.elo_boost_until=ab.elo_boost_until; }
      setActiveBonus(cleaned);
    }
    if(s.completedLessons) setCompletedLessons(new Set(s.completedLessons));
    if(s.dailyQDate)       setDailyQDate(s.dailyQDate);
    if(s.dailyQDone!=null) setDailyQDone(s.dailyQDone);
    if(s.dailyQResult)     setDailyQResult(s.dailyQResult);
    if(s.notifGranted!=null) setNotifGranted(s.notifGranted);
    lsLoadedRef.current = true;
  },[]);

  // ── localStorage save ────────────────────────────────────────────
  useEffect(()=>{
    saveLS({elo,eloHist,bestElo,totalAllTime,bestAll,dayStreak,lastPlayDate,dailyDone,dailyDate,dark,lang,qHistory,onboardingDone,seenTypes:[...seenTypes],muted,allTypeStats,dailyChallProg,dailyChallKey,dailyStartElo,eloByDay,activeDates:[...activeDates],gems,inventory,gemsClaimedDaily,gemsClaimedWeekly,dailyGemsGiven,activeBonus,adWatchCount,adWatchDate,completedLessons:[...completedLessons],dailyQDate,dailyQDone,dailyQResult,notifGranted});
  },[elo,eloHist,bestElo,totalAllTime,bestAll,dayStreak,lastPlayDate,dailyDone,dailyDate,dark,lang,qHistory,onboardingDone,seenTypes,muted,allTypeStats,dailyChallProg,dailyChallKey,dailyStartElo,eloByDay,activeDates,gems,inventory,gemsClaimedDaily,gemsClaimedWeekly,dailyGemsGiven,activeBonus,adWatchCount,adWatchDate]);

  // ── reset daily if new day ───────────────────────────────────────
  useEffect(()=>{
    const today=todayKey();
    if(dailyDate!==today){setDailyDone(0);setDailyDate(today);}
    if(dailyQDate!==today){setDailyQDone(false);setDailyQResult(null);setDailyQDate(today);}
  },[]);

  // ── Notifications push (Web Push API) ──────────────────────────
  useEffect(()=>{
    // Show the in-app banner after 3 days of streak if permission not yet asked
    if(dayStreak>=3 && !notifGranted && "Notification" in window && Notification.permission==="default"){
      setShowNotifBanner(true);
    }
    if(Notification.permission==="granted") setNotifGranted(true);
  },[dayStreak]);

  const requestNotifPermission = async () => {
    if(!("Notification" in window)) return;
    const perm = await Notification.requestPermission();
    setNotifGranted(perm==="granted");
    setShowNotifBanner(false);
    if(perm==="granted") scheduleNotif();
  };

  const scheduleNotif = () => {
    // Schedule a notification for tomorrow at 18:00
    if(!("Notification" in window) || Notification.permission!=="granted") return;
    const now=new Date();
    const tomorrow=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,18,0,0);
    const delay=tomorrow.getTime()-now.getTime();
    setTimeout(()=>{
      new Notification("EloMath 🧠",{
        body: lang==="fr"?"Ta série t'attend ! Joue aujourd'hui pour la garder 🔥":
              lang==="pt"?"Sua sequência está te esperando! Jogue hoje para mantê-la 🔥":
              lang==="es"?"¡Tu racha te espera! Juega hoy para mantenerla 🔥":
              lang==="it"?"La tua serie ti aspetta! Gioca oggi per mantenerla 🔥":
              "Your streak is waiting! Play today to keep it 🔥",
        icon:"icon-192.png",
        badge:"icon-192.png",
      });
    }, Math.min(delay, 2147483647));
  };

  // ── ticker 1s pour countdown bonus ─────────────────────────────
  useEffect(()=>{
    const anyActive=activeBonus.time_inf||activeBonus.time_plus||activeBonus.shield||activeBonus.elo_boost;
    if(!anyActive) return;
    const id=setInterval(()=>setBonusTick(t=>t+1),1000);
    return()=>clearInterval(id);
  },[activeBonus]);

  // ── gains de gemmes automatiques ────────────────────────────────
  // Objectif quotidien
  useEffect(()=>{
    const today=todayKey();
    if(dailyDone>=DAILY_GOAL && gemsClaimedDaily!==today){
      setGemsClaimedDaily(today);
      showGemReward(GEMS_DAILY, t("dailyGoalLabel")+"!");
    }
  },[dailyDone,gemsClaimedDaily]);

  // Streak 7 jours (une fois par tranche de 7)
  useEffect(()=>{
    const wk=todayKey();
    if(dayStreak>=7 && gemsClaimedWeekly!==wk+"_streak"){
      setGemsClaimedWeekly(wk+"_streak");
      showGemReward(GEMS_LOGIN, "Bonus connexion 🎁");
    }
  },[dayStreak,gemsClaimedWeekly]);

  // Défis du jour — gems selon le tier bronze/argent/or
  useEffect(()=>{
    const challenges=getDailyChallenges(dailyChallKey);
    let totalEarned=0;
    challenges.forEach(ch=>{ if((dailyChallProg[ch.type]||0)>=ch.target) totalEarned+=GEMS_TIER[ch.tier]||GEMS_DAILY_CHALLENGE; });
    if(totalEarned>dailyGemsGiven){
      const earned=totalEarned-dailyGemsGiven;
      setDailyGemsGiven(totalEarned);
      showGemReward(earned, "Défi accompli !");
    }
  },[dailyChallProg,dailyGemsGiven,elo]);

  // ── pause timer on tab hide ──────────────────────────────────────
  useEffect(()=>{
    const h=()=>{if(document.hidden){ cancelAnimationFrame(rafRef.current); timerStartRef.current=null; }};
    document.addEventListener("visibilitychange",h);
    return()=>document.removeEventListener("visibilitychange",h);
  },[]);

  // ── derived ──────────────────────────────────────────────────────
  const rank       = getRank(elo);
  const nextRank   = getNextRank(elo);
  const prog       = rankProgress(elo);
  const streakTier = getStreakTier(streak);
  const personality= getPersonality(elo);
  const tPct       = tLimit>0?(timer/tLimit)*100:0;
  const timerCol   = timer<=Math.ceil(tLimit*0.25)?RED:timer<=Math.ceil(tLimit*0.5)?GOLD:GREEN;
  const accuracy   = sessionQ>0?Math.round((sessionOk/sessionQ)*100):0;
  const dailyPct   = Math.min(1,dailyDone/DAILY_GOAL);

  // ── helper toast gemmes ──────────────────────────────────────────
  const showGemReward=(amount,reason)=>{
    setGems(g=>g+amount);
    setGemToast({amount,reason});
    setTimeout(()=>setGemToast(null),2500);
  };

  // ── day streak update ────────────────────────────────────────────
  const updateDayStreak=useCallback(()=>{
    const today=todayKey();
    const yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);
    if(lastPlayDate===today)return;
    setLastPlayDate(today);
    setDayStreak(d=>lastPlayDate===yesterday?d+1:1);
  },[lastPlayDate]);

  // ── next question ────────────────────────────────────────────────
  const _TH=T18.typeHints||I18N.fr.typeHints;
  const TYPE_HINTS={
    mul:{icon:"×", title:T18.types.mul, ..._TH.mul},
    div:{icon:"÷", title:T18.types.div, ..._TH.div},
    pct:{icon:"%",  title:T18.types.pct, ..._TH.pct},
    expr:{icon:"∑", title:T18.types.expr, ..._TH.expr},
    sq:{icon:"²",   title:T18.types.sq, ..._TH.sq},
    cb:{icon:"³",   title:T18.types.cb, ..._TH.cb},
  };

  const nextQ=useCallback((currentElo)=>{
    let tl=getTimeLimit(currentElo);
    const nqNow=Date.now();
    if(activeBonus.time_inf  && activeBonus.time_inf_until  > nqNow) tl=9999;
    else if(activeBonus.time_plus && activeBonus.time_plus_until > nqNow) tl=tl+10;
    const newQ=genQuestion(currentElo, historyRef.current, drillTypeRef.current, sessTypeStatsRef.current);
    setQ(newQ);
    setInput(""); setTimer(tl); setTLimit(tl);
    // détection nouveau type — utilise ref pour éviter closure périmée
    const qt=newQ.qtype;
    if(qt && TYPE_HINTS[qt] && !seenTypesRef.current.has(qt)){
      seenTypesRef.current = new Set([...seenTypesRef.current, qt]);
      setSeenTypes(new Set(seenTypesRef.current));
      sound("newtype");
      setNewTypeHint({...TYPE_HINTS[qt], type:qt});
      setTimeout(()=>setNewTypeHint(null), 3500);
    }
  },[activeBonus]);

  // ── start game ───────────────────────────────────────────────────
  const startGame=useCallback((isRanked, drType=null)=>{
    historyRef.current = { displays: new Set(), answers: [], types: [] };
    sessTypeStatsRef.current = {};
    setRanked(isRanked);
    setDrillType(drType);
    drillTypeRef.current=drType;
    setStreak(0); setBestStreak(0);
    setSessionQ(0); setSessionOk(0);
    setSessStart(Date.now()); setSessEloStart(elo); setSessEloHist([elo]);
    setFastestQ(null); setFlash(null); setSessTypeStats({});
    setPrevRankIdx(RANKS.findIndex(r=>r.label===getRank(elo).label));
    if(dailyStartElo===null) setDailyStartElo(elo);
    updateDayStreak();
    // les bonus restent en inventaire, activables à la demande en jeu
    setActiveBonus({});
    nextQ(elo);
    navigateTo("game","right");
  },[elo,nextQ,updateDayStreak]);

  // ── handle answer ────────────────────────────────────────────────
  const handleAnswer=useCallback((ans,isTimeout=false)=>{
    if(flash)return;
    cancelAnimationFrame(rafRef.current);
    timerStartRef.current = null;
    const rawInput=String(ans).replace(/[^0-9]/g,"");
    const ok=!isTimeout&&rawInput.length>0&&parseInt(rawInput,10)===q.answer;
    let newElo=elo,delta=0;
    const haNow=Date.now();
    const boostOk  = activeBonus.elo_boost && activeBonus.elo_boost_until > haNow;
    const shieldOk = activeBonus.shield    && activeBonus.shield_until    > haNow;
    if(ranked){
      if(ok){
        const sessMin=sessStart?Math.floor((Date.now()-sessStart)/60000):0;
        delta=calcEloGain(elo,timer,tLimit,streak,sessMin);
        if(boostOk) delta=Math.round(delta*2);
        newElo=clamp(elo+delta,ELO_MIN,ELO_MAX);
        if(boostOk) setActiveBonus(b=>({...b,elo_boost:false,elo_boost_until:0}));
      } else if(!ok && shieldOk){
        delta=0; newElo=elo;
        setActiveBonus(b=>({...b,shield:false,shield_until:0}));
      } else {
        delta=calcEloLoss(elo,isTimeout);newElo=clamp(elo-delta,ELO_MIN,ELO_MAX);
      }
      setElo(newElo);
      setEloHist(h=>[...h.slice(-99),newElo]);
      setSessEloHist(h=>[...h,newElo]);
      setBestElo(b=>Math.max(b,newElo));
    }
    const newStreak=ok?streak+1:0;
    const newBest=Math.max(bestStreak,newStreak);
    setStreak(newStreak); setBestStreak(newBest);
    setSessionQ(n=>n+1); if(ok)setSessionOk(n=>n+1);
    setTotalAllTime(n=>n+1); setBestAll(b=>Math.max(b,newStreak));
    setDailyDone(d=>d+1);
    if(ok){const rt=tLimit-timer;setFastestQ(prev=>(!prev||rt<prev.time)?{display:q.display,answer:q.answer,time:rt}:prev);}
    // historique des 10 dernières questions
    const given=isTimeout?"⏱":rawInput||"—";
    const rt2=tLimit-timer;
    const qtype = q.qtype||"add"; // type de la question courante
    setQHistory(h=>[{display:q.display,answer:q.answer,given,ok,time:rt2,ts:Date.now(),ranked,qtype},...h].slice(0,10));
    setRecentResults(r=>[ok,...r].slice(0,50));
    // tracking par type pour analyse faiblesses
    setSessTypeStats(prev=>{
      const s=prev[qtype]||{ok:0,total:0};
      const next={...prev,[qtype]:{ok:s.ok+(ok?1:0),total:s.total+1}};
      sessTypeStatsRef.current=next;
      return next;
    });
    // cumul all-time par type
    setAllTypeStats(prev=>{
      const s=prev[qtype]||{ok:0,total:0};
      return{...prev,[qtype]:{ok:s.ok+(ok?1:0),total:s.total+1}};
    });
    // défis hebdomadaires
    if(ranked){
      setDailyChallProg(prev=>{
        const next={...prev};
        next.questions_ranked=(prev.questions_ranked||0)+1;
        if(ok) next.correct_ranked=(prev.correct_ranked||0)+1;
        next.best_streak=Math.max(prev.best_streak||0, newStreak);
        // types spécifiques
        if(ok){
          const qt=q.qtype||"add";
          if(qt==="mul")  next.mul_ok=(prev.mul_ok||0)+1;
          if(qt==="div")  next.div_ok=(prev.div_ok||0)+1;
          if(qt==="pct")  next.pct_ok=(prev.pct_ok||0)+1;
          if(qt==="expr") next.expr_ok=(prev.expr_ok||0)+1;
          if(qt==="sq")   next.sq_ok=(prev.sq_ok||0)+1;
          // vitesse : réponse en moins de 5s
          if((tLimit-timer)<5) next.fast5s_ok=(prev.fast5s_ok||0)+1;
        }
        // elo_gain calculé depuis dailyStartElo — mis à jour dans endSession
        return next;
      });
    }
    // marquer le jour comme actif (calendrier + défi régularité)
    const todayStr=new Date().toISOString().slice(0,10);
    if(!activeDates.has(todayStr)){
      setActiveDates(prev=>new Set([...prev,todayStr]));
    }
    if(ranked){
      setLastDelta({val:delta,sign:ok?"+":"-"});
      const newRankIdx=RANKS.findIndex(r=>r.label===getRank(newElo).label);
      if(ok&&newRankIdx>prevRankIdx){setPrevRankIdx(newRankIdx);haptic("rank");sound("rank");setTimeout(()=>setRankUpData({rank:getRank(newElo),personality:getPersonality(newElo)}),400);}
      else{haptic(ok?"ok":"ko");sound(ok?"ok":"ko");}
    } else {haptic(ok?"ok":"ko");sound(isTimeout?"timeout":ok?"ok":"ko");}
    setFlash(isTimeout?"timeout":ok?"good":"bad");
    if(!ok)setShake(true);
    setTimeout(()=>{setFlash(null);setShake(false);nextQ(newElo);},(ok?380:700));
  },[flash,q,elo,timer,tLimit,streak,bestStreak,ranked,prevRankIdx,nextQ]);

  // ── timer (basé sur Date.now() pour éviter la dérive setInterval) ───────────
  const timerStartRef = useRef(null); // timestamp de début de la question courante
  const timerLimitRef = useRef(30);   // limite en secondes de la question courante
  const rafRef           = useRef(null);
  const drillTypeRef     = useRef(null);
  const sessTypeStatsRef = useRef({});
  const swipeTouchRef    = useRef({y0:0,x0:0,active:false}); // swipe gesture

  // Démarre / redémarre le timer à chaque nouvelle question
  useEffect(()=>{
    if(screen!=="game") return;
    cancelAnimationFrame(rafRef.current);
    timerStartRef.current = Date.now();
    timerLimitRef.current = tLimit;
    const tick = () => {
      if(!timerStartRef.current) return;
      const elapsed = (Date.now() - timerStartRef.current) / 1000;
      const remaining = Math.max(0, timerLimitRef.current - elapsed);
      setTimer(Math.ceil(remaining));
      if(remaining <= 0){
        timerStartRef.current = null;
        handleAnswer("", true);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[screen, q]);

  // Pause quand flash ou hint actif
  useEffect(()=>{
    if(flash || newTypeHint){
      cancelAnimationFrame(rafRef.current);
      timerStartRef.current = null;
    }
  },[flash, newTypeHint]);

  // ── keyboard ─────────────────────────────────────────────────────
  useEffect(()=>{
    if(screen!=="game")return;
    const h=e=>{
      if(e.key>="0"&&e.key<="9")setInput(v=>v.length<7?v+e.key:v);
      else if(e.key==="Backspace")setInput(v=>v.slice(0,-1));
      else if(e.key==="Enter"&&input.length>0)handleAnswer(input);
    };
    window.addEventListener("keydown",h);
    return()=>window.removeEventListener("keydown",h);
  },[screen,input,handleAnswer]);

  // ── end session ──────────────────────────────────────────────────
  const endSession=useCallback(()=>{
    cancelAnimationFrame(rafRef.current);
    timerStartRef.current = null;
    const duration=sessStart?Math.round((Date.now()-sessStart)/1000):0;
    // mise à jour elo_gain hebdo
    if(dailyStartElo!==null){
      setDailyChallProg(prev=>({...prev, elo_gain:Math.max(0,elo-(dailyStartElo))}));
    }
    setRecap({eloBefore:sessEloStart,eloAfter:elo,correct:sessionOk,total:sessionQ,bestStreak,duration,ranked,eloHistory:sessEloHist,fastestQ,qHistory,typeStats:sessTypeStats});
    navigateTo("recap","right");
  },[elo,sessEloStart,sessionOk,sessionQ,bestStreak,ranked,sessEloHist,fastestQ,sessStart,sessTypeStats,dailyStartElo]);

  // ── haptic (très léger) ──────────────────────────────────────────
  const haptic=(type="ok")=>{
    if(!navigator.vibrate)return;
    if(type==="ok")     navigator.vibrate(18);
    else if(type==="ko") navigator.vibrate([12,30,12]);
    else if(type==="rank") navigator.vibrate([20,40,20,40,60]);
  };
  const sound=(type)=>{ if(!muted) playSound(type); };

  // ── Elo animated counter ─────────────────────────────────────────
  const [displayElo, setDisplayElo] = useState(elo);
  const eloAnimRef = useRef(null);
  useEffect(()=>{
    cancelAnimationFrame(eloAnimRef.current);
    const start=displayElo, end=elo, dur=600;
    const t0=performance.now();
    const step=now=>{
      const p=Math.min(1,(now-t0)/dur);
      const ease=1-Math.pow(1-p,3); // ease-out cubic
      setDisplayElo(Math.round(start+ease*(end-start)));
      if(p<1) eloAnimRef.current=requestAnimationFrame(step);
    };
    eloAnimRef.current=requestAnimationFrame(step);
    return()=>cancelAnimationFrame(eloAnimRef.current);
  },[elo]);

  // ── styles ───────────────────────────────────────────────────────
  const scr={height:"100dvh",minHeight:"-webkit-fill-available",background:T.bg,display:"flex",flexDirection:"column",color:T.text,fontFamily:FF,WebkitUserSelect:"none",userSelect:"none",overflow:"hidden",transition:"background 0.2s",paddingTop:"env(safe-area-inset-top)",paddingBottom:"env(safe-area-inset-bottom)",paddingLeft:"env(safe-area-inset-left)",paddingRight:"env(safe-area-inset-right)"};
  const numKey={height:64,borderRadius:14,border:`1px solid ${T.border}`,background:T.surf,color:T.text,fontSize:22,fontWeight:700,fontFamily:FM,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"background 0.1s",WebkitTapHighlightColor:"transparent"};
  const themeBtn={background:T.surf2,border:`1px solid ${T.border}`,borderRadius:99,padding:"5px 12px",cursor:"pointer",fontFamily:FF,fontSize:11,fontWeight:600,color:T.sub,WebkitTapHighlightColor:"transparent"};

  return(
    <>
      {/* ── Portrait lock overlay ── */}
      <div id="landscape-block" aria-hidden="true">
        <div style={{fontSize:40}}>📱</div>
        <div style={{fontSize:15,fontWeight:700}}>{LANG==="fr"?"Tourne ton téléphone":LANG==="es"?"Gira tu teléfono":LANG==="it"?"Ruota il telefono":"Rotate your phone"}</div>
        <div style={{fontSize:12,color:"#7070a0",fontFamily:`"Space Mono",monospace`}}>{t("portrait")}</div>
      </div>

      <div id="app-root" style={{...scr, animation: screenAnim ? `${screenAnim} 0.32s cubic-bezier(0.22,1,0.36,1) both` : "none"}} role="main" aria-label="EloMath">
      <style>{CSS}</style>

      {/* ── Onboarding ─────────────────────────────────────────── */}
      {showOnboarding&&<Onboarding dark={dark} onDone={()=>{setShowOnboarding(false);setOnboardingDone(true);}}/>}
      {showMethod&&<MethodScreen typeGroup={showMethod} dark={dark} onClose={()=>setShowMethod(null)}/>}
      {showLesson&&<LessonScreen
        lesson={showLesson} lang={lang} dark={dark}
        onClose={()=>setShowLesson(null)}
        onComplete={()=>{
          setCompletedLessons(prev=>new Set([...prev,showLesson.id]));
          setShowLesson(null);
          showGemReward(8,"Leçon terminée ! 🎓");
        }}
      />}
      {showDailyQ&&<DailyQuestionScreen
        dark={dark} lang={lang}
        alreadyDone={dailyQDone}
        result={dailyQResult}
        onClose={()=>setShowDailyQ(false)}
        onDone={r=>{
          setDailyQDone(true); setDailyQResult(r);
          if(r.ok) showGemReward(15,"Question du jour ✓ 📅");
        }}
      />}
      {showShop&&<ShopScreen
        gems={gems}
        inventory={inventory}
        dark={dark}
        dailyDone={dailyDone}
        dayStreak={dayStreak}
        completedThisWeek={getDailyChallenges(dailyChallKey).filter(ch=>(dailyChallProg[ch.type]||0)>=ch.target).length}
        adWatchCount={adWatchCount}
        adWatchDate={adWatchDate}
        onWatchAd={()=>{
          const today=new Date().toISOString().slice(0,10);
          const count=adWatchDate===today?adWatchCount:0;
          if(count>=ADS_PER_DAY) return;
          // Simulated ad — in production replace with AdMob rewarded call
          // window.admob?.showRewardedAd?.().then(...)
          const newCount=count+1;
          setAdWatchCount(newCount);
          setAdWatchDate(today);
          setGems(g=>g+GEMS_AD);
          showGemReward(GEMS_AD,"Pub regardée ! 📺");
        }}
        onBuy={(item)=>{
          setGems(g=>g-item.cost);
          setInventory(inv=>({...inv,[item.id]:(inv[item.id]||0)+1}));
        }}
        onClose={()=>setShowShop(false)}
      />}

      {/* ── Overlays ───────────────────────────────────────────── */}
      {/* ── Toast gemmes ── */}
      {gemToast&&(
        <div style={{position:"fixed",top:60,left:"50%",transform:"translateX(-50%)",zIndex:300,background:`${GOLD}ee`,borderRadius:99,padding:"8px 18px",display:"flex",alignItems:"center",gap:8,boxShadow:`0 4px 20px ${GOLD}44`,animation:"slideDown 0.3s ease",pointerEvents:"none"}}>
          <span style={{fontSize:18}}>🔷</span>
          <span style={{fontFamily:`"Space Mono",monospace`,fontSize:14,fontWeight:800,color:"#000"}}>+{gemToast.amount}</span>
          <span style={{fontSize:11,fontWeight:700,color:"#00000088"}}>{gemToast.reason}</span>
        </div>
      )}
      {rankUpData&&<RankUpOverlay rank={rankUpData.rank} personality={rankUpData.personality} onDone={()=>setRankUpData(null)}/>}
      {screen==="recap"&&recap&&<SessionRecap recap={recap} dark={dark}
        onClose={()=>{setRecap(null);navigateTo("home","left");}}
        onRevise={()=>{
          const missed=recap.qHistory.filter(h=>!h.ok);
          setRevisionQueue([...missed].reverse()); // plus vieilles en premier
          setRecap(null);
          navigateTo("revision","right");
        }}
        onOpenSheet={(g)=>setShowMethod(g)}
      />}

      {/* ══════════════════════ STATS ════════════════════════════ */}
      {screen==="stats"&&(()=>{
        const eloChange=eloHist.length>1?elo-eloHist[0]:0;
        return(
          <div style={{...scr,overflow:"hidden"}}>
            <div style={{display:"flex",alignItems:"center",padding:"12px 16px 0",gap:8,flexShrink:0}}>
              <button onClick={()=>navigateTo("home","left")} style={{background:"none",border:"none",color:T.sub,fontSize:22,cursor:"pointer",padding:"4px 8px",fontFamily:FF}}>‹</button>
              <span style={{fontSize:13,fontWeight:700,flex:1}}>Statistiques</span>
              <button onClick={()=>setDark(d=>!d)} style={themeBtn}>{dark?"◑":"◐"}</button>
            </div>
            <div style={{flex:1,overflowY:"auto",padding:"12px 16px 24px",display:"flex",flexDirection:"column",gap:10}}>

              {/* Elo + personality */}
              <div style={{background:T.surf,border:`1.5px solid ${rank.color}44`,borderRadius:18,padding:"18px 20px",boxShadow:`0 0 32px ${rank.glow}`,position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:-30,right:-30,width:120,height:120,borderRadius:"50%",background:rank.glow,filter:"blur(40px)",pointerEvents:"none"}}/>
                <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:14,position:"relative"}}>
                  <div>
                    <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:4}}>Elo actuel</div>
                    <div style={{fontSize:44,fontWeight:800,color:rank.color,fontFamily:FM,lineHeight:1,letterSpacing:-2}}>{fmtElo(elo)}</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:14,fontWeight:700,color:rank.color}}>{rank.label}</div>
                    <div style={{fontSize:11,color:T.sub,marginTop:2,fontFamily:FM}}>{personality.name}</div>
                    {nextRank&&<div style={{fontSize:10,color:T.muted,marginTop:3}}>{fmtElo(nextRank.from-elo)} → {nextRank.label}</div>}
                  </div>
                </div>
                <div style={{height:4,background:T.surf3,borderRadius:99,overflow:"hidden"}}>
                  <div style={{height:"100%",width:`${prog*100}%`,background:rank.color,borderRadius:99,transition:"width 0.8s ease",boxShadow:`0 0 8px ${rank.color}88`}}/>
                </div>
                <div style={{marginTop:12,fontSize:11,color:T.sub,lineHeight:1.6,fontStyle:"italic",borderTop:`1px solid ${T.border}`,paddingTop:10}}>"{personality.quote}"</div>
              </div>

              {/* Sparkline */}
              <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"14px 16px"}}>
                <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:10}}>Courbe Elo</div>
                <Spark data={eloHist} color={rank.color}/>
                <div style={{display:"flex",justifyContent:"space-between",marginTop:8}}>
                  <span style={{fontSize:10,color:T.muted,fontFamily:FM}}>{fmtElo(Math.min(...eloHist))}</span>
                  <span style={{fontSize:10,color:eloChange>=0?GREEN:RED,fontFamily:FM,fontWeight:700}}>{eloChange>=0?"+":""}{eloChange}</span>
                  <span style={{fontSize:10,color:T.muted,fontFamily:FM}}>{fmtElo(Math.max(...eloHist))}</span>
                </div>
              </div>

              {/* Stats grid */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                {[
                  {label:t("totalQuestions"),val:totalAllTime||"—",color:BLUE},
                  {label:t("bestStreak"),   val:bestAll||"—",    color:GOLD},
                  {label:t("streak"), val:dayStreak||1,    color:GREEN},
                  {label:t("dailyGoalLabel"),  val:`${Math.min(dailyDone,DAILY_GOAL)}/${DAILY_GOAL}`,color:dailyDone>=DAILY_GOAL?GREEN:PURPLE},
                  {label:t("gems"),              val:`🔷 ${gems}`,                               color:GOLD},
                ].map(({label,val,color})=>(
                  <div key={label} style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:14,padding:"14px 16px",display:"flex",flexDirection:"column",gap:4}}>
                    <span style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.3,textTransform:"uppercase"}}>{label}</span>
                    <span style={{fontSize:24,fontWeight:800,color,fontFamily:FM,lineHeight:1}}>{val}</span>
                  </div>
                ))}
              </div>

              {/* Streak bonuses */}
              <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"14px 16px"}}>
                <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:12}}>Bonus de série</div>
                {STREAK_TIERS.filter(t=>t.label).map(t=>(
                  <div key={t.min} style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
                    <div style={{width:40,height:28,borderRadius:8,background:`${t.color}18`,border:`1px solid ${t.color}44`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <span style={{fontFamily:FM,fontSize:11,fontWeight:800,color:t.color}}>{t.label}</span>
                    </div>
                    <span style={{fontSize:11,color:T.sub}}>{t.min}+ bonnes réponses consécutives</span>
                  </div>
                ))}
              </div>

              {/* Ranks + personalities */}
              <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"14px 16px"}}>
                <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:12}}>Rangs & Personnalités</div>
                {RANKS.map((r,i)=>{
                  const p=PERSONALITIES[i]||PERSONALITIES[0];
                  const unlocked=elo>=r.from;
                  return(
                    <div key={r.label} style={{display:"flex",alignItems:"center",gap:10,marginBottom:12,opacity:unlocked?1:0.28}}>
                      <div style={{width:34,height:34,borderRadius:10,background:`${r.color}14`,border:`1.5px solid ${r.color}33`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:16}}>
                        {unlocked?p.icon:"🔒"}
                      </div>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:12,fontWeight:700,color:r.color}}>{r.label} <span style={{fontSize:10,fontWeight:400,color:T.muted}}>· {p.name}</span></div>
                        <div style={{fontSize:9,color:T.muted,fontFamily:FM,marginTop:1}}>{fmtElo(r.from)}+ Elo{unlocked?" · "+p.era:""}</div>
                      </div>
                      {unlocked&&<div style={{width:6,height:6,borderRadius:"50%",background:r.color,boxShadow:`0 0 6px ${r.color}`,flexShrink:0}}/>}
                    </div>
                  );
                })}
              </div>

              {/* Stats par type — all time */}
              {Object.keys(allTypeStats).length>=2&&(()=>{
                const groups=groupTypeStats(allTypeStats);
                const entries=Object.entries(groups)
                  .filter(([,s])=>s.total>=3)
                  .map(([g,s])=>({g,ok:s.ok,total:s.total,rate:Math.round(s.ok/s.total*100)}))
                  .sort((a,b)=>a.rate-b.rate);
                if(entries.length<2) return null;
                return(
                  <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"14px 16px"}}>
                    <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:12}}>Maîtrise par type</div>
                    <div style={{display:"flex",flexDirection:"column",gap:10}}>
                      {entries.map(({g,rate,ok,total:t})=>(
                        <div key={g}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                            <span style={{fontSize:12,color:T.text,fontWeight:600}}>{TYPE_GROUP_LABEL[g]||g}</span>
                            <div style={{display:"flex",alignItems:"center",gap:6}}>
                              <span style={{fontSize:9,color:T.muted,fontFamily:FM}}>{ok}/{t}</span>
                              <span style={{fontSize:12,fontFamily:FM,fontWeight:800,color:rate>=70?GREEN:rate>=45?GOLD:RED,minWidth:36,textAlign:"right"}}>{rate}%</span>
                            </div>
                          </div>
                          <div style={{height:5,background:T.surf3,borderRadius:99,overflow:"hidden"}}>
                            <div style={{height:"100%",width:`${rate}%`,background:rate>=70?GREEN:rate>=45?GOLD:RED,borderRadius:99,transition:"width 1s ease",boxShadow:`0 0 6px ${(rate>=70?GREEN:rate>=45?GOLD:RED)}66`}}/>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{marginTop:12,borderTop:`1px solid ${T.border}`,paddingTop:8,display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
                      <div style={{fontSize:10,color:T.muted,flex:1}}>
                        {entries[0].rate<50
                          ? <span>⚠ Point faible : <span style={{color:RED,fontWeight:700}}>{TYPE_GROUP_LABEL[entries[0].g]||entries[0].g}</span> — entraîne-toi en Casual.</span>
                          : <span>✦ Bonne maîtrise globale — continue à progresser !</span>
                        }
                      </div>
                      {entries[0].rate<65&&METHOD_SHEETS[entries[0].g]&&(
                        <button onClick={()=>setShowMethod(entries[0].g)}
                          style={{flexShrink:0,background:`${PURPLE}15`,border:`1px solid ${PURPLE}44`,borderRadius:9,padding:"4px 9px",fontSize:10,fontWeight:700,color:PURPLE,cursor:"pointer",fontFamily:FF,WebkitTapHighlightColor:"transparent",whiteSpace:"nowrap"}}>
                          Fiche →
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* Fiches méthode */}
              <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"14px 16px"}}>
                <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:12}}>Fiches méthode</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
                  {Object.entries(METHOD_CARDS).map(([key,card])=>(
                    <button key={key} onClick={()=>setShowMethod(key)}
                      style={{background:`${card.color}12`,border:`1px solid ${card.color}33`,borderRadius:12,padding:"10px 4px",display:"flex",flexDirection:"column",alignItems:"center",gap:4,cursor:"pointer",WebkitTapHighlightColor:"transparent"}}>
                      <span style={{fontSize:18,fontFamily:FM,color:card.color}}>{card.icon}</span>
                      <span style={{fontSize:9,color:T.sub,fontWeight:600}}>{card.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset Elo */}
              <ResetEloButton dark={dark} onConfirm={()=>{
                setElo(ELO_START); setBestElo(ELO_START);
                setEloHist([ELO_START]); setTotalAllTime(0);
                setBestAll(0); setDayStreak(1); setDailyDone(0);
                setQHistory([]); setStreak(0); setBestStreak(0);
                setAllTypeStats({});
              }}/>

            </div>
          </div>
        );
      })()}

      {/* ══════════════════════ GAME ══════════════════════════════ */}
      {screen==="game"&&(()=>{
        const flashBg=flash==="good"?"rgba(62,207,142,0.07)":flash==="bad"||flash==="timeout"?"rgba(242,95,92,0.07)":"transparent";
        return(
          <div style={{...scr,position:"relative"}}>
            {/* ── Confirmation quitter ── */}
            {confirmQuit&&(
              <div style={{position:"absolute",inset:0,zIndex:80,background:"rgba(0,0,0,0.7)",backdropFilter:"blur(6px)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:14,padding:"0 32px"}}>
                <div style={{fontSize:16,fontWeight:800,color:"#fff",textAlign:"center"}}>Quitter la session ?</div>
                <div style={{fontSize:12,color:"rgba(255,255,255,0.5)",textAlign:"center",lineHeight:1.6}}>
                  {ranked?"Ton Elo ne sera pas modifié pour cette session.":"La session en cours sera perdue."}
                </div>
                <div style={{display:"flex",gap:10,width:"100%",maxWidth:280}}>
                  <button onClick={()=>setConfirmQuit(false)} style={{flex:1,background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:12,padding:"13px",fontSize:13,fontWeight:700,color:"#fff",cursor:"pointer",fontFamily:FF,WebkitTapHighlightColor:"transparent"}}>
                    Continuer
                  </button>
                  <button onClick={()=>{setConfirmQuit(false);endSession();}} style={{flex:1,background:RED,border:"none",borderRadius:12,padding:"13px",fontSize:13,fontWeight:800,color:"#fff",cursor:"pointer",fontFamily:FF,WebkitTapHighlightColor:"transparent",boxShadow:`0 4px 14px ${RED}44`}}>
                    Quitter
                  </button>
                </div>
              </div>
            )}

            {/* top bar */}
            <div style={{padding:"10px 16px 0",display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
              <button onClick={()=>setConfirmQuit(true)} style={{background:"none",border:"none",color:T.sub,fontSize:20,cursor:"pointer",padding:"4px 8px",fontFamily:FF,WebkitTapHighlightColor:"transparent"}}>‹</button>
              <span style={{fontFamily:FM,fontSize:15,fontWeight:800,color:rank.color}}>{fmtElo(displayElo)}</span>
              <span style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1}}>{rank.label.toUpperCase()}</span>
              {!ranked&&<span style={{fontSize:9,color:T.muted,fontFamily:FM,background:T.surf2,padding:"2px 7px",borderRadius:99}}>CASUAL</span>}
              <div style={{flex:1}}/>
              {/* streak en cours */}
              {streak>0&&(
                <div style={{display:"flex",alignItems:"center",gap:4,background:streak>=5?`${GOLD}18`:T.surf2,border:`1px solid ${streak>=5?GOLD+"55":T.border}`,borderRadius:99,padding:"3px 9px"}}>
                  <span style={{fontSize:10,fontWeight:800,color:streak>=5?GOLD:T.sub,fontFamily:FM}}>{streak}</span>
                  <span style={{fontSize:10}}>{streak>=10?"🔥":streak>=5?"⚡":"·"}</span>
                </div>
              )}
              {/* mute */}
              <button onClick={()=>setMuted(m=>!m)} aria-label={muted?"Activer son":"Couper son"} style={{background:"none",border:"none",color:muted?RED:T.muted,fontSize:14,cursor:"pointer",padding:"2px 4px",WebkitTapHighlightColor:"transparent"}}>
                {muted?"🔇":"🔊"}
              </button>
              {/* fiche méthode rapide */}
              {q&&q.qtype&&(
                <button onClick={()=>setShowMethod(TYPE_TO_SHEET[q.qtype])} style={{background:`${BLUE}15`,border:`1px solid ${BLUE}33`,borderRadius:8,padding:"3px 8px",fontSize:10,fontWeight:700,color:BLUE,cursor:"pointer",fontFamily:FF,WebkitTapHighlightColor:"transparent"}}>
                  💡
                </button>
              )}
            </div>

            {/* ── Bannière pub ── */}
            <div id="admob-banner-game" style={{width:"100%",height:50,background:dark?"#0a0a12":"#f0f0f5",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,overflow:"hidden",position:"relative"}}>
              {/* Slot AdMob — remplacer ce div par le composant AdMob en production */}
              {/* admob.createBannerView({adId:"ca-app-pub-XXXX/YYYY",position:"top"}) */}
              <span style={{fontSize:9,color:T.muted,letterSpacing:1,textTransform:"uppercase",fontFamily:"Space Mono,monospace"}}>Publicité</span>
            </div>
            {/* fatigue — badge discret après 30min ranked */}
            {ranked&&sessStart&&(()=>{
              const m=Math.floor((Date.now()-sessStart)/60000);
              if(m<30) return null;
              const decote=m>=45?"−50%":"−25%";
              const col=m>=45?RED:GOLD;
              return <div style={{padding:"2px 16px 0",textAlign:"right"}}><span style={{fontSize:8,color:col,fontFamily:FM,fontWeight:700}}>⚠ Fatigue {decote} gains Elo ({m} min)</span></div>;
            })()}
            {/* bonus en stock — boutons d'activation */}
            {(()=>{
              const hasAny=(inventory.time_inf||0)+(inventory.time_plus||0)+(inventory.shield||0)+(inventory.elo_boost||0)>0
                        || activeBonus.time_inf||activeBonus.time_plus||activeBonus.shield||activeBonus.elo_boost;
              if(!hasAny) return null;
              const fmtLeft=(until)=>{
                const s=Math.max(0,Math.ceil((until-Date.now())/1000));
                return s>=60?`${Math.floor(s/60)}m${String(s%60).padStart(2,"0")}s`:`${s}s`;
              };
              const BonusBtn=({icon,label,color,active,until,stock,onActivate})=>(
                <button
                  onClick={onActivate}
                  disabled={active||(stock||0)===0}
                  style={{display:"flex",alignItems:"center",gap:4,background:active?`${color}25`:`${color}10`,
                    border:`1px solid ${active?color:color+"44"}`,borderRadius:99,padding:"3px 10px",
                    cursor:(active||(stock||0)===0)?"default":"pointer",WebkitTapHighlightColor:"transparent",
                    opacity:(stock||0)===0&&!active?0.35:1,transition:"all 0.15s"}}>
                  <span style={{fontSize:12}}>{icon}</span>
                  <span style={{fontSize:9,fontWeight:700,color:active?color:color+"cc"}}>
                    {active ? fmtLeft(until) : label}
                  </span>
                  {!active&&(stock||0)>0&&<span style={{fontSize:8,fontFamily:"Space Mono,monospace",color:color+"88"}}>×{stock}</span>}
                </button>
              );
              return(
                <div style={{display:"flex",gap:5,flexWrap:"wrap",padding:"4px 16px 0"}}>
                  {((inventory.time_inf||0)>0||activeBonus.time_inf)&&(
                    <BonusBtn id="time_inf" icon="∞" label="Temps infini" color="#9b8afb"
                      active={!!activeBonus.time_inf} until={activeBonus.time_inf_until||0} stock={inventory.time_inf||0}
                      onActivate={()=>{
                        if(activeBonus.time_inf) return;
                        const until=Date.now()+300000;
                        setInventory(inv=>({...inv,time_inf:(inv.time_inf||1)-1}));
                        setActiveBonus(b=>({...b,time_inf:true,time_inf_until:until,time_plus:false}));
                        timerLimitRef.current=9999; // allonge la limite sans reset le start
                        setTLimit(9999);
                      }}/>
                  )}
                  {((inventory.time_plus||0)>0||activeBonus.time_plus)&&(
                    <BonusBtn id="time_plus" icon="⏳" label="+10s" color="#42a5f5"
                      active={!!activeBonus.time_plus} until={activeBonus.time_plus_until||0} stock={inventory.time_plus||0}
                      onActivate={()=>{
                        if(activeBonus.time_plus||activeBonus.time_inf) return;
                        const until=Date.now()+300000;
                        setInventory(inv=>({...inv,time_plus:(inv.time_plus||1)-1}));
                        setActiveBonus(b=>({...b,time_plus:true,time_plus_until:until}));
                        if(timerStartRef.current) timerStartRef.current=timerStartRef.current+10000; // avancer le start = réduire elapsed = +10s restantes
                        setTLimit(tl=>tl+10);
                      }}/>
                  )}
                  {((inventory.shield||0)>0||activeBonus.shield)&&(
                    <BonusBtn id="shield" icon="🛡" label="Bouclier" color="#3ecf8e"
                      active={!!activeBonus.shield} until={activeBonus.shield_until||0} stock={inventory.shield||0}
                      onActivate={()=>{
                        if(activeBonus.shield) return;
                        const until=Date.now()+300000;
                        setInventory(inv=>({...inv,shield:(inv.shield||1)-1}));
                        setActiveBonus(b=>({...b,shield:true,shield_until:until}));
                      }}/>
                  )}
                  {((inventory.elo_boost||0)>0||activeBonus.elo_boost)&&(
                    <BonusBtn id="elo_boost" icon="⚡" label="×2 Elo" color="#f25f5c"
                      active={!!activeBonus.elo_boost} until={activeBonus.elo_boost_until||0} stock={inventory.elo_boost||0}
                      onActivate={()=>{
                        if(activeBonus.elo_boost) return;
                        const until=Date.now()+300000;
                        setInventory(inv=>({...inv,elo_boost:(inv.elo_boost||1)-1}));
                        setActiveBonus(b=>({...b,elo_boost:true,elo_boost_until:until}));
                      }}/>
                  )}
                </div>
              );
            })()}

            {/* timer circle */}
            <div style={{display:"flex",justifyContent:"center",padding:"6px 0 0",flexShrink:0}}>
              <svg width="56" height="56" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="22" fill="none" stroke={T.surf3} strokeWidth="4"/>
                <circle cx="28" cy="28" r="22" fill="none" stroke={timerCol} strokeWidth="4" strokeLinecap="round"
                  strokeDasharray={`${2*Math.PI*22}`}
                  strokeDashoffset={`${2*Math.PI*22*(1-tPct/100)}`}
                  transform="rotate(-90 28 28)"
                  style={{transition:"stroke-dashoffset 0.9s linear,stroke 0.3s",filter:`drop-shadow(0 0 5px ${timerCol}88)`}}/>
                <text x="28" y="33" textAnchor="middle" fill={timerCol} fontSize="14" fontWeight="700" fontFamily="Space Mono,monospace">{activeBonus.time_inf?"∞":timer}</text>
              </svg>
            </div>

            {/* Elo delta float */}
            {lastDelta&&flash&&ranked&&(
              <div key={sessionQ} style={{position:"absolute",top:72,right:20,fontFamily:FM,fontSize:16,fontWeight:800,color:lastDelta.sign==="+"?GREEN:RED,animation:"floatUp 0.6s ease forwards",pointerEvents:"none",zIndex:30}}>
                {lastDelta.sign}{lastDelta.val}
              </div>
            )}

            {/* Nouveau type hint */}
            {newTypeHint&&(
              <div style={{position:"absolute",top:70,left:12,right:12,zIndex:40,background:T.surf,border:`1.5px solid ${BLUE}55`,borderRadius:14,padding:"10px 14px",boxShadow:`0 4px 24px rgba(0,0,0,0.3)`,animation:"slideDown 0.3s cubic-bezier(0.22,1,0.36,1) both",pointerEvents:"auto"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:32,height:32,borderRadius:10,background:`${BLUE}20`,border:`1px solid ${BLUE}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontFamily:FM,color:BLUE,flexShrink:0}}>{newTypeHint.icon}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:11,fontWeight:800,color:BLUE,letterSpacing:0.5}}>Nouveau ! {newTypeHint.title}</div>
                    <div style={{fontSize:10,color:T.sub,marginTop:1}}>{newTypeHint.hint}</div>
                  </div>
                  <button
                    onClick={()=>{setNewTypeHint(null);setShowMethod(newTypeHint.type);}}
                    style={{background:`${BLUE}15`,border:`1px solid ${BLUE}44`,borderRadius:8,padding:"4px 9px",fontSize:10,fontWeight:700,color:BLUE,cursor:"pointer",flexShrink:0,fontFamily:FF,WebkitTapHighlightColor:"transparent"}}>
                    Fiche →
                  </button>
                </div>
              </div>
            )}

            {/* question zone with swipe */}
            <div
              onTouchStart={e=>{
                if(flash)return;
                const t=e.touches[0];
                swipeTouchRef.current={y0:t.clientY,x0:t.clientX,active:true};
              }}
              onTouchEnd={e=>{
                if(!swipeTouchRef.current.active||flash)return;
                swipeTouchRef.current.active=false;
                const t=e.changedTouches[0];
                const dy=swipeTouchRef.current.y0-t.clientY;
                const dx=Math.abs(t.clientX-swipeTouchRef.current.x0);
                if(Math.abs(dy)<40||dx>Math.abs(dy)*0.8)return;
                if(dy>40&&input.length>0){handleAnswer(input);}
                else if(dy<-40&&!ranked){handleAnswer("",true);}
              }}
              style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 20px",gap:10,background:flashBg,transition:"background 0.15s",position:"relative"}}>
              {/* Swipe indicators — left side */}
              <div style={{position:"absolute",left:0,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"0 0 0 6px",pointerEvents:"none",opacity:flash?0:0.35,transition:"opacity 0.2s"}}>
                {input.length>0&&(
                  <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
                    <span style={{fontSize:10,color:GREEN,transform:"rotate(0deg)"}}>▲</span>
                    <span style={{fontSize:8,color:GREEN,fontFamily:FM,fontWeight:700,letterSpacing:0.5,writingMode:"vertical-rl",textOrientation:"mixed",transform:"rotate(180deg)"}}>VALIDER</span>
                  </div>
                )}
                {!ranked&&(
                  <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,marginTop:input.length>0?12:0}}>
                    <span style={{fontSize:8,color:T.muted,fontFamily:FM,fontWeight:700,letterSpacing:0.5,writingMode:"vertical-rl",textOrientation:"mixed",transform:"rotate(180deg)"}}>PASSER</span>
                    <span style={{fontSize:10,color:T.muted,transform:"rotate(0deg)"}}>▼</span>
                  </div>
                )}
              </div>
              <div
                key={q?.display}
                style={{fontSize:52,fontWeight:700,color:T.text,fontFamily:FM,letterSpacing:-2,lineHeight:1,textAlign:"center",animation:shake?"shake 0.3s ease":`questionIn 0.25s cubic-bezier(0.22,1,0.36,1) both`}}>
                {q?.display} =
              </div>
              <div style={{minWidth:120,textAlign:"center",fontSize:48,fontWeight:800,fontFamily:FM,color:input?T.text:T.muted,letterSpacing:-1,lineHeight:1}}>
                {input||"?"}
              </div>
              {(flash==="bad"||flash==="timeout")&&(
                <div style={{textAlign:"center",maxWidth:280}}>
                  <div style={{fontSize:14,color:T.sub,fontFamily:FM,marginBottom:q?.steps?.length?10:0}}>
                    → <span style={{color:GREEN,fontWeight:700,fontSize:18}}>{q?.answer}</span>
                  </div>
                  {q?.steps&&q.steps.length>0&&(
                    <div style={{background:T.surf2,border:`1px solid ${GREEN}33`,borderRadius:12,padding:"10px 12px",display:"flex",flexDirection:"column",gap:0}}>
                      <div style={{fontSize:9,color:GREEN,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:8,textAlign:"left"}}>Étapes</div>
                      {q.steps.map((s,i)=>(
                        <div key={i} style={{display:"flex",alignItems:"center",gap:6,marginBottom:i<q.steps.length-1?4:0}}>
                          <div style={{width:18,height:18,borderRadius:"50%",background:i===q.steps.length-1?GREEN:T.surf3,border:`1.5px solid ${i===q.steps.length-1?GREEN:T.muted}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                            <span style={{fontSize:8,fontWeight:800,color:i===q.steps.length-1?"#000":T.muted,fontFamily:FM}}>{i+1}</span>
                          </div>
                          <span style={{fontSize:12,fontFamily:FM,color:i===q.steps.length-1?GREEN:T.sub,fontWeight:i===q.steps.length-1?700:400,textAlign:"left"}}>
                            {s}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* numpad */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,padding:"6px 14px 14px",flexShrink:0}}>
              {[7,8,9,4,5,6,1,2,3].map(n=>(
                <button key={n} style={numKey} aria-label={String(n)} onClick={()=>{sound("tap");setInput(v=>v.length<7?v+String(n):v)}}>{n}</button>
              ))}
              <button style={{...numKey,fontSize:18,color:T.sub}} aria-label="Effacer" onClick={()=>{sound("tap");setInput(v=>v.slice(0,-1))}}>⌫</button>
              <button style={numKey} aria-label="0" onClick={()=>{sound("tap");setInput(v=>v.length<7?v+"0":v)}}>0</button>
              <button onClick={()=>{if(input.length>0)handleAnswer(input);}} aria-label="Valider" style={{...numKey,background:input?rank.color:T.surf,color:input?(dark?"#000":"#fff"):T.muted,border:`1px solid ${input?rank.color:T.border}`,fontSize:22,boxShadow:input?`0 2px 16px ${rank.color}55`:"none",transition:"all 0.15s"}}>✓</button>
            </div>
          </div>
        );
      })()}

      {/* ══════════════════════ HISTORY ══════════════════════════ */}
      {screen==="history"&&(()=>{
        const fmtTs=ts=>{
          const d=new Date(ts);
          const today=new Date();
          const isToday=d.toDateString()===today.toDateString();
          return isToday
            ? d.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})
            : d.toLocaleDateString("fr-FR",{day:"2-digit",month:"2-digit"})+" "+d.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});
        };
        const nbOk=qHistory.filter(h=>h.ok).length;
        return(
          <div style={{...scr,overflow:"hidden"}}>
            {/* header */}
            <div style={{display:"flex",alignItems:"center",padding:"14px 16px 0",gap:8,flexShrink:0}}>
              <button onClick={()=>navigateTo("home","left")} style={{background:"none",border:"none",color:T.sub,fontSize:22,cursor:"pointer",padding:"4px 8px",fontFamily:FF,WebkitTapHighlightColor:"transparent"}}>‹</button>
              <span style={{fontSize:14,fontWeight:800,flex:1}}>10 dernières questions</span>
              {qHistory.length>0&&(
                <button onClick={()=>setQHistory([])} style={{background:"none",border:`1px solid ${T.border}`,borderRadius:99,padding:"4px 12px",cursor:"pointer",fontFamily:FF,fontSize:10,fontWeight:600,color:T.muted,WebkitTapHighlightColor:"transparent"}}>
                  Effacer
                </button>
              )}
            </div>

            {/* mini résumé */}
            {qHistory.length>0&&(
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,padding:"12px 16px 0",flexShrink:0}}>
                {[
                  {label:"Bonnes",  val:nbOk,                                    color:GREEN},
                  {label:"Fausses", val:qHistory.filter(h=>!h.ok&&h.given!=="⏱").length, color:RED},
                  {label:"Timeout", val:qHistory.filter(h=>h.given==="⏱").length,         color:GOLD},
                ].map(({label,val,color})=>(
                  <div key={label} style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:12,padding:"10px 12px",textAlign:"center"}}>
                    <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.2,textTransform:"uppercase",marginBottom:3}}>{label}</div>
                    <div style={{fontSize:22,fontWeight:800,color,fontFamily:FM}}>{val}</div>
                  </div>
                ))}
              </div>
            )}

            <div style={{flex:1,overflowY:"auto",padding:"12px 16px 24px",display:"flex",flexDirection:"column",gap:8}}>
              {qHistory.length===0&&(
                <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:10,opacity:0.35,marginTop:60}}>
                  <div style={{fontSize:44}}>🕓</div>
                  <div style={{fontSize:13,color:T.sub,fontFamily:FF,fontWeight:600}}>Aucune question encore</div>
                  <div style={{fontSize:11,color:T.muted,fontFamily:FM}}>Joue une partie pour voir l'historique</div>
                </div>
              )}
              {qHistory.map((h,i)=>{
                const accent=h.ok?GREEN:h.given==="⏱"?GOLD:RED;
                const icon=h.ok?"✓":h.given==="⏱"?"⏱":"✗";
                return(
                  <div key={i} style={{
                    background:T.surf,
                    border:`1.5px solid ${accent}28`,
                    borderLeft:`3px solid ${accent}`,
                    borderRadius:14,
                    padding:"14px 16px",
                    display:"flex",alignItems:"center",gap:14,
                    position:"relative",overflow:"hidden",
                  }}>
                    {/* numéro */}
                    <div style={{position:"absolute",top:8,right:12,fontSize:9,color:T.muted,fontFamily:FM,opacity:0.5}}>#{qHistory.length-i}</div>

                    {/* icône */}
                    <div style={{
                      width:40,height:40,borderRadius:12,flexShrink:0,
                      background:`${accent}14`,border:`1.5px solid ${accent}44`,
                      display:"flex",alignItems:"center",justifyContent:"center",
                      fontSize:18,fontWeight:700,color:accent,fontFamily:FM,
                    }}>
                      {icon}
                    </div>

                    {/* contenu */}
                    <div style={{flex:1,minWidth:0}}>
                      {/* question sur deux lignes si besoin */}
                      <div style={{fontFamily:FM,fontSize:16,fontWeight:700,color:T.text,letterSpacing:-0.5,marginBottom:5,lineHeight:1.4,wordBreak:"break-word"}}>
                        {h.display} = <span style={{color:accent,textShadow:`0 0 10px ${accent}44`}}>{h.answer}</span>
                      </div>
                      {/* ligne basse : statut + meta */}
                      <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
                        {!h.ok&&h.given!=="⏱"&&h.given!=="—"&&(
                          <span style={{fontSize:11,color:T.muted,fontFamily:FM}}>
                            {t("yourAnswer")} <span style={{color:RED,fontWeight:700,fontFamily:FM}}>{h.given}</span>
                          </span>
                        )}
                        {h.given==="⏱"&&<span style={{fontSize:11,color:GOLD,fontFamily:FM}}>{t("timeout")}</span>}
                        {h.ok&&<span style={{fontSize:11,color:GREEN,fontFamily:FM}}>{t("correct")}</span>}
                        {h.time!=null&&<span style={{fontSize:11,color:h.time<=5?GREEN:h.time<=12?GOLD:T.muted,fontFamily:FM,fontWeight:700}}>{h.time}s</span>}
                        {h.ranked!=null&&<span style={{fontSize:9,color:T.muted,fontFamily:FM,background:T.surf2,borderRadius:99,padding:"1px 6px",letterSpacing:0.5,textTransform:"uppercase"}}>{h.ranked?t("ranked"):t("casual")}</span>}
                        {h.ts&&<span style={{fontSize:9,color:T.muted,fontFamily:FM}}>{fmtTs(h.ts)}</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* ══════════════════════ HOME ══════════════════════════════ */}
      {screen==="home"&&(()=>{
        const dailyComplete=dailyDone>=DAILY_GOAL;
        return(
          <div style={scr}>
            {/* header */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 16px 0",flexShrink:0}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <img src="icon-192.png" alt="EloMath" style={{width:36,height:36,borderRadius:10,objectFit:"cover"}}/>
                <span style={{fontSize:14,fontWeight:700}}>EloMath</span>
                <a href="privacy-policy.html" target="_blank" rel="noopener"
                  style={{fontSize:10,color:BLUE,fontFamily:FM,textDecoration:"none",marginTop:2,display:"block"}}>
                  Politique de confidentialité
                </a>
                <span style={{fontSize:9,color:T.muted,fontFamily:FM,marginTop:4,display:"block"}}>v1.0.0</span>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <LangPicker lang={lang} changeLang={changeLang} dark={dark}/>
                <button
                  onClick={()=>setShowOnboarding(true)}
                  aria-label="Revoir le tutoriel"
                  title="Revoir le tutoriel"
                  style={{width:32,height:32,borderRadius:10,background:T.surf2,border:`1px solid ${T.border}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:14,color:T.sub,WebkitTapHighlightColor:"transparent"}}>
                  ?
                </button>
                <button
                  onClick={()=>setMuted(m=>!m)}
                  aria-label={muted?"Activer le son":"Couper le son"}
                  title={muted?"Son désactivé":"Son activé"}
                  style={{width:32,height:32,borderRadius:10,background:muted?`${RED}18`:T.surf2,border:`1px solid ${muted?RED+"44":T.border}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:14,color:muted?RED:T.sub,WebkitTapHighlightColor:"transparent"}}>
                  {muted?"🔇":"🔊"}
                </button>
                <button onClick={()=>setDark(d=>!d)} style={themeBtn}>{dark?"◑":"◐"}</button>
                <button onClick={()=>setShowShop(true)} style={{display:"flex",alignItems:"center",gap:5,background:`${GOLD}18`,border:`1px solid ${GOLD}44`,borderRadius:99,padding:"5px 11px",cursor:"pointer",WebkitTapHighlightColor:"transparent"}}>
                  <span style={{fontSize:13}}>🔷</span>
                  <span style={{fontFamily:FM,fontSize:12,fontWeight:800,color:GOLD}}>{gems}</span>
                </button>
              </div>
            </div>

            {/* Elo hero */}
            <div style={{padding:"14px 16px 0",flexShrink:0}}>
              <div style={{background:T.surf,borderRadius:22,padding:"18px 20px",border:`1.5px solid ${rank.color}44`,boxShadow:`0 0 40px ${rank.glow},inset 0 1px 0 rgba(255,255,255,0.04)`,position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:-30,right:-30,width:140,height:140,borderRadius:"50%",background:rank.glow,filter:"blur(45px)",pointerEvents:"none"}}/>
                <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:12,position:"relative"}}>
                  <div>
                    <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:4}}>Votre Elo</div>
                    <div style={{fontSize:50,fontWeight:800,color:rank.color,fontFamily:FM,lineHeight:1,letterSpacing:-3,textShadow:`0 0 28px ${rank.color}55`}}>{fmtElo(displayElo)}</div>
                    {bestElo>elo&&(
                      <div style={{fontSize:10,color:T.muted,marginTop:4,fontFamily:FM}}>
                        record <span style={{color:GOLD,fontWeight:700}}>{fmtElo(bestElo)}</span>
                      </div>
                    )}
                    {bestElo===elo&&bestElo>ELO_START&&(
                      <div style={{fontSize:10,color:GOLD,marginTop:4,fontFamily:FM,fontWeight:700}}>
                        ✦ record personnel
                      </div>
                    )}
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:15,fontWeight:700,color:rank.color}}>{rank.label}</div>
                    <div style={{fontSize:11,color:T.sub,marginTop:2,fontFamily:FM}}>{personality.name}</div>
                    {nextRank&&<div style={{fontSize:10,color:T.muted,marginTop:4}}>{fmtElo(nextRank.from-elo)} → {nextRank.label}</div>}
                    {!nextRank&&<div style={{fontSize:10,color:rank.color,marginTop:4}}>MAX ✦</div>}
                  </div>
                </div>
                <div style={{height:4,background:T.surf3,borderRadius:99,overflow:"hidden"}}>
                  <div style={{height:"100%",width:`${prog*100}%`,background:rank.color,borderRadius:99,boxShadow:`0 0 10px ${rank.color}88`,transition:"width 0.8s ease"}}/>
                </div>
                {nextRank&&(
                  <div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
                    <span style={{fontSize:9,color:T.muted,fontFamily:FM}}>{fmtElo(rank.from)}</span>
                    <span style={{fontSize:9,color:T.muted,fontFamily:FM}}>{fmtElo(nextRank.from)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Daily goal + day streak */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,padding:"10px 16px 0"}}>
              <div style={{background:T.surf,border:`1px solid ${dailyComplete?GREEN+"44":T.border}`,borderRadius:14,padding:"12px 14px"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7" stroke={dailyComplete?GREEN:BLUE} strokeWidth="1.5" fill="none"/>
                      <circle cx="8" cy="8" r="4.5" stroke={dailyComplete?GREEN:BLUE} strokeWidth="1.5" fill="none"/>
                      <circle cx="8" cy="8" r="2" fill={dailyComplete?GREEN:BLUE}/>
                    </svg>
                    <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.2,textTransform:"uppercase"}}>{t("dailyGoalLabel")}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:3,background:`${GOLD}18`,border:`1px solid ${GOLD}33`,borderRadius:99,padding:"1px 7px"}}>
                    <span style={{fontSize:10}}>🔷</span>
                    <span style={{fontSize:9,fontWeight:800,color:GOLD,fontFamily:FM}}>+{GEMS_DAILY}</span>
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"baseline",gap:4,marginBottom:8}}>
                  <span style={{fontSize:20,fontWeight:800,color:dailyComplete?GREEN:T.text,fontFamily:FM}}>{Math.min(dailyDone,DAILY_GOAL)}</span>
                  <span style={{fontSize:11,color:T.muted,fontFamily:FM}}>/ {DAILY_GOAL}</span>
                  {dailyComplete&&<span style={{fontSize:14}}>✓</span>}
                </div>
                <div style={{height:3,background:T.surf3,borderRadius:99,overflow:"hidden"}}>
                  <div style={{height:"100%",width:`${dailyPct*100}%`,background:dailyComplete?GREEN:BLUE,borderRadius:99,transition:"width 0.4s ease"}}/>
                </div>
              </div>
              <div style={{background:T.surf,border:`1px solid ${dayStreak>=7?GOLD+"44":T.border}`,borderRadius:14,padding:"12px 14px"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <svg width="14" height="16" viewBox="0 0 14 18" fill="none">
                      <path d="M7 0C7 0 4 4 4 7C4 7 2 6 2 4C2 4 0 6.5 0 9.5C0 13.09 3.13 16 7 16C10.87 16 14 13.09 14 9.5C14 6.5 12 4 12 4C12 6 10 7 10 7C10 4 7 0 7 0Z" fill={dayStreak>=7?GOLD:"#f97316"}/>
                      <path d="M7 8C7 8 5.5 10 5.5 11.5C5.5 12.88 6.12 14 7 14C7.88 14 8.5 12.88 8.5 11.5C8.5 10 7 8 7 8Z" fill="white" opacity="0.7"/>
                    </svg>
                    <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.2,textTransform:"uppercase"}}>{t("streak")}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:3,background:`${GOLD}18`,border:`1px solid ${GOLD}33`,borderRadius:99,padding:"1px 7px"}}>
                    <span style={{fontSize:10}}>🔷</span>
                    <span style={{fontSize:9,fontWeight:800,color:GOLD,fontFamily:FM}}>+{GEMS_LOGIN}</span>
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"baseline",gap:4,marginBottom:8}}>
                  <span style={{fontSize:20,fontWeight:800,color:dayStreak>=7?GOLD:T.text,fontFamily:FM}}>{dayStreak}</span>
                  <span style={{fontSize:11,color:T.muted}}>jour{dayStreak>1?"s":""}</span>
                  {dayStreak>=7&&<span>🔥</span>}
                </div>
                <div style={{display:"flex",gap:3}}>
                  {Array(7).fill(0).map((_,i)=>(
                    <div key={i} style={{flex:1,height:3,borderRadius:99,background:i<(dayStreak%7||7)?GOLD:T.surf3,transition:"background 0.3s"}}/>
                  ))}
                </div>
              </div>
            </div>

            {/* mini stats */}
            {(()=>{
              const r50ok=recentResults.filter(Boolean).length;
              const r50n=recentResults.length;
              const rolling=r50n>=5?Math.round(r50ok/r50n*100):null;
              const rollingColor=rolling==null?T.sub:rolling>75?GREEN:rolling>50?GOLD:RED;
              const bestColor=bestAll>=10?GOLD:bestAll>=5?GREEN:T.sub;
              const curColor=streak>=10?GOLD:streak>=5?GREEN:streak>0?BLUE:T.sub;
              return(
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,padding:"8px 16px 0"}}>
                  <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:14,padding:"10px 12px",textAlign:"center"}}>
                    <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.2,textTransform:"uppercase",marginBottom:3}}>Précision</div>
                    <div style={{fontSize:18,fontWeight:800,color:rollingColor,fontFamily:FM}}>{rolling!=null?`${rolling}%`:"—"}</div>
                    <div style={{fontSize:8,color:T.muted,marginTop:2}}>{r50n>=5?`${r50n} dern. q`:"Joue !"}</div>
                  </div>
                  <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:14,padding:"10px 12px",textAlign:"center"}}>
                    <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.2,textTransform:"uppercase",marginBottom:3}}>Meilleure série</div>
                    <div style={{fontSize:18,fontWeight:800,color:bestColor,fontFamily:FM}}>{bestAll||0}</div>
                    <div style={{fontSize:8,color:T.muted,marginTop:2}}>{bestAll>=10?"🔥 record":bestAll>=5?"⚡ bien":"—"}</div>
                  </div>
                  <div style={{background:T.surf,border:`1px solid ${T.border}`,borderRadius:14,padding:"10px 12px",textAlign:"center"}}>
                    <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.2,textTransform:"uppercase",marginBottom:3}}>Série en cours</div>
                    <div style={{fontSize:18,fontWeight:800,color:curColor,fontFamily:FM}}>{streak}</div>
                    <div style={{fontSize:8,color:T.muted,marginTop:2}}>{streak>=5?streakTier.label||"en feu":streak>0?"continue !":"—"}</div>
                  </div>
                </div>
              );
            })()}

            {/* streak bonus active */}
            {streakTier.label&&(
              <div style={{margin:"8px 16px 0",padding:"9px 14px",background:`${streakTier.color}12`,border:`1px solid ${streakTier.color}44`,borderRadius:12,display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontFamily:FM,fontSize:13,fontWeight:800,color:streakTier.color}}>{streakTier.label}</span>
                <span style={{fontSize:11,color:T.sub}}>multiplicateur actif — série de {streak}</span>
              </div>
            )}

            {/* Défis du jour avec tiers */}
            {(()=>{
              const challenges=getDailyChallenges(dailyChallKey);
              const allDone=challenges.every(ch=>(dailyChallProg[ch.type]||0)>=ch.target);
              return(
                <div style={{margin:"8px 16px 0",background:T.surf,border:`1px solid ${allDone?GOLD+"55":T.border}`,borderRadius:16,padding:"12px 14px"}}>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                    <div style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase"}}>{t("dailyChallenges")}</div>
                    {allDone&&<span style={{fontSize:10,color:GOLD,fontWeight:800}}>{t("allDone")}</span>}
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:10}}>
                    {challenges.map((ch,i)=>{
                      const progress=Math.min(dailyChallProg[ch.type]||0,ch.target);
                      const pct=progress/ch.target; const done=pct>=1;
                      const tc=TIER_COLORS[ch.tier];
                      return(
                        <div key={i}>
                          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                            <span style={{fontSize:9,fontWeight:800,color:tc,background:tc+"18",border:`1px solid ${tc}44`,borderRadius:99,padding:"1px 7px",flexShrink:0}}>{TIER_LABELS[ch.tier]}</span>
                            <span style={{fontSize:11,color:done?tc:T.text,flex:1,fontWeight:done?700:500}}>{(T18.challenges[ch.cid]||ch).desc}</span>
                            <span style={{fontFamily:FM,fontSize:10,color:done?tc:T.muted,fontWeight:700,flexShrink:0,display:"flex",alignItems:"center",gap:3}}>
                              {done?<span style={{color:GOLD}}>+{GEMS_TIER[ch.tier]}🔷</span>:<span>{Math.floor(progress)}/{ch.target} <span style={{opacity:0.5,fontSize:9}}>+{GEMS_TIER[ch.tier]}🔷</span></span>}
                            </span>
                          </div>
                          <div style={{height:4,background:T.surf3,borderRadius:99,overflow:"hidden"}}>
                            <div style={{height:"100%",width:`${pct*100}%`,background:done?tc:tc+"66",borderRadius:99,transition:"width 0.5s ease"}}/>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}



            {/* ── Question du jour (Wordle) ── */}
            {(()=>{
              const dqLabel=lang==="fr"?"Question du jour":lang==="pt"?"Questão do dia":lang==="es"?"Pregunta del día":lang==="it"?"Domanda del giorno":"Daily Question";
              return(
                <button
                  onClick={()=>setShowDailyQ(true)}
                  style={{margin:"8px 16px 0",background:T.surf,border:`1px solid ${PURPLE}44`,borderRadius:16,padding:"12px 14px",display:"flex",alignItems:"center",gap:12,cursor:"pointer",WebkitTapHighlightColor:"transparent",textAlign:"left",width:"calc(100% - 32px)"}}>
                  <div style={{width:40,height:40,borderRadius:12,background:`${PURPLE}18`,border:`1px solid ${PURPLE}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>
                    📅
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <span style={{fontSize:12,fontWeight:800,color:T.text}}>{dqLabel}</span>
                      {dailyQDone&&<span style={{fontSize:10,color:GREEN,fontWeight:700}}>✓</span>}
                      {!dailyQDone&&<span style={{fontSize:9,background:`${PURPLE}18`,color:PURPLE,borderRadius:99,padding:"1px 7px",fontFamily:FM,fontWeight:700}}>+15🔷</span>}
                    </div>
                    <div style={{fontSize:10,color:T.sub,marginTop:2}}>
                      {dailyQDone
                        ? (dailyQResult?.ok
                            ? (lang==="fr"?`Réussi en ${dailyQResult.time}s 🎉`:`Solved in ${dailyQResult.time}s 🎉`)
                            : (lang==="fr"?"Raté aujourd'hui — retente demain":"Missed today — try again tomorrow"))
                        : (lang==="fr"?"1 question unique · 1 chance · à partager":lang==="pt"?"1 questão única · 1 chance · para compartilhar":lang==="es"?"1 pregunta única · 1 oportunidad · para compartir":"1 unique question · 1 chance · share your result")}
                    </div>
                  </div>
                  <span style={{fontSize:18,color:T.muted}}>{dailyQDone?"›":"›"}</span>
                </button>
              );
            })()}

            {/* ── Leçons Duolingo-style ── */}
            {(()=>{
              const lessons=getLessonsForElo(elo);
              if(lessons.length===0) return null;
              const lessonLabel=lang==="fr"?"Leçons":lang==="pt"?"Lições":lang==="es"?"Lecciones":lang==="it"?"Lezioni":"Lessons";
              return(
                <div style={{margin:"8px 16px 0",background:T.surf,border:`1px solid ${T.border}`,borderRadius:16,padding:"12px 14px"}}>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                    <span style={{fontSize:9,color:T.sub,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase"}}>{lessonLabel}</span>
                    <span style={{fontSize:9,color:T.muted,fontFamily:FM}}>{completedLessons.size}/{lessons.length} ✓</span>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:8}}>
                    {lessons.map(l=>{
                      const done=completedLessons.has(l.id);
                      const lTitle=(l.title[lang]||l.title.en);
                      return(
                        <button key={l.id} onClick={()=>setShowLesson(l)}
                          style={{display:"flex",alignItems:"center",gap:10,background:done?`${l.color}10`:T.surf2,
                            border:`1px solid ${done?l.color+"44":T.border}`,borderRadius:12,padding:"10px 12px",
                            cursor:"pointer",WebkitTapHighlightColor:"transparent",textAlign:"left"}}>
                          <div style={{width:36,height:36,borderRadius:10,background:`${l.color}20`,border:`1px solid ${l.color}44`,
                            display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0,
                            opacity:done?1:0.7}}>
                            {done?"✓":l.icon}
                          </div>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{fontSize:12,fontWeight:700,color:done?l.color:T.text}}>{lTitle}</div>
                            <div style={{fontSize:10,color:T.muted,marginTop:2,fontFamily:FM}}>
                              {done
                                ?(lang==="fr"?"Terminée · Rejouer":lang==="pt"?"Concluída · Repetir":lang==="es"?"Completada · Repetir":"Done · Replay")
                                :(lang==="fr"?"3 slides + 3 exercices · +8🔷":lang==="pt"?"3 slides + 3 exercícios · +8🔷":lang==="es"?"3 diapositivas + 3 ejercicios · +8🔷":"3 slides + 3 exercises · +8🔷")}
                            </div>
                          </div>
                          <span style={{fontSize:14,color:l.color}}>›</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* ── Notification banner ── */}
            {showNotifBanner&&(
              <div style={{margin:"8px 16px 0",background:T.surf,border:`1px solid ${BLUE}44`,borderRadius:16,padding:"12px 14px",display:"flex",alignItems:"center",gap:12}}>
                <span style={{fontSize:22,flexShrink:0}}>🔔</span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12,fontWeight:700,color:T.text,marginBottom:3}}>
                    {lang==="fr"?"Ne casse pas ta série !":lang==="pt"?"Não quebre sua sequência!":lang==="es"?"¡No rompas tu racha!":"Don't break your streak!"}
                  </div>
                  <div style={{fontSize:10,color:T.sub}}>
                    {lang==="fr"?"Active les rappels quotidiens":lang==="pt"?"Ativar lembretes diários":lang==="es"?"Activar recordatorios diarios":"Enable daily reminders"}
                  </div>
                </div>
                <div style={{display:"flex",gap:6}}>
                  <button onClick={()=>setShowNotifBanner(false)} style={{background:"none",border:`1px solid ${T.border}`,borderRadius:8,padding:"5px 10px",fontSize:10,color:T.muted,cursor:"pointer",WebkitTapHighlightColor:"transparent"}}>✕</button>
                  <button onClick={requestNotifPermission} style={{background:BLUE,border:"none",borderRadius:8,padding:"5px 12px",fontSize:10,fontWeight:700,color:"#fff",cursor:"pointer",WebkitTapHighlightColor:"transparent"}}>
                    {lang==="fr"?"Activer":lang==="pt"?"Ativar":lang==="es"?"Activar":"Enable"}
                  </button>
                </div>
              </div>
            )}

            <div style={{flex:1}}/>

            {/* temps info */}
            <div style={{padding:"0 16px 6px",textAlign:"center"}}>
              <span style={{fontSize:10,color:T.muted,fontFamily:FM}}>{getTimeLimit(elo)}s par question à cet Elo</span>
            </div>

            {/* Bottom nav */}
            <div style={{padding:"0 16px 32px",display:"flex",flexDirection:"column",gap:8}}>
              <button onClick={()=>startGame(true)} style={{background:rank.color,boxShadow:`0 6px 28px ${rank.color}55`,color:dark?"#000":"#fff",border:"none",borderRadius:16,padding:"18px",fontSize:16,fontWeight:800,cursor:"pointer",fontFamily:FF,WebkitTapHighlightColor:"transparent",letterSpacing:0.3}}>
                {t("play")}
              </button>
              <button onClick={()=>startGame(false)} style={{background:T.surf,border:`1px solid ${T.border}`,color:T.text,borderRadius:14,padding:"14px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:FF,WebkitTapHighlightColor:"transparent"}}>
                {t("train")}
              </button>
              {Object.keys(allTypeStats).length>=1&&(()=>{
                const groups=groupTypeStats(allTypeStats);
                const types=Object.entries(groups).filter(([,s])=>s.total>=3).sort((a,b)=>a[1].ok/a[1].total-b[1].ok/b[1].total);
                if(types.length<1) return null;
                return(
                  <div style={{background:T.surf2,border:`1px solid ${RED}33`,borderRadius:13,padding:"12px 14px"}}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4}}>
                      <span style={{fontSize:12,fontWeight:800,color:T.text}}>{t("drillTitle")}</span>
                      <span style={{fontSize:8,color:T.muted,fontFamily:FM}}>{t("drillSub")}</span>
                    </div>
                    <div style={{fontSize:10,color:T.sub,marginBottom:10,lineHeight:1.4}}>
                      {t("drillDesc")} <span style={{color:RED,fontWeight:700}}>{t("drillRed")}</span> {t("drillWeakLegend")}, <span style={{color:GOLD,fontWeight:700}}>{t("drillOrange")}</span> {t("drillMidLegend")}, <span style={{color:GREEN,fontWeight:700}}>{t("drillGreen")}</span> {t("drillGoodLegend")}.
                    </div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                      {types.slice(0,6).map(([g,s])=>{
                        const rate=Math.round(s.ok/s.total*100);
                        const col=rate<50?RED:rate<70?GOLD:GREEN;
                        return(
                          <button key={g} onClick={()=>startGame(false,g)}
                            style={{background:`${col}15`,border:`1px solid ${col}55`,borderRadius:10,padding:"7px 12px",fontSize:11,fontWeight:700,color:col,cursor:"pointer",fontFamily:FF,WebkitTapHighlightColor:"transparent",display:"flex",flexDirection:"column",alignItems:"center",gap:2,minWidth:64}}>
                            <span>{TYPE_GROUP_LABEL[g]||g}</span>
                            <span style={{fontSize:10,fontFamily:FM,fontWeight:800}}>{rate}%</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
              {/* 2-tab row */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:2}}>
                <button onClick={()=>navigateTo("stats","right")} style={{background:T.surf2,border:`1px solid ${T.border}`,color:T.sub,borderRadius:13,padding:"11px 8px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:FF,WebkitTapHighlightColor:"transparent",display:"flex",alignItems:"center",justifyContent:"center",gap:5}}>
                  {t("statsNav")}
                </button>
                <button onClick={()=>navigateTo("history","right")} style={{background:T.surf2,border:`1px solid ${qHistory.length>0?RED+"44":T.border}`,color:qHistory.length>0?T.text:T.sub,borderRadius:13,padding:"11px 8px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:FF,WebkitTapHighlightColor:"transparent",display:"flex",alignItems:"center",justifyContent:"center",gap:5,position:"relative"}}>
                  {t("historyNav")}
                  {qHistory.length>0&&<span style={{position:"absolute",top:6,right:8,fontSize:9,fontFamily:FM,color:T.muted}}>{qHistory.length}</span>}
                </button>
              </div>
            </div>
          </div>
        );
      })()}
      {/* ══════════════════════ REVISION ════════════════════════════ */}
      {screen==="revision"&&(
        <RevisionScreen
          queue={revisionQueue}
          dark={dark}
          numKey={numKey}
          onDone={()=>{setRevisionQueue([]);navigateTo("home","left");}}
          sound={sound}
          haptic={haptic}
          T={T}
        />
      )}

      </div>
    </>
  );
}

const CSS=`
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap');
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}
  html,body{margin:0;padding:0;height:100%;}
  button:focus{outline:none;}
  button:focus-visible{outline:2px solid #4f7ef8;outline-offset:2px;border-radius:8px;}
  ::-webkit-scrollbar{display:none;}

  /* ── Portrait lock ── */
  #landscape-block{display:none;}
  @media screen and (orientation:landscape) and (max-height:500px){
    #landscape-block{
      display:flex;position:fixed;inset:0;z-index:999;
      background:#09090f;color:#eeeef5;
      flex-direction:column;align-items:center;justify-content:center;gap:12px;
      font-family:"Syne",sans-serif;
    }
    #app-root{display:none;}
  }

  /* ── Accessibility ── */
  @media (prefers-reduced-motion:reduce){
    *{animation-duration:0.01ms!important;transition-duration:0.01ms!important;}
  }
  @media (prefers-contrast:more){
    *{border-color:rgba(255,255,255,0.3)!important;}
  }

  /* ── Animations ── */
  @keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}60%{transform:translateX(8px)}}
  @keyframes floatUp{0%{opacity:1;transform:translateY(0) scale(1.1)}100%{opacity:0;transform:translateY(-40px) scale(0.9)}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes slideUp{from{transform:translateY(60px);opacity:0}to{transform:translateY(0);opacity:1}}
  @keyframes slideInRight{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:translateX(0)}}
  @keyframes slideInLeft{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:translateX(0)}}
  @keyframes slideDown{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:translateY(0)}}
  @keyframes questionIn{from{opacity:0;transform:translateY(10px) scale(0.95)}to{opacity:1;transform:translateY(0) scale(1)}}
`;


// Homepage copy. `en` is the main site; `cl` is the conlang clone served at /cl.
// Section `body` paragraphs are HTML, so links work (only ever put your own text here; it is inserted as-is).
// Optional `media` goes under the text: one { src, alt } is a photo, several are a slideshow.

export const en = {
    lang: "en",
    sections: [
        {
            word: "think",
            heading: "Hello",
            body: [
                "I'm Matthieu. I am a student at <a href=\"https://ucsd.edu\">UC San Diego</a>, where I help lead <a href=\"https://sdx.community\">SDx</a> and <a href=\"https://trussforum.org\">Truss</a>.",
                "Previously, I've worked at <a href=\"https://trymeadow.xyz\">Meadow Cognition</a> and <a href=\"https://lawnly.com\">Lawnly</a>, and I am currently employed by <a href=\"https://parafi.com\">ParaFi Capital</a>."
            ],
        },
        {
            word: "dream",
            heading: "Currently,",
            body: [
                "I'm working on building <a href=\"https://signalor.app\">Signalor</a>, a platform for monitoring voices across the internet. What are people talking about, and how do they feel about it?"
            ],
            media: [{ src: "/images/signalor.png", alt: "Signalor" }, { src: "/images/signalor2.png", alt: "New Signalor homescreen" }],
        },
        {
            word: "explore",
            heading: "When not at my desk",
            body: [
                "If I'm not sitting at my desk working, you'll find me outside, probably at the beach.",
                "People spend so much time indoors, I think I would combust if I didn't spend enough time outside."
            ],
            media: [{ src: "/images/beach.jpg", alt: "Beach" }, { src: "/images/beach2.jpg", alt: "Also beach" }, { src: "/images/beach3.jpg", alt: "More beach" }],
        },
        {
            word: "build",
            heading: "Projects",
            body: [
                "I love building things, so I build often. Recent projects include <a href=\"https://forge.sojs.dev\">video game engines</a>, <a href=\"https://sojs.dev/ants\">ant behavior simulations</a>, and <a href=\"https://devpost.com/software/outcast-virus\">drone autonomy platforms</a>."
            ],
            media: [
                { src: "/images/forge.png", alt: "Forge Engine" },
                { src: "/images/ccported.png", alt: "CCPorted" },
                { src: "/images/ants.png", alt: "Ants" },
                { src: "/images/combatos.png", alt: "COMBATOS" },
            ],
        },
        {
            word: "research",
            heading: "Truss Forum",
            body: [
                "Recently, I have been working on forming <a href=\"https://trussforum.org\">a research coalition</a>. I wanted to do some research on LLMs and their creativity, but I could not find a lab that interested me. With Truss, each member provides credibility to the other members, as a whole much stronger than a single independent researcher."
            ],
            media: [{ src: "/images/truss.png", alt: "Truss Forum" }],
        },
    ],
    lead: "And all there is<br />left to do is",
    leadLabel: "And all there is left to do is",
    introLabel: "Introduction",
    scroll: "Scroll to continue",
    afterTitle: "Since you've scrolled this far",
    afterBody: "I'd love to hear from you, reach out at matthieu fuller [at] gmail. Open to ideas, projects and conversation.",
    afterResume: "Or, <a href=\"/resume.html\">take a peek my resume</a>",
    linksLabel: "Links",
    visitTruss: "Visit Truss Forum",
    visitSignalor: "Visit Signalor",
    thanks: "Thanks for stopping by",
    // Panel1 header
    headerDesc: "UCSD CS &amp; Math &middot; Building <a href=\"https://signalor.app\" target=\"_blank\" rel=\"noreferrer\">Signalor</a> &middot; Engineer",
    resume: "Resume",
    // ProjectSpinner
    projectsLabel: "Projects",
    projectsHeading: "Projects...",
    projects: {}, // title -> { award?, description? } overrides; empty = Panel3's own text, no description shown
};

// Conventions (grammar notes leave these open): SOV; adjectives and ʼax/vo/pan phrases follow the noun;
// postpositions; compounds modifier-first and written as separate words; object nouns take -ka; names stay as-is.
// Word-by-word glosses and the translator round-trip are in ling005lang/site-translation.md.
export const cl = {
    lang: "art",
    sections: [
        {
            word: "kanasū",
            heading: "Gemo",
            body: [
                "Mi Matthieu tona. Mi <a href=\"https://ucsd.edu\">UC San Diego</a> bʼi blus tona, kli so bʼi mi <a href=\"https://sdx.community\">SDx</a>ka kli <a href=\"https://trussforum.org\">Truss</a>ka tul xōxa.",
                "Zəŋe, mi <a href=\"https://trymeadow.xyz\">Meadow Cognition</a> kli <a href=\"https://lawnly.com\">Lawnly</a> bʼi selma toni, kli glata <a href=\"https://parafi.com\">ParaFi Capital</a> dʼæ slostulal."
            ],
        },
        {
            word: "pandan",
            heading: "Glata,",
            body: [
                "Mi <a href=\"https://signalor.app\">Signalor</a>ka slixa. Signalor dux tonal: ti plām xu smifka wo ʼax plisial. Wo do vo hoxlual, kli mə̄ ti vo do ghæmka bofal?"
            ],
            media: [{ src: "/images/signalor.png", alt: "Signalor" }, { src: "/images/signalor2.png", alt: "Signalor bʼūha ke" }],
        },
        {
            word: "glovæx",
            heading: "Ve omi",
            body: [
                "Vol mi pəl am nu gana, īs dʼæ ko plōta lēmem, ʼun bīʃ bʼi.",
                "Wo ko gliəl blalka tibo ʼax vəmal. Mi kanasūa: vol mi ko plōta tiboka gæmol nu vəma, mi plə bali bʼua."
            ],
            media: [{ src: "/images/beach.jpg", alt: "Bīʃ" }, { src: "/images/beach2.jpg", alt: "Bīʃ nox" }, { src: "/images/beach3.jpg", alt: "Bīʃ ghas" }],
        },
        {
            word: "slix",
            heading: "Pefal",
            body: [
                "Mi foshka slix kōla, vā mi semil slixa. Pefal foslī <a href=\"https://forge.sojs.dev\">glīm duxka</a>, <a href=\"https://sojs.dev/ants\">ant smalofam kumika</a>, kli <a href=\"https://devpost.com/software/outcast-virus\">gawa sæghudʼəm klex duxka</a> vilaal."
            ],
            media: [
                { src: "/images/forge.png", alt: "Forge Engine" },
                { src: "/images/ccported.png", alt: "CCPorted" },
                { src: "/images/ants.png", alt: "Ants" },
                { src: "/images/combatos.png", alt: "COMBATOS" },
            ],
        },
        {
            word: "plinə",
            heading: "Truss Forum",
            body: [
                "Glī, mi <a href=\"https://trussforum.org\">plinə ʼadʼulun</a>ka klitua. Mi slētlo kumi glæm kli klitu dax mə̄ ʼax vo plinəka veko hæli, ə mi plinə doblamka slēnupi lēm nu dui. Truss pla, tēsnān snal snal ŋoxāl ki nelka zæmīal. ʼAdʼulun ghol zi kluŋ tonal, ə plinə pon sīgle sen kluŋ nu tonal."
            ],
            media: [{ src: "/images/truss.png", alt: "Truss Forum" }],
        },
    ],
    lead: "Kli glata,<br />sīləm:",
    leadLabel: "Kli glata, sīləm:",
    introLabel: "Gemo",
    scroll: "Wuiŋpam",
    afterTitle: "Īs zi bʼif luim",
    afterBody: "Mi īs dʼōn ŋus kōl bʼua: matthieu fuller [at] gmail bʼi dʼæ glūpam. Mi smika, pefalka kli revolka hæla.",
    afterResume: "O, <a href=\"/resume.html\">ve baŋika blūmpam</a>",
    linksLabel: "Klasu",
    visitTruss: "Truss Forumka dlōgapam",
    visitSignalor: "Signalorka dlōgapam",
    thanks: "Mi īs tæləma, bʼa īs somi vesim",
    headerDesc: "UCSD smawās plinə kli klænom plinə &middot; <a href=\"https://signalor.app\" target=\"_blank\" rel=\"noreferrer\">Signalor</a>ka slixa &middot; wal",
    resume: "Ve baŋi",
    projectsLabel: "Pefal",
    projectsHeading: "Pefal...",
    projects: {
        "Signalor": { description: "Signalor kə̄fon pon pan slidʼæf plinəka ghas wǣlo vekoal." },
        "CCPorted": { award: "vēx dūŋ pluziŋ, zol bloblo", description: "Bʼūha glīmka plupam." },
        "COMBATOS": { award: "xū, DS3 x Bow Capital Hackathon", description: "Smawās gawa sæghudʼəm pan: smēŋ glaŋ, ti sen lual." },
        "SODIUM": { award: "xū, UCSD DiamondHacks", description: "Hōf sæmi sæghudʼəm." },
        "Sawjess": { description: "Kumi kli vənslif: bʼōn hə̄x pæmel?" },
        "Ants": { description: "Ant kumi, faŋ gumel." },
        "Truss": { description: "Plinə ʼadʼulun: ti plinə ke xu dəduenəuxka lēmal." },
        "Company Evidence Index": { description: "Baŋi bʼax dlōm vəm ʼax vo, kə̄fon pon pan." },
        "WorldVis": { description: "Tibo baŋi: bloblo tī plif xu." },
        "Forge Engine": { description: "HTML glīm dux. Mi lanu slixi." },
        "sojs.dev": { description: "Sa plām sālu." },
        "AdHoc": { description: "Klīf bʼax plām hax: ti zæŋka glænal." },
        "Bullish Forge": { description: "Slæx baŋka həspam. Ti Twitterka gləal, smika plete lēmal, kli smawāska ke slixal. (Sæghudʼəm sū zef veko ko)" },
        "Mural": { description: "Wo hāfi vənslifka klual." },
        "Interceptor": { description: "Mōnblon plām sāluka bizo vekopam." },
        "Startup Incubator Website": { description: "Vəm ke UCSD ʼax, plām sālu xu." },
        "Triton Trading Group Website": { description: "Glata meglix plām sāluka blūal." },
        "Ghost Device": { description: "Klæf kləmevu." },
        "WorldHacks": { description: "Blu tīka pəx plif xu kōnifa. (Blu ti glata slixa.)" },
        "Thead Mover Bot": { description: "Discord ʼadʼulun klex." },
        "BallZ": { description: "Gal blāska nu blenkipal!" },
        "TSFGOKT": { description: "Bʼeŋ tini sēl īs nu blenkipal!" },
        "Sisyphian Game": { description: "Īs Sisyphus tonam, kli plūīka pūam." },
        "Lawnly": { description: "Fākle smawās glēs sæmi plūden pan." },
    },
};

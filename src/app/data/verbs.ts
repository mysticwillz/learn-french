export type Pronoun = "je" | "tu" | "il" | "elle" | "nous" | "vous" | "ils" | "elles";

export interface Verb {
  verb: string;
  meaning: string;
  conjugation: Record<Pronoun, string>;
}

export const verbs: Verb[] = [

    {
        "verb": "être",
        "meaning": "to be",
        "conjugation": {
            "je": "suis",
            "tu": "es",
            "il": "est",
            "elle": "est",
            "nous": "sommes",
            "vous": "êtes",
            "ils": "sont",
            "elles": "sont"
        }
    },
    {
        "verb": "avoir",
        "meaning": "to have",
        "conjugation": {
            "je": "ai",
            "tu": "as",
            "il": "a",
            "elle": "a",
            "nous": "avons",
            "vous": "avez",
            "ils": "ont",
            "elles": "ont"
        }
    },
    {
        "verb": "aller",
        "meaning": "to go",
        "conjugation": {
            "je": "vais",
            "tu": "vas",
            "il": "va",
            "elle": "va",
            "nous": "allons",
            "vous": "allez",
            "ils": "vont",
            "elles": "vont"
        }
    },
    {
        "verb": "faire",
        "meaning": "to do/make",
        "conjugation": {
            "je": "fais",
            "tu": "fais",
            "il": "fait",
            "elle": "fait",
            "nous": "faisons",
            "vous": "faites",
            "ils": "font",
            "elles": "font"
        }
    },
    {
        "verb": "dire",
        "meaning": "to say",
        "conjugation": {
            "je": "dis",
            "tu": "dis",
            "il": "dit",
            "elle": "dit",
            "nous": "disons",
            "vous": "dites",
            "ils": "disent",
            "elles": "disent"
        }
    },
    {
        "verb": "pouvoir",
        "meaning": "can/to be able to",
        "conjugation": {
            "je": "peux",
            "tu": "peux",
            "il": "peut",
            "elle": "peut",
            "nous": "pouvons",
            "vous": "pouvez",
            "ils": "peuvent",
            "elles": "peuvent"
        }
    },
    {
        "verb": "vouloir",
        "meaning": "to want",
        "conjugation": {
            "je": "veux",
            "tu": "veux",
            "il": "veut",
            "elle": "veut",
            "nous": "voulons",
            "vous": "voulez",
            "ils": "veulent",
            "elles": "veulent"
        }
    },
    {
        "verb": "savoir",
        "meaning": "to know",
        "conjugation": {
            "je": "sais",
            "tu": "sais",
            "il": "sait",
            "elle": "sait",
            "nous": "savons",
            "vous": "savez",
            "ils": "savent",
            "elles": "savent"
        }
    },
    {
        "verb": "voir",
        "meaning": "to see",
        "conjugation": {
            "je": "vois",
            "tu": "vois",
            "il": "voit",
            "elle": "voit",
            "nous": "voyons",
            "vous": "voyez",
            "ils": "voient",
            "elles": "voient"
        }
    },
    {
        "verb": "venir",
        "meaning": "to come",
        "conjugation": {
            "je": "viens",
            "tu": "viens",
            "il": "vient",
            "elle": "vient",
            "nous": "venons",
            "vous": "venez",
            "ils": "viennent",
            "elles": "viennent"
        }
    },
    {
        "verb": "devoir",
        "meaning": "must/to have to",
        "conjugation": {
            "je": "dois",
            "tu": "dois",
            "il": "doit",
            "elle": "doit",
            "nous": "devons",
            "vous": "devez",
            "ils": "doivent",
            "elles": "doivent"
        }
    },
    {
        "verb": "prendre",
        "meaning": "to take",
        "conjugation": {
            "je": "prends",
            "tu": "prends",
            "il": "prend",
            "elle": "prend",
            "nous": "prenons",
            "vous": "prenez",
            "ils": "prennent",
            "elles": "prennent"
        }
    },
    {
        "verb": "parler",
        "meaning": "to speak",
        "conjugation": {
            "je": "parle",
            "tu": "parles",
            "il": "parle",
            "elle": "parle",
            "nous": "parlons",
            "vous": "parlez",
            "ils": "parlent",
            "elles": "parlent"
        }
    },
    {
        "verb": "aimer",
        "meaning": "to like/love",
        "conjugation": {
            "je": "aime",
            "tu": "aimes",
            "il": "aime",
            "elle": "aime",
            "nous": "aimons",
            "vous": "aimez",
            "ils": "aiment",
            "elles": "aiment"
        }
    },
    {
        "verb": "penser",
        "meaning": "to think",
        "conjugation": {
            "je": "pense",
            "tu": "penses",
            "il": "pense",
            "elle": "pense",
            "nous": "pensons",
            "vous": "pensez",
            "ils": "pensent",
            "elles": "pensent"
        }
    },
    {
        "verb": "manger",
        "meaning": "to eat",
        "conjugation": {
            "je": "mange",
            "tu": "manges",
            "il": "mange",
            "elle": "mange",
            "nous": "mangeons",
            "vous": "mangez",
            "ils": "mangent",
            "elles": "mangent"
        }
    },
    {
        "verb": "boire",
        "meaning": "to drink",
        "conjugation": {
            "je": "bois",
            "tu": "bois",
            "il": "boit",
            "elle": "boit",
            "nous": "buvons",
            "vous": "buvez",
            "ils": "boivent",
            "elles": "boivent"
        }
    },
    {
        "verb": "dormir",
        "meaning": "to sleep",
        "conjugation": {
            "je": "dors",
            "tu": "dors",
            "il": "dort",
            "elle": "dort",
            "nous": "dormons",
            "vous": "dormez",
            "ils": "dorment",
            "elles": "dorment"
        }
    },
    {
        "verb": "travailler",
        "meaning": "to work",
        "conjugation": {
            "je": "travaille",
            "tu": "travailles",
            "il": "travaille",
            "elle": "travaille",
            "nous": "travaillons",
            "vous": "travaillez",
            "ils": "travaillent",
            "elles": "travaillent"
        }
    },
    {
        "verb": "étudier",
        "meaning": "to study",
        "conjugation": {
            "je": "étudie",
            "tu": "étudies",
            "il": "étudie",
            "elle": "étudie",
            "nous": "étudions",
            "vous": "étudiez",
            "ils": "étudient",
            "elles": "étudient"
        }
    },
    {
        "verb": "jouer",
        "meaning": "to play",
        "conjugation": {
            "je": "joue",
            "tu": "joues",
            "il": "joue",
            "elle": "joue",
            "nous": "jouons",
            "vous": "jouez",
            "ils": "jouent",
            "elles": "jouent"
        }
    }
    ,
    {
        "verb": "lire",
        "meaning": "to read",
        "conjugation": {
            "je": "lis",
            "tu": "lis",
            "il": "lit",
            "elle": "lit",
            "nous": "lisons",
            "vous": "lisez",
            "ils": "lisent",
            "elles": "lisent"
        }
    },
    {
        "verb": "écrire",
        "meaning": "to write",
        "conjugation": {
            "je": "écris",
            "tu": "écris",
            "il": "écrit",
            "elle": "écrit",
            "nous": "écrivons",
            "vous": "écrivez",
            "ils": "écrivent",
            "elles": "écrivent"
        }
    },
    {
        "verb": "écouter",
        "meaning": "to listen",
        "conjugation": {
            "je": "écoute",
            "tu": "écoutes",
            "il": "écoute",
            "elle": "écoute",
            "nous": "écoutons",
            "vous": "écoutez",
            "ils": "écoutent",
            "elles": "écoutent"
        }
    },
    {
        "verb": "regarder",
        "meaning": "to watch/look",
        "conjugation": {
            "je": "regarde",
            "tu": "regardes",
            "il": "regarde",
            "elle": "regarde",
            "nous": "regardons",
            "vous": "regardez",
            "ils": "regardent",
            "elles": "regardent"
        }
    },
    {
        "verb": "acheter",
        "meaning": "to buy",
        "conjugation": {
            "je": "achète",
            "tu": "achètes",
            "il": "achète",
            "elle": "achète",
            "nous": "achetons",
            "vous": "achetez",
            "ils": "achètent",
            "elles": "achètent"
        }
    },
    {
        "verb": "vendre",
        "meaning": "to sell",
        "conjugation": {
            "je": "vends",
            "tu": "vends",
            "il": "vend",
            "elle": "vend",
            "nous": "vendons",
            "vous": "vendez",
            "ils": "vendent",
            "elles": "vendent"
        }
    },
    {
        "verb": "ouvrir",
        "meaning": "to open",
        "conjugation": {
            "je": "ouvre",
            "tu": "ouvres",
            "il": "ouvre",
            "elle": "ouvre",
            "nous": "ouvrons",
            "vous": "ouvrez",
            "ils": "ouvrent",
            "elles": "ouvrent"
        }
    },
    {
        "verb": "fermer",
        "meaning": "to close",
        "conjugation": {
            "je": "ferme",
            "tu": "fermes",
            "il": "ferme",
            "elle": "ferme",
            "nous": "fermons",
            "vous": "fermez",
            "ils": "ferment",
            "elles": "ferment"
        }
    },
    {
        "verb": "attendre",
        "meaning": "to wait",
        "conjugation": {
            "je": "attends",
            "tu": "attends",
            "il": "attend",
            "elle": "attend",
            "nous": "attendons",
            "vous": "attendez",
            "ils": "attendent",
            "elles": "attendent"
        }
    },
    {
        "verb": "répondre",
        "meaning": "to answer",
        "conjugation": {
            "je": "réponds",
            "tu": "réponds",
            "il": "répond",
            "elle": "répond",
            "nous": "répondons",
            "vous": "répondez",
            "ils": "répondent",
            "elles": "répondent"
        }
    },
    {
        "verb": "comprendre",
        "meaning": "to understand",
        "conjugation": {
            "je": "comprends",
            "tu": "comprends",
            "il": "comprend",
            "elle": "comprend",
            "nous": "comprenons",
            "vous": "comprenez",
            "ils": "comprennent",
            "elles": "comprennent"
        }
    },
    {
        "verb": "apprendre",
        "meaning": "to learn",
        "conjugation": {
            "je": "apprends",
            "tu": "apprends",
            "il": "apprend",
            "elle": "apprend",
            "nous": "apprenons",
            "vous": "apprenez",
            "ils": "apprennent",
            "elles": "apprennent"
        }
    },
    {
        "verb": "enseigner",
        "meaning": "to teach",
        "conjugation": {
            "je": "enseigne",
            "tu": "enseignes",
            "il": "enseigne",
            "elle": "enseigne",
            "nous": "enseignons",
            "vous": "enseignez",
            "ils": "enseignent",
            "elles": "enseignent"
        }
    },
    {
        "verb": "marcher",
        "meaning": "to walk",
        "conjugation": {
            "je": "marche",
            "tu": "marches",
            "il": "marche",
            "elle": "marche",
            "nous": "marchons",
            "vous": "marchez",
            "ils": "marchent",
            "elles": "marchent"
        }
    },
    {
        "verb": "courir",
        "meaning": "to run",
        "conjugation": {
            "je": "cours",
            "tu": "cours",
            "il": "court",
            "elle": "court",
            "nous": "courons",
            "vous": "courez",
            "ils": "courent",
            "elles": "courent"
        }
    },
    {
        "verb": "partir",
        "meaning": "to leave",
        "conjugation": {
            "je": "pars",
            "tu": "pars",
            "il": "part",
            "elle": "part",
            "nous": "partons",
            "vous": "partez",
            "ils": "partent",
            "elles": "partent"
        }
    },
    {
        "verb": "arriver",
        "meaning": "to arrive",
        "conjugation": {
            "je": "arrive",
            "tu": "arrives",
            "il": "arrive",
            "elle": "arrive",
            "nous": "arrivons",
            "vous": "arrivez",
            "ils": "arrivent",
            "elles": "arrivent"
        }
    },
    {
        "verb": "rester",
        "meaning": "to stay",
        "conjugation": {
            "je": "reste",
            "tu": "restes",
            "il": "reste",
            "elle": "reste",
            "nous": "restons",
            "vous": "restez",
            "ils": "restent",
            "elles": "restent"
        }
    },
    {
        "verb": "trouver",
        "meaning": "to find",
        "conjugation": {
            "je": "trouve",
            "tu": "trouves",
            "il": "trouve",
            "elle": "trouve",
            "nous": "trouvons",
            "vous": "trouvez",
            "ils": "trouvent",
            "elles": "trouvent"
        }
    },
    {
        "verb": "perdre",
        "meaning": "to lose",
        "conjugation": {
            "je": "perds",
            "tu": "perds",
            "il": "perd",
            "elle": "perd",
            "nous": "perdons",
            "vous": "perdez",
            "ils": "perdent",
            "elles": "perdent"
        }
    }
    ,
    {
        "verb": "gagner",
        "meaning": "to win/earn",
        "conjugation": {
            "je": "gagne",
            "tu": "gagnes",
            "il": "gagne",
            "elle": "gagne",
            "nous": "gagnons",
            "vous": "gagnez",
            "ils": "gagnent",
            "elles": "gagnent"
        }
    },
    {
        "verb": "envoyer",
        "meaning": "to send",
        "conjugation": {
            "je": "envoie",
            "tu": "envoies",
            "il": "envoie",
            "elle": "envoie",
            "nous": "envoyons",
            "vous": "envoyez",
            "ils": "envoient",
            "elles": "envoient"
        }
    },
    {
        "verb": "recevoir",
        "meaning": "to receive",
        "conjugation": {
            "je": "reçois",
            "tu": "reçois",
            "il": "reçoit",
            "elle": "reçoit",
            "nous": "recevons",
            "vous": "recevez",
            "ils": "reçoivent",
            "elles": "reçoivent"
        }
    },
    {
        "verb": "porter",
        "meaning": "to wear/carry",
        "conjugation": {
            "je": "porte",
            "tu": "portes",
            "il": "porte",
            "elle": "porte",
            "nous": "portons",
            "vous": "portez",
            "ils": "portent",
            "elles": "portent"
        }
    },
    {
        "verb": "changer",
        "meaning": "to change",
        "conjugation": {
            "je": "change",
            "tu": "changes",
            "il": "change",
            "elle": "change",
            "nous": "changeons",
            "vous": "changez",
            "ils": "changent",
            "elles": "changent"
        }
    },
    {
        "verb": "utiliser",
        "meaning": "to use",
        "conjugation": {
            "je": "utilise",
            "tu": "utilises",
            "il": "utilise",
            "elle": "utilise",
            "nous": "utilisons",
            "vous": "utilisez",
            "ils": "utilisent",
            "elles": "utilisent"
        }
    },
    {
        "verb": "essayer",
        "meaning": "to try",
        "conjugation": {
            "je": "essaie",
            "tu": "essaies",
            "il": "essaie",
            "elle": "essaie",
            "nous": "essayons",
            "vous": "essayez",
            "ils": "essaient",
            "elles": "essaient"
        }
    },
    {
        "verb": "aider",
        "meaning": "to help",
        "conjugation": {
            "je": "aide",
            "tu": "aides",
            "il": "aide",
            "elle": "aide",
            "nous": "aidons",
            "vous": "aidez",
            "ils": "aident",
            "elles": "aident"
        }
    },
    {
        "verb": "appeler",
        "meaning": "to call",
        "conjugation": {
            "je": "appelle",
            "tu": "appelles",
            "il": "appelle",
            "elle": "appelle",
            "nous": "appelons",
            "vous": "appelez",
            "ils": "appellent",
            "elles": "appellent"
        }
    },
    {
        "verb": "commencer",
        "meaning": "to begin",
        "conjugation": {
            "je": "commence",
            "tu": "commences",
            "il": "commence",
            "elle": "commence",
            "nous": "commençons",
            "vous": "commencez",
            "ils": "commencent",
            "elles": "commencent"
        }
    },
    {
        "verb": "finir",
        "meaning": "to finish",
        "conjugation": {
            "je": "finis",
            "tu": "finis",
            "il": "finit",
            "elle": "finit",
            "nous": "finissons",
            "vous": "finissez",
            "ils": "finissent",
            "elles": "finissent"
        }
    },
    {
        "verb": "tomber",
        "meaning": "to fall",
        "conjugation": {
            "je": "tombe",
            "tu": "tombes",
            "il": "tombe",
            "elle": "tombe",
            "nous": "tombons",
            "vous": "tombez",
            "ils": "tombent",
            "elles": "tombent"
        }
    },
    {
        "verb": "monter",
        "meaning": "to go up/climb",
        "conjugation": {
            "je": "monte",
            "tu": "montes",
            "il": "monte",
            "elle": "monte",
            "nous": "montons",
            "vous": "montez",
            "ils": "montent",
            "elles": "montent"
        }
    },
    {
        "verb": "descendre",
        "meaning": "to go down",
        "conjugation": {
            "je": "descends",
            "tu": "descends",
            "il": "descend",
            "elle": "descend",
            "nous": "descendons",
            "vous": "descendez",
            "ils": "descendent",
            "elles": "descendent"
        }
    },
    {
        "verb": "entrer",
        "meaning": "to enter",
        "conjugation": {
            "je": "entre",
            "tu": "entres",
            "il": "entre",
            "elle": "entre",
            "nous": "entrons",
            "vous": "entrez",
            "ils": "entrent",
            "elles": "entrent"
        }
    },
    {
        "verb": "sortir",
        "meaning": "to go out",
        "conjugation": {
            "je": "sors",
            "tu": "sors",
            "il": "sort",
            "elle": "sort",
            "nous": "sortons",
            "vous": "sortez",
            "ils": "sortent",
            "elles": "sortent"
        }
    },
    {
        "verb": "rencontrer",
        "meaning": "to meet",
        "conjugation": {
            "je": "rencontre",
            "tu": "rencontres",
            "il": "rencontre",
            "elle": "rencontre",
            "nous": "rencontrons",
            "vous": "rencontrez",
            "ils": "rencontrent",
            "elles": "rencontrent"
        }
    },
    {
        "verb": "visiter",
        "meaning": "to visit",
        "conjugation": {
            "je": "visite",
            "tu": "visites",
            "il": "visite",
            "elle": "visite",
            "nous": "visitons",
            "vous": "visitez",
            "ils": "visitent",
            "elles": "visitent"
        }
    },
    {
        "verb": "habiter",
        "meaning": "to live/reside",
        "conjugation": {
            "je": "habite",
            "tu": "habites",
            "il": "habite",
            "elle": "habite",
            "nous": "habitons",
            "vous": "habitez",
            "ils": "habitent",
            "elles": "habitent"
        }
    },
    {
        "verb": "connaître",
        "meaning": "to know/be familiar with",
        "conjugation": {
            "je": "connais",
            "tu": "connais",
            "il": "connaît",
            "elle": "connaît",
            "nous": "connaissons",
            "vous": "connaissez",
            "ils": "connaissent",
            "elles": "connaissent"
        }
    },
    {
        "verb": "choisir",
        "meaning": "to choose",
        "conjugation": {
            "je": "choisis",
            "tu": "choisis",
            "il": "choisit",
            "elle": "choisit",
            "nous": "choisissons",
            "vous": "choisissez",
            "ils": "choisissent",
            "elles": "choisissent"
        }
    },
    {
        "verb": "remplir",
        "meaning": "to fill",
        "conjugation": {
            "je": "remplis",
            "tu": "remplis",
            "il": "remplit",
            "elle": "remplit",
            "nous": "remplissons",
            "vous": "remplissez",
            "ils": "remplissent",
            "elles": "remplissent"
        }
    },
    {
        "verb": "réussir",
        "meaning": "to succeed",
        "conjugation": {
            "je": "réussis",
            "tu": "réussis",
            "il": "réussit",
            "elle": "réussit",
            "nous": "réussissons",
            "vous": "réussissez",
            "ils": "réussissent",
            "elles": "réussissent"
        }
    },
    {
        "verb": "grandir",
        "meaning": "to grow",
        "conjugation": {
            "je": "grandis",
            "tu": "grandis",
            "il": "grandit",
            "elle": "grandit",
            "nous": "grandissons",
            "vous": "grandissez",
            "ils": "grandissent",
            "elles": "grandissent"
        }
    },
    {
        "verb": "réfléchir",
        "meaning": "to reflect/think",
        "conjugation": {
            "je": "réfléchis",
            "tu": "réfléchis",
            "il": "réfléchit",
            "elle": "réfléchit",
            "nous": "réfléchissons",
            "vous": "réfléchissez",
            "ils": "réfléchissent",
            "elles": "réfléchissent"
        }
    },
    {
        "verb": "obéir",
        "meaning": "to obey",
        "conjugation": {
            "je": "obéis",
            "tu": "obéis",
            "il": "obéit",
            "elle": "obéit",
            "nous": "obéissons",
            "vous": "obéissez",
            "ils": "obéissent",
            "elles": "obéissent"
        }
    },
    {
        "verb": "sourire",
        "meaning": "to smile",
        "conjugation": {
            "je": "souris",
            "tu": "souris",
            "il": "sourit",
            "elle": "sourit",
            "nous": "sourions",
            "vous": "souriez",
            "ils": "sourient",
            "elles": "sourient"
        }
    },
    {
        "verb": "mourir",
        "meaning": "to die",
        "conjugation": {
            "je": "meurs",
            "tu": "meurs",
            "il": "meurt",
            "elle": "meurt",
            "nous": "mourons",
            "vous": "mourez",
            "ils": "meurent",
            "elles": "meurent"
        }
    },
    {
        "verb": "rire",
        "meaning": "to laugh",
        "conjugation": {
            "je": "ris",
            "tu": "ris",
            "il": "rit",
            "elle": "rit",
            "nous": "rions",
            "vous": "riez",
            "ils": "rient",
            "elles": "rient"
        }
    },
    {
        "verb": "naître",
        "meaning": "to be born",
        "conjugation": {
            "je": "naîs",
            "tu": "naîs",
            "il": "naît",
            "elle": "naît",
            "nous": "naissons",
            "vous": "naissez",
            "ils": "naissent",
            "elles": "naissent"
        }
    },
    {
        "verb": "éteindre",
        "meaning": "to turn off/extinguish",
        "conjugation": {
            "je": "éteins",
            "tu": "éteins",
            "il": "éteint",
            "elle": "éteint",
            "nous": "éteignons",
            "vous": "éteignez",
            "ils": "éteignent",
            "elles": "éteignent"
        }
    },
    {
        "verb": "allumer",
        "meaning": "to turn on",
        "conjugation": {
            "je": "allume",
            "tu": "allumes",
            "il": "allume",
            "elle": "allume",
            "nous": "allumons",
            "vous": "allumez",
            "ils": "allument",
            "elles": "allument"
        }
    },
    {
        "verb": "décider",
        "meaning": "to decide",
        "conjugation": {
            "je": "décide",
            "tu": "décides",
            "il": "décide",
            "elle": "décide",
            "nous": "décidons",
            "vous": "décidez",
            "ils": "décident",
            "elles": "décident"
        }
    },
    {
        "verb": "espérer",
        "meaning": "to hope",
        "conjugation": {
            "je": "espère",
            "tu": "espères",
            "il": "espère",
            "elle": "espère",
            "nous": "espérons",
            "vous": "espérez",
            "ils": "espèrent",
            "elles": "espèrent"
        }
    },
    {
        "verb": "voyager",
        "meaning": "to travel",
        "conjugation": {
            "je": "voyage",
            "tu": "voyages",
            "il": "voyage",
            "elle": "voyage",
            "nous": "voyageons",
            "vous": "voyagez",
            "ils": "voyagent",
            "elles": "voyagent"
        }
    },

    {
        "verb": "payer",
        "meaning": "to pay",
        "conjugation": {
            "je": "paie",
            "tu": "paies",
            "il": "paie",
            "elle": "paie",
            "nous": "payons",
            "vous": "payez",
            "ils": "paient",
            "elles": "paient"
        }
    },
    {
        "verb": "coûter",
        "meaning": "to cost",
        "conjugation": {
            "je": "coûte",
            "tu": "coûtes",
            "il": "coûte",
            "elle": "coûte",
            "nous": "coûtons",
            "vous": "coûtez",
            "ils": "coûtent",
            "elles": "coûtent"
        }
    },
    {
        "verb": "augmenter",
        "meaning": "to increase",
        "conjugation": {
            "je": "augmente",
            "tu": "augmentes",
            "il": "augmente",
            "elle": "augmente",
            "nous": "augmentons",
            "vous": "augmentez",
            "ils": "augmentent",
            "elles": "augmentent"
        }
    },
    {
        "verb": "baisser",
        "meaning": "to lower/decrease",
        "conjugation": {
            "je": "baisse",
            "tu": "baisses",
            "il": "baisse",
            "elle": "baisse",
            "nous": "baissons",
            "vous": "baissez",
            "ils": "baissent",
            "elles": "baissent"
        }
    },
    {
        "verb": "expliquer",
        "meaning": "to explain",
        "conjugation": {
            "je": "explique",
            "tu": "explique",
            "il": "explique",
            "elle": "explique",
            "nous": "expliquons",
            "vous": "expliquez",
            "ils": "expliquent",
            "elles": "expliquent"
        }
    },
    {
        "verb": "demander",
        "meaning": "to ask",
        "conjugation": {
            "je": "demande",
            "tu": "demandes",
            "il": "demande",
            "elle": "demande",
            "nous": "demandons",
            "vous": "demandez",
            "ils": "demandent",
            "elles": "demandent"
        }
    },
    {
        "verb": "inviter",
        "meaning": "to invite",
        "conjugation": {
            "je": "invite",
            "tu": "invites",
            "il": "invite",
            "elle": "invite",
            "nous": "invitons",
            "vous": "invitez",
            "ils": "invitent",
            "elles": "invitent"
        }
    },
    {
        "verb": "accepter",
        "meaning": "to accept",
        "conjugation": {
            "je": "accepte",
            "tu": "acceptes",
            "il": "accepte",
            "elle": "accepte",
            "nous": "acceptons",
            "vous": "acceptez",
            "ils": "acceptent",
            "elles": "acceptent"
        }
    },
    {
        "verb": "refuser",
        "meaning": "to refuse",
        "conjugation": {
            "je": "refuse",
            "tu": "refuses",
            "il": "refuse",
            "elle": "refuse",
            "nous": "refusons",
            "vous": "refusez",
            "ils": "refusent",
            "elles": "refusent"
        }
    },
    {
        "verb": "partager",
        "meaning": "to share",
        "conjugation": {
            "je": "partage",
            "tu": "partages",
            "il": "partage",
            "elle": "partage",
            "nous": "partageons",
            "vous": "partagez",
            "ils": "partagent",
            "elles": "partagent"
        }
    },
    {
        "verb": "sauver",
        "meaning": "to save",
        "conjugation": {
            "je": "sauve",
            "tu": "sauves",
            "il": "sauve",
            "elle": "sauve",
            "nous": "sauvons",
            "vous": "sauvez",
            "ils": "sauvent",
            "elles": "sauvent"
        }
    },
    {
        "verb": "garder",
        "meaning": "to keep/guard",
        "conjugation": {
            "je": "garde",
            "tu": "gardes",
            "il": "garde",
            "elle": "garde",
            "nous": "gardons",
            "vous": "gardez",
            "ils": "gardent",
            "elles": "gardent"
        }
    },
    {
        "verb": "préparer",
        "meaning": "to prepare",
        "conjugation": {
            "je": "prépare",
            "tu": "prépares",
            "il": "prépare",
            "elle": "prépare",
            "nous": "préparons",
            "vous": "préparez",
            "ils": "préparent",
            "elles": "préparent"
        }
    },
    {
        "verb": "organiser",
        "meaning": "to organize",
        "conjugation": {
            "je": "organise",
            "tu": "organises",
            "il": "organise",
            "elle": "organise",
            "nous": "organisons",
            "vous": "organisez",
            "ils": "organisent",
            "elles": "organisent"
        }
    },
    {
        "verb": "construire",
        "meaning": "to build",
        "conjugation": {
            "je": "construis",
            "tu": "construis",
            "il": "construit",
            "elle": "construit",
            "nous": "construisons",
            "vous": "construisez",
            "ils": "construisent",
            "elles": "construisent"
        }
    },
    {
        "verb": "développer",
        "meaning": "to develop",
        "conjugation": {
            "je": "développe",
            "tu": "développes",
            "il": "développe",
            "elle": "développe",
            "nous": "développons",
            "vous": "développez",
            "ils": "développent",
            "elles": "développent"
        }
    },
    {
        "verb": "améliorer",
        "meaning": "to improve",
        "conjugation": {
            "je": "améliore",
            "tu": "améliores",
            "il": "améliore",
            "elle": "améliore",
            "nous": "améliorons",
            "vous": "améliorez",
            "ils": "améliorent",
            "elles": "améliorent"
        }
    },
    {
        "verb": "protéger",
        "meaning": "to protect",
        "conjugation": {
            "je": "protège",
            "tu": "protèges",
            "il": "protège",
            "elle": "protège",
            "nous": "protégeons",
            "vous": "protégez",
            "ils": "protègent",
            "elles": "protègent"
        }
    },
    {
        "verb": "réparer",
        "meaning": "to repair",
        "conjugation": {
            "je": "répare",
            "tu": "répares",
            "il": "répare",
            "elle": "répare",
            "nous": "réparons",
            "vous": "réparez",
            "ils": "réparent",
            "elles": "réparent"
        }
    }
    ,
    {
        "verb": "connecter",
        "meaning": "to connect",
        "conjugation": {
            "je": "connecte",
            "tu": "connectes",
            "il": "connecte",
            "elle": "connecte",
            "nous": "connectons",
            "vous": "connectez",
            "ils": "connectent",
            "elles": "connectent"
        }
    },
    {
        "verb": "déconnecter",
        "meaning": "to disconnect",
        "conjugation": {
            "je": "déconnecte",
            "tu": "déconnectes",
            "il": "déconnecte",
            "elle": "déconnecte",
            "nous": "déconnectons",
            "vous": "déconnectez",
            "ils": "déconnectent",
            "elles": "déconnectent"
        }
    },
    {
        "verb": "télécharger",
        "meaning": "to download",
        "conjugation": {
            "je": "télécharge",
            "tu": "télécharges",
            "il": "télécharge",
            "elle": "télécharge",
            "nous": "téléchargeons",
            "vous": "téléchargez",
            "ils": "téléchargent",
            "elles": "téléchargent"
        }
    },
    {
        "verb": "installer",
        "meaning": "to install",
        "conjugation": {
            "je": "installe",
            "tu": "installes",
            "il": "installe",
            "elle": "installe",
            "nous": "installons",
            "vous": "installez",
            "ils": "installent",
            "elles": "installent"
        }
    },
    {
        "verb": "supprimer",
        "meaning": "to delete/remove",
        "conjugation": {
            "je": "supprime",
            "tu": "supprimes",
            "il": "supprime",
            "elle": "supprime",
            "nous": "supprimons",
            "vous": "supprimez",
            "ils": "suppriment",
            "elles": "suppriment"
        }
    },
    {
        "verb": "sauvegarder",
        "meaning": "to save/backup",
        "conjugation": {
            "je": "sauvegarde",
            "tu": "sauvegardes",
            "il": "sauvegarde",
            "elle": "sauvegarde",
            "nous": "sauvegardons",
            "vous": "sauvegardez",
            "ils": "sauvegardent",
            "elles": "sauvegardent"
        }
    },
    {
        "verb": "charger",
        "meaning": "to load/charge",
        "conjugation": {
            "je": "charge",
            "tu": "charges",
            "il": "charge",
            "elle": "charge",
            "nous": "chargeons",
            "vous": "chargez",
            "ils": "chargent",
            "elles": "chargent"
        }
    },
    {
        "verb": "recharger",
        "meaning": "to recharge",
        "conjugation": {
            "je": "recharge",
            "tu": "recharges",
            "il": "recharge",
            "elle": "recharge",
            "nous": "rechargeons",
            "vous": "rechargez",
            "ils": "rechargent",
            "elles": "rechargent"
        }
    },
    {
        "verb": "cliquer",
        "meaning": "to click",
        "conjugation": {
            "je": "clique",
            "tu": "cliques",
            "il": "clique",
            "elle": "clique",
            "nous": "cliquons",
            "vous": "cliquez",
            "ils": "cliquent",
            "elles": "cliquent"
        }
    },
    {
        "verb": "taper",
        "meaning": "to type/strike",
        "conjugation": {
            "je": "tape",
            "tu": "tapes",
            "il": "tape",
            "elle": "tape",
            "nous": "tapons",
            "vous": "tapez",
            "ils": "tapent",
            "elles": "tapent"
        }
    },
    {
        "verb": "copier",
        "meaning": "to copy",
        "conjugation": {
            "je": "copie",
            "tu": "copies",
            "il": "copie",
            "elle": "copie",
            "nous": "copions",
            "vous": "copiez",
            "ils": "copient",
            "elles": "copient"
        }
    },
    {
        "verb": "coller",
        "meaning": "to paste",
        "conjugation": {
            "je": "colle",
            "tu": "colles",
            "il": "colle",
            "elle": "colle",
            "nous": "collons",
            "vous": "collez",
            "ils": "collent",
            "elles": "collent"
        }
    },
    {
        "verb": "sélectionner",
        "meaning": "to select",
        "conjugation": {
            "je": "sélectionne",
            "tu": "sélectionnes",
            "il": "sélectionne",
            "elle": "sélectionne",
            "nous": "sélectionnons",
            "vous": "sélectionnez",
            "ils": "sélectionnent",
            "elles": "sélectionnent"
        }
    },
    {
        "verb": "saisir",
        "meaning": "to enter/grasp",
        "conjugation": {
            "je": "saisis",
            "tu": "saisis",
            "il": "saisit",
            "elle": "saisit",
            "nous": "saisissons",
            "vous": "saisissez",
            "ils": "saisissent",
            "elles": "saisissent"
        }
    },
    {
        "verb": "déplacer",
        "meaning": "to move",
        "conjugation": {
            "je": "déplace",
            "tu": "déplaces",
            "il": "déplace",
            "elle": "déplace",
            "nous": "déplaçons",
            "vous": "déplacez",
            "ils": "déplacent",
            "elles": "déplacent"
        }
    },
    {
        "verb": "réinitialiser",
        "meaning": "to reset",
        "conjugation": {
            "je": "réinitialise",
            "tu": "réinitialises",
            "il": "réinitialise",
            "elle": "réinitialise",
            "nous": "réinitialisons",
            "vous": "réinitialisez",
            "ils": "réinitialisent",
            "elles": "réinitialisent"
        }
    },
    {
        "verb": "bloquer",
        "meaning": "to block",
        "conjugation": {
            "je": "bloque",
            "tu": "bloques",
            "il": "bloque",
            "elle": "bloque",
            "nous": "bloquons",
            "vous": "bloquez",
            "ils": "bloquent",
            "elles": "bloquent"
        }
    },
    {
        "verb": "débloquer",
        "meaning": "to unblock",
        "conjugation": {
            "je": "débloque",
            "tu": "débloques",
            "il": "débloque",
            "elle": "débloque",
            "nous": "débloquons",
            "vous": "débloquez",
            "ils": "débloquent",
            "elles": "débloquent"
        }
    }



];

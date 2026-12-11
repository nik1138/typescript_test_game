// Translated from i18n/en.js (standalone TypeScript question bank).
// type, topics and docUrl metadata are identical across locales; the official
// TypeScript handbook is English-only, so docUrl is not localized.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Qu’est-ce qu’une annotation de type en TypeScript ?",
    "options": [
      "Une vérification à l’exécution générée dans le JavaScript émis",
      "Un mot-clé spécial qui renomme une variable",
      "Un commentaire que TypeScript ignore pendant la vérification",
      "Un type explicite écrit après deux-points dans une déclaration"
    ],
    "correctIndex": 3,
    "explanation": "Une annotation de type s’écrit avec deux-points, comme dans let count: number, et indique au vérificateur le type prévu d’une déclaration. Les annotations sont effacées du JavaScript émis.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "types"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Quel type primitif représente les valeurs textuelles comme \"hello\" ?",
    "options": [
      "boolean",
      "string",
      "symbol",
      "number"
    ],
    "correctIndex": 1,
    "explanation": "Le type primitif string couvre les valeurs textuelles, qu’elles soient écrites entre guillemets ou produites par des expressions de gabarit.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Que signifie l’inférence de type en TypeScript ?",
    "options": [
      "Les types sont vérifiés uniquement pendant l’exécution du programme",
      "Chaque déclaration doit inclure une annotation de type",
      "Le compilateur déduit un type sans annotation explicite",
      "Le compilateur convertit toutes les valeurs en any"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript infère les types à partir des initialisateurs, des valeurs par défaut et du contexte lorsqu’aucune annotation n’est présente. Les annotations explicites restent utiles pour la clarté et les contrats.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Quel mot-clé déclare un alias réutilisable pour un type ?",
    "options": [
      "type",
      "declare",
      "interface",
      "enum"
    ],
    "correctIndex": 0,
    "explanation": "Le mot-clé type crée un nom pour toute expression de type, y compris les primitifs, les unions, les tuples et les formes d’objets.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Qu’est-ce qu’une interface décrit principalement ?",
    "options": [
      "La forme d’un objet, y compris ses membres",
      "L’ordre dans lequel le code s’exécute",
      "Le contenu d’un fichier JavaScript compilé",
      "L’adresse mémoire d’un objet"
    ],
    "correctIndex": 0,
    "explanation": "Une interface déclare les membres et les signatures de méthodes qu’une valeur doit posséder. TypeScript utilise le typage structurel pour décider si une valeur satisfait l’interface.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un type union ?",
    "options": [
      "Un type toujours inféré comme any",
      "Un type qui exige tous les types listés à la fois",
      "Un type dont la valeur peut être l’un de plusieurs types listés",
      "Un type qui ne peut contenir que des valeurs objets"
    ],
    "correctIndex": 2,
    "explanation": "Une union écrite avec une barre verticale permet à une valeur d’appartenir à l’un des types listés. Un rétrécissement est généralement nécessaire avant d’utiliser des membres propres à une branche.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un type intersection ?",
    "options": [
      "Un type qui choisit l’un de plusieurs types",
      "Un type qui supprime toutes les propriétés d’un objet",
      "Un type auquel aucune valeur ne peut jamais être assignée",
      "Un type qui combine les membres de plusieurs types"
    ],
    "correctIndex": 3,
    "explanation": "Une intersection écrite avec un esperluette exige qu’une valeur satisfasse chaque type constitutif à la fois, combinant ainsi leurs membres.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un type littéral ?",
    "options": [
      "Un type généré par le moteur JavaScript à l’exécution",
      "Un type qui accepte toute valeur numérique",
      "Un type qui ne s’applique qu’aux propriétés d’objets",
      "Un type représentant une valeur exacte plutôt qu’une large catégorie"
    ],
    "correctIndex": 3,
    "explanation": "Les types littéraux comme 10, \"red\" ou true représentent exactement cette valeur. Ils sont souvent combinés en unions pour modéliser un ensemble fixe de valeurs autorisées.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "En quoi un const enum diffère-t-il d’un enum ordinaire ?",
    "options": [
      "Un const enum est toujours déclaré dans une classe",
      "Un const enum ne peut contenir que des membres chaîne",
      "Un const enum ne peut pas être utilisé comme type",
      "Un const enum n’a pas d’objet runtime émis et utilise des valeurs insérées en ligne"
    ],
    "correctIndex": 3,
    "explanation": "Les enums ordinaires émettent un objet runtime, tandis que les const enums sont effacés et leurs valeurs sont insérées en ligne à la compilation lorsque preserveConstEnums est désactivé.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Pourquoi unknown est-il considéré plus sûr que any pour les valeurs provenant de sources externes ?",
    "options": [
      "Il permet un accès arbitraire aux propriétés sans vérifications",
      "Il exige un rétrécissement ou une assertion de type avant que la valeur puisse être utilisée",
      "Il n’accepte que les instances de classes",
      "Il convertit automatiquement les valeurs en chaînes"
    ],
    "correctIndex": 1,
    "explanation": "unknown est le pendant sûr de any du point de vue des types : il accepte toute valeur mais n’autorise presque aucune opération tant qu’une vérification ou une assertion n’a pas établi un type plus précis.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Que représente le type never ?",
    "options": [
      "Une valeur pas encore initialisée",
      "L’absence de toute valeur possible, souvent le type de retour d’une fonction qui lève toujours une erreur",
      "Toute valeur qui n’est pas un nombre",
      "Le même type que undefined"
    ],
    "correctIndex": 1,
    "explanation": "never est le type minimal : aucune valeur ne peut l’habiter. Les fonctions qui lèvent toujours une erreur ou ne retournent jamais sont inférées comme retournant never, et il est utile pour les vérifications exhaustives.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Que décrit le type de fonction (x: number) => string ?",
    "options": [
      "Une fonction prenant un nombre et retournant une chaîne",
      "Une variable chaîne contenant un nombre",
      "Une classe avec une méthode nommée x",
      "Une fonction retournant un nombre à partir d’un argument chaîne"
    ],
    "correctIndex": 0,
    "explanation": "Un type de fonction liste les types des paramètres à gauche de la flèche et le type de retour à droite ; cette signature accepte donc un nombre et retourne une chaîne.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Comment un paramètre optionnel s’écrit-il dans une signature de fonction ?",
    "options": [
      "Avec le mot-clé optional avant le paramètre",
      "Avec un point d’interrogation après le nom du paramètre",
      "Avec un signe égal avant le nom du paramètre",
      "Avec un astérisque avant le nom du paramètre"
    ],
    "correctIndex": 1,
    "explanation": "Un point d’interrogation après le nom, comme dans title?: string, rend un paramètre optionnel. À l’intérieur de la fonction, son type inclut undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Que collecte un paramètre de reste ?",
    "options": [
      "La valeur de retour d’une fonction",
      "Les propriétés de l’objet this",
      "Uniquement le premier argument passé à une fonction",
      "Tous les arguments restants dans un tableau"
    ],
    "correctIndex": 3,
    "explanation": "Un paramètre écrit avec trois points, comme ...nums: number[], rassemble un nombre quelconque d’arguments finaux dans un tableau.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Que sont les signatures de surcharge en TypeScript ?",
    "options": [
      "Plusieurs déclarations d’une même variable",
      "Plusieurs signatures d’appel suivies d’une seule signature d’implémentation",
      "Des fonctions qui retournent toujours des valeurs différentes",
      "Des types utilisables uniquement dans les classes"
    ],
    "correctIndex": 1,
    "explanation": "Les surcharges donnent à une fonction plusieurs formes d’appel acceptées tout en conservant une seule implémentation. La signature d’implémentation n’est pas visible par les appelants.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un paramètre de type générique ?",
    "options": [
      "Une annotation spéciale pour les variables globales",
      "Un type fixe choisi par le compilateur à l’exécution",
      "Un type substitut fourni plus tard par l’appelant",
      "Un paramètre qui ne peut contenir que des objets"
    ],
    "correctIndex": 2,
    "explanation": "Un paramètre de type comme T dans identity<T>(value: T) tient lieu d’un type concret choisi lors de l’appel de la fonction, préservant les relations entre entrées et sorties.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Que fait une contrainte générique ?",
    "options": [
      "Rend un paramètre de type optionnel",
      "Empêche l’utilisation d’un générique avec les interfaces",
      "Restreint les types pouvant être fournis pour un paramètre de type",
      "Convertit un paramètre de type en any"
    ],
    "correctIndex": 2,
    "explanation": "Une contrainte écrite avec extends, comme T extends { length: number }, exige que les arguments de type possèdent certains membres tout en conservant l’inférence.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Quel est le rôle d’un paramètre this dans une signature de fonction ?",
    "options": [
      "Il déclare le type attendu du récepteur sans affecter les arguments runtime",
      "Il lie la fonction à l’objet global",
      "Il change le type de retour en void",
      "Il fait de la fonction un constructeur de classe"
    ],
    "correctIndex": 0,
    "explanation": "Un paramètre this initial documente le type de l’objet sur lequel une fonction peut être appelée. Il est retiré du JavaScript émis et n’est pas un argument réel.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Quel énoncé décrit le mieux un callback ?",
    "options": [
      "Un type spécial d’interface déclaré dans une classe",
      "Une fonction passée à une autre fonction pour être invoquée plus tard",
      "Un type qui ne peut pas contenir de fonctions",
      "Une méthode qui s’exécute toujours avant la construction"
    ],
    "correctIndex": 1,
    "explanation": "Les callbacks sont des fonctions fournies comme arguments pour que le code récepteur puisse notifier l’appelant ou personnaliser le comportement, comme avec les méthodes de tableau telles que map.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Que fait la vérification des propriétés excédentaires ?",
    "options": [
      "Supprime les propriétés supplémentaires de chaque objet à l’exécution",
      "Signale les propriétés d’un littéral d’objet qui ne sont pas déclarées dans le type cible",
      "Permet d’assigner tout objet à toute interface",
      "Ajoute les propriétés manquantes avec des valeurs null"
    ],
    "correctIndex": 1,
    "explanation": "Lorsqu’un littéral d’objet récent est assigné à une cible typée, TypeScript signale les propriétés inconnues. Cette vérification attrape les fautes de frappe que le typage structurel seul autoriserait.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Qu’est-ce qu’une signature d’indice ?",
    "options": [
      "Une déclaration comme [key: string]: number décrivant des noms de propriétés dynamiques",
      "Une déclaration qui ne s’applique qu’aux longueurs de tableaux",
      "Un mot-clé qui rend chaque propriété privée",
      "Une signature qui liste les paramètres de fonction par position"
    ],
    "correctIndex": 0,
    "explanation": "Une signature d’indice énonce le type partagé par toutes les propriétés dont les clés sont d’un type donné, ce qui est utile pour les dictionnaires dont les clés ne sont pas connues d’avance.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Que fait un type mappé ?",
    "options": [
      "Crée un nouveau type en transformant les propriétés d’un type existant",
      "Mappe les valeurs vers des adresses mémoire",
      "Convertit une classe en fonction",
      "Trie les propriétés d’un objet à l’exécution"
    ],
    "correctIndex": 0,
    "explanation": "Les types mappés itèrent sur une union de clés, généralement obtenue avec keyof, pour produire un nouveau type d’objet avec une optionalité, une mutabilité ou des types de valeurs modifiés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Que produit le type utilitaire Partial<T> ?",
    "options": [
      "Un type où chaque propriété de T est optionnelle",
      "Un type ne contenant que les propriétés readonly de T",
      "Un type qui supprime toutes les propriétés de T",
      "Un type où chaque propriété de T est requise"
    ],
    "correctIndex": 0,
    "explanation": "Partial<T> rend toutes les propriétés de T optionnelles, ce qui est utile pour les charges de mise à jour où seul un sous-ensemble de champs est fourni.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Comment un type conditionnel choisit-il son résultat ?",
    "options": [
      "En comptant les propriétés d’un objet à l’exécution",
      "En vérifiant la longueur d’un littéral de chaîne à l’exécution",
      "En comparant les noms de variables par ordre alphabétique",
      "En testant une relation d’assignabilité sous la forme a extends b"
    ],
    "correctIndex": 3,
    "explanation": "Un type conditionnel suit T extends U ? X : Y et sélectionne une branche selon que le type vérifié est assignable au type de la clause extends.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un type littéral de gabarit ?",
    "options": [
      "Un type utilisable uniquement dans les gabarits de classes",
      "Un motif de type chaîne construit à partir de parties littérales et de substituts de types",
      "Un type qui s’évalue toujours en boolean",
      "Une configuration de moteur de gabarits runtime"
    ],
    "correctIndex": 1,
    "explanation": "Les types littéraux de gabarit construisent des unions de littéraux de chaînes à partir de texte et de types insérés, par exemple en transformant des unions de noms en chaînes de noms d’événements.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Que produit keyof appliqué à un type d’objet ?",
    "options": [
      "Un tableau des valeurs de l’objet",
      "Une union de ses clés de propriétés",
      "Le nombre de propriétés sous forme de littéral numérique",
      "Un type ne contenant que les noms de méthodes"
    ],
    "correctIndex": 1,
    "explanation": "keyof produit une union des noms de propriétés d’un type, souvent utilisée avec les types d’accès indicé et les types mappés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Que fait typeof utilisé en position de type ?",
    "options": [
      "Convertit un type en son équivalent JavaScript",
      "Vérifie le type runtime d’une valeur et retourne une chaîne",
      "Produit le type d’une valeur ou d’une déclaration référencée",
      "Crée un nouvel objet à la compilation"
    ],
    "correctIndex": 2,
    "explanation": "Dans une annotation de type, typeof référence le type d’une valeur existante, ce qui permet de réutiliser des types inférés sans les écrire manuellement.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Que fournit l’opérateur satisfies ?",
    "options": [
      "Il supprime toutes les erreurs de type dans un fichier",
      "Il déclare une variable sans valeur",
      "Il change une valeur à l’exécution pour correspondre à un type",
      "Il vérifie une expression par rapport à un type tout en conservant le type inféré précis"
    ],
    "correctIndex": 3,
    "explanation": "satisfies valide qu’une expression tient dans un type cible sans élargir le type de l’expression, de sorte que l’information littérale reste disponible.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Qu’est-ce que le rétrécissement en TypeScript ?",
    "options": [
      "Supprimer les propriétés inutilisées d’un type",
      "Convertir tous les types en types union",
      "Augmenter le nombre de valeurs autorisées pour une variable",
      "Réduire un type large à un type plus précis par le flot de contrôle"
    ],
    "correctIndex": 3,
    "explanation": "L’analyse du flot de contrôle rétrécit une variable après des vérifications comme typeof, des tests de vérité ou des comparaisons de discriminant, permettant des opérations propres au type.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un garde de type ?",
    "options": [
      "Une annotation qui désactive la vérification pour une ligne",
      "Une expression ou une fonction dont la vérification rétrécit une valeur vers un type plus précis",
      "Un drapeau du compilateur qui supprime toutes les unions",
      "Un décorateur appliqué à un paramètre de fonction"
    ],
    "correctIndex": 1,
    "explanation": "Les gardes de type incluent les vérifications typeof et les prédicats définis par l’utilisateur dont le type de retour utilise x is T, indiquant au compilateur quelle branche de l’union est active.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Qu’est-ce qui fait d’une union une union discriminée ?",
    "options": [
      "Chaque membre est déclaré dans un module séparé",
      "Chaque membre a exactement les mêmes propriétés",
      "Les membres partagent une propriété littérale commune utilisée pour les distinguer",
      "L’union ne contient que des types primitifs"
    ],
    "correctIndex": 2,
    "explanation": "Un discriminant partagé comme kind avec des valeurs littérales permet au flot de contrôle de rétrécir l’union en toute sécurité en comparant cette propriété.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Que permet le modificateur d’accès private ?",
    "options": [
      "L’accès depuis tout code du même fichier",
      "L’accès uniquement depuis l’intérieur de la classe déclarante",
      "L’accès uniquement depuis les sous-classes",
      "L’accès uniquement après le gel de l’objet"
    ],
    "correctIndex": 1,
    "explanation": "Un membre private ne peut être utilisé qu’à l’intérieur de sa classe déclarante. TypeScript signale une erreur lorsque du code externe tente de le lire ou de l’écrire.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Quel énoncé sur les classes abstraites est correct ?",
    "options": [
      "Elles peuvent être instanciées directement",
      "Elles ne peuvent pas avoir de constructeurs",
      "Elles peuvent déclarer des membres abstraits que les classes dérivées doivent implémenter",
      "Elles ne peuvent contenir que des membres statiques"
    ],
    "correctIndex": 2,
    "explanation": "Une classe abstraite ne peut pas être instanciée et peut déclarer des méthodes ou propriétés abstraites que les sous-classes concrètes doivent implémenter.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un module TypeScript ?",
    "options": [
      "Un espace de noms qui ne peut pas être importé",
      "Un dossier de sortie compilé",
      "Un bloc de code qui partage les globaux avec toute la page",
      "Un fichier avec sa propre portée qui peut importer et exporter des valeurs et des types"
    ],
    "correctIndex": 3,
    "explanation": "Un module a sa propre portée et déclare ses dépendances avec import et export. Les modules n’ajoutent pas de noms à la portée globale.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un fichier de déclaration ?",
    "options": [
      "Un fichier avec l’extension d.ts décrivant les types sans code runtime",
      "Un fichier ne contenant que du JavaScript compilé",
      "Un fichier qui liste les erreurs du compilateur",
      "Un fichier qui définit des classes CSS pour une page"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers de déclaration décrivent la forme de bibliothèques ou modules JavaScript existants afin que TypeScript puisse vérifier leur utilisation sans émettre de code runtime.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un espace de noms en TypeScript ?",
    "options": [
      "Un dossier ne contenant que des tests",
      "Une portée nommée qui regroupe des déclarations liées et peut être fusionnée",
      "Un autre nom pour un paramètre générique",
      "Un mot-clé qui désactive la vérification de type"
    ],
    "correctIndex": 1,
    "explanation": "Les espaces de noms placent les déclarations dans un conteneur nommé et peuvent être répartis sur plusieurs fichiers et fusionnés, bien que les modules soient préférés pour la plupart du code moderne.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Que fait l’activation du mode strict ?",
    "options": [
      "Désactive l’émission des déclarations",
      "Transforme automatiquement tout le code en JavaScript",
      "Active une famille de vérifications plus strictes, dont noImplicitAny et strictNullChecks",
      "Supprime toutes les annotations de type d’un projet"
    ],
    "correctIndex": 2,
    "explanation": "Le drapeau strict active un groupe de vérifications liées du compilateur qui détectent davantage d’erreurs, et les options individuelles peuvent toujours être surchargées.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Quel est le rôle de tsconfig.json ?",
    "options": [
      "Il configure les options du compilateur, les fichiers inclus et les références de projet",
      "Il liste tous les packages installés",
      "Il définit la coloration syntaxique TypeScript",
      "Il stocke la sortie compilée à l’exécution"
    ],
    "correctIndex": 0,
    "explanation": "tsconfig.json marque la racine d’un projet et indique au compilateur quels fichiers inclure et quelles options appliquer.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Que produit l’émission de déclarations ?",
    "options": [
      "Des cartes sources pour le débogage",
      "Des fichiers d.ts décrivant les types publics d’un projet",
      "Une liste de variables inutilisées",
      "Uniquement du JavaScript minifié"
    ],
    "correctIndex": 1,
    "explanation": "Avec declaration activé, le compilateur émet des fichiers d.ts à côté du JavaScript afin que les consommateurs puissent vérifier les types face à la bibliothèque sans lire son code source.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Quel est le but des références de projet ?",
    "options": [
      "Elles permettent aux projets de dépendre les uns des autres avec des builds incrémentaux et des frontières nettes",
      "Elles désactivent la vérification de type entre projets",
      "Elles publient automatiquement les packages",
      "Elles fusionnent tous les projets en un seul fichier de sortie"
    ],
    "correctIndex": 0,
    "explanation": "Les références de projet expriment les dépendances de build afin que le compilateur ne construise que ce qui a changé et utilise les déclarations émises des projets référencés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Que signale l’option noImplicitAny ?",
    "options": [
      "Les déclarations dont le type ne peut pas être inféré par le compilateur et qui deviendraient any",
      "Tous les imports inutilisés",
      "Toutes les fonctions sans instruction return",
      "Chaque annotation any explicite"
    ],
    "correctIndex": 0,
    "explanation": "noImplicitAny produit une erreur lorsqu’une variable ou un paramètre aurait silencieusement le type any parce qu’aucune information de type n’est disponible.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un décorateur en TypeScript ?",
    "options": [
      "Un drapeau du compilateur qui renomme les fichiers",
      "Un commentaire reconnu par le compilateur",
      "Une fonction spéciale appliquée à une classe ou un membre pour l’observer ou le modifier",
      "Un type qui n’accepte que des valeurs de classes"
    ],
    "correctIndex": 2,
    "explanation": "Les décorateurs sont appliqués avec une expression @ aux classes et à leurs membres et peuvent attacher des métadonnées ou remplacer des déclarations, selon le standard de décorateurs configuré.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Quel type est inféré pour let x = 0, et pourquoi ?",
    "options": [
      "any, parce qu’aucune annotation n’est présente",
      "undefined, parce qu’il n’y a pas de valeur de retour",
      "0, parce que let préserve les types littéraux",
      "number, parce que les liaisons let avec des valeurs mutables s’élargissent au type primitif"
    ],
    "correctIndex": 3,
    "explanation": "Une liaison mutable let initialisée avec 0 est élargie à number, tandis qu’une liaison const préserverait le type littéral 0.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "types"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Que fait le modificateur readonly sur une propriété ?",
    "options": [
      "N’autorise que des valeurs chaîne",
      "Rend la propriété invisible aux autres modules",
      "Empêche l’assignation à la propriété après l’initialisation",
      "Supprime la propriété dans le JavaScript émis"
    ],
    "correctIndex": 2,
    "explanation": "readonly permet de définir une propriété pendant l’initialisation mais signale les assignations ultérieures, donnant une immutabilité superficielle pour cette propriété.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Que doit-il se passer avant qu’une valeur de type unknown puisse être utilisée comme chaîne ?",
    "options": [
      "La valeur doit être placée dans une classe",
      "L’option du compilateur allowUnknown doit être activée",
      "Rien, puisque unknown est assignable à string",
      "La valeur doit être rétrécie par une vérification ou assertée en string"
    ],
    "correctIndex": 3,
    "explanation": "Une vérification typeof ou une assertion de type établit un type string, après quoi les opérations sur les chaînes sont autorisées. L’utilisation directe de membres de unknown est une erreur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "narrowing"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Quel énoncé décrit un type tuple ?",
    "options": [
      "Un tableau dont la longueur et les types d’éléments à chaque position sont fixés",
      "Un objet avec uniquement des clés numériques",
      "Un type pouvant contenir un nombre quelconque de valeurs de tout type",
      "Une fonction sans paramètres"
    ],
    "correctIndex": 0,
    "explanation": "Un tuple comme [string, number] décrit un tableau de longueur connue avec des types d’éléments propres à chaque position.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Quelles valeurs Array<string> accepte-t-il ?",
    "options": [
      "Tout objet avec une propriété length",
      "Uniquement les tableaux déclarés avec le mot-clé const",
      "Uniquement une seule chaîne",
      "Un tableau dont les éléments sont des chaînes"
    ],
    "correctIndex": 3,
    "explanation": "Array<string> est la forme générique de string[] et décrit un tableau dont tous les éléments ont le type string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Comment TypeScript détermine-t-il le type de retour d’une fonction sans annotation de retour ?",
    "options": [
      "Il infère un type à partir des valeurs retournées par le corps de la fonction",
      "Il utilise le type du premier paramètre",
      "Il utilise toujours void",
      "Il utilise toujours any"
    ],
    "correctIndex": 0,
    "explanation": "L’inférence du type de retour combine les types de toutes les expressions return, de sorte qu’une fonction retournant des nombres est inférée comme retournant number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Que fait as const appliqué à une valeur ?",
    "options": [
      "Convertit la valeur en chaîne à l’exécution",
      "Rend l’expression profondément readonly et préserve les types littéraux",
      "Désactive toute vérification pour cette expression",
      "Marque la valeur comme optionnelle"
    ],
    "correctIndex": 1,
    "explanation": "Une assertion const rétrécit les types littéraux inférés et rend les tableaux et objets readonly, ce qui est utile pour les valeurs de configuration fixes.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Que signifie le typage structurel en TypeScript ?",
    "options": [
      "Les types sont compatibles lorsque leurs membres correspondent, indépendamment de leur déclaration",
      "Seules les classes peuvent être assignées aux interfaces",
      "Le compilateur compare les noms de variables avant les types",
      "Les types sont compatibles uniquement lorsqu’ils partagent un nom déclaré"
    ],
    "correctIndex": 0,
    "explanation": "TypeScript compare la forme des types plutôt que leurs noms, de sorte qu’un littéral d’objet avec les membres requis satisfait une interface sans l’implémenter explicitement.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "types"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Quel est le type inféré de x dans ce code ?\n\n```\nconst x = 42;\n```",
    "options": [
      "unknown",
      "number",
      "42",
      "any"
    ],
    "correctIndex": 2,
    "explanation": "Une liaison const initialisée avec un littéral numérique conserve le type littéral 42 au lieu de s’élargir à number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "literals"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nlet y = \"hello\";\ny = 5;\n```",
    "options": [
      "Il compile parce que y est inféré comme any",
      "Il compile parce que y est élargi à unknown",
      "Une erreur, parce que number n’est pas assignable au type inféré string",
      "Une erreur, parce que les variables let ne peuvent pas être réassignées"
    ],
    "correctIndex": 2,
    "explanation": "L’initialisateur infère string pour y, de sorte que l’assignation du nombre 5 est rejetée même sans annotation explicite.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types",
      "type-annotations"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Quel est le type de retour inféré de add ?\n\n```\nfunction add(a: number, b: number) {\n  return a + b;\n}\n```",
    "options": [
      "string",
      "number",
      "void",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "Le corps retourne la somme de deux nombres, donc le compilateur infère un type de retour number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "function-types"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Ce code compile-t-il ?\n\n```\ninterface Person {\n  name: string;\n  age?: number;\n}\nconst p: Person = { name: \"Ada\" };\n```",
    "options": [
      "Non, parce que age est requis",
      "Oui, parce que age est optionnel et peut être omis",
      "Non, parce que les interfaces exigent des champs readonly",
      "Oui, mais uniquement hors du mode strict"
    ],
    "correctIndex": 1,
    "explanation": "Une propriété optionnelle peut être absente, de sorte qu’un objet ne contenant que name satisfait Person.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "optional-parameters"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\ntype ID = string | number;\nconst id: ID = true;\n```",
    "options": [
      "Une erreur, parce que boolean ne fait pas partie de l’union ID",
      "Une erreur, parce que les alias de types ne peuvent pas décrire d’unions",
      "Il compile parce que boolean est assignable à number",
      "Il compile parce que les unions acceptent tout primitif"
    ],
    "correctIndex": 0,
    "explanation": "ID n’autorise que les valeurs string et number, donc l’assignation du booléen true est une erreur de type.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "unions"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nconst t: [string, number] = [\"a\", 1];\nt[0] = 2;\n```",
    "options": [
      "Une erreur, parce que l’indice 0 doit être une chaîne",
      "Une erreur, parce que les tuples sont readonly par défaut",
      "Il compile parce que les éléments de tuple sont tous any",
      "Il compile uniquement avec le mode strict désactivé"
    ],
    "correctIndex": 0,
    "explanation": "Le premier emplacement du tuple est déclaré comme string, donc y assigner un nombre est rejeté. Les tuples sont mutables sauf déclaration readonly.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Quelle est la valeur runtime de c ?\n\n```\nenum Color { Red, Green }\nconst c: Color = Color.Green;\n```",
    "options": [
      "0",
      "1",
      "\"Green\"",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Les enums numériques commencent à 0 par défaut, donc Red vaut 0 et Green vaut 1 à l’exécution.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nlet value: unknown = \"text\";\nvalue.toUpperCase();\n```",
    "options": [
      "Une erreur, parce que la valeur doit être rétrécie avant d’appeler une méthode",
      "Une erreur, parce que unknown ne peut pas contenir une chaîne",
      "Il compile parce que unknown autorise toute opération",
      "Il compile et affiche TEXT"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs de type unknown ne peuvent pas être utilisées directement ; une vérification typeof ou une assertion est requise avant d’appeler des méthodes de chaîne.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Quel est le type de retour inféré de fail ?\n\n```\nfunction fail(): never {\n  throw new Error(\"stop\");\n}\n```",
    "options": [
      "Error",
      "any",
      "void",
      "never"
    ],
    "correctIndex": 3,
    "explanation": "Une fonction qui lève toujours une erreur n’a aucun retour atteignable, ce que représente le type never.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "function-types"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Quel type est inféré pour f ?\n\n```\nconst f: (n: number) => string = (n) => n.toFixed(1);\n```",
    "options": [
      "(n: number) => number",
      "(n: number) => string",
      "(n: string) => string",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "L’annotation donne à f le type de fonction prenant un nombre et retournant string, et toFixed(1) retourne une chaîne.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Quel est le type de title à l’intérieur de greet ?\n\n```\nfunction greet(name: string, title?: string) {\n  return title + \" \" + name;\n}\n```",
    "options": [
      "string",
      "string | undefined",
      "undefined",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "Un paramètre optionnel a le type string | undefined dans le corps, car les appelants peuvent l’omettre.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Quelle valeur sum retourne-t-elle ?\n\n```\nfunction sum(...nums: number[]) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nsum(1, 2, 3);\n```",
    "options": [
      "6",
      "NaN",
      "1",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "Le paramètre de reste collecte les arguments en [1, 2, 3], et reduce avec la valeur initiale 0 produit la somme 6.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nfunction pick(x: string): string;\nfunction pick(x: number): number;\nfunction pick(x: any) { return x; }\npick(true);\n```",
    "options": [
      "Une erreur, parce qu’aucune surcharge n’accepte un booléen",
      "Elle retourne undefined",
      "Une erreur, parce que les implémentations de surcharge ne sont pas autorisées",
      "Elle retourne true parce que l’implémentation accepte any"
    ],
    "correctIndex": 0,
    "explanation": "Les appelants ne voient que les deux signatures de surcharge, et aucune n’accepte un booléen, donc l’appel est rejeté.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Quel est le type inféré de n ?\n\n```\nfunction identity<T>(value: T): T {\n  return value;\n}\nconst n = identity(5);\n```",
    "options": [
      "unknown",
      "T",
      "any",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "L’argument de type T est inféré comme number à partir de l’argument, et identity retourne ce même type.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nfunction len<T extends { length: number }>(x: T) {\n  return x.length;\n}\nlen(3);\n```",
    "options": [
      "Une erreur, parce que les contraintes génériques exigent des classes",
      "Il compile et retourne 0",
      "Une erreur, parce que number ne satisfait pas la contrainte",
      "Il compile parce que T est inféré comme any"
    ],
    "correctIndex": 2,
    "explanation": "La contrainte exige une propriété length, qu’un nombre n’a pas, donc l’appel échoue à la vérification de type.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\ntype A = { id: number };\ntype B = A & { name: string };\nconst b: B = { id: 1 };\n```",
    "options": [
      "Il compile parce que les intersections rendent les propriétés optionnelles",
      "Il compile parce que name est hérité de A",
      "Une erreur, parce que la propriété name manque",
      "Une erreur, parce que les alias de types ne peuvent pas utiliser d’intersections"
    ],
    "correctIndex": 2,
    "explanation": "Une intersection exige tous les membres des deux types, donc B a besoin à la fois de id et de name.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "type-aliases"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Quel est le type inféré de K ?\n\n```\nconst obj = { kind: \"circle\" as const, r: 2 };\ntype K = typeof obj.kind;\n```",
    "options": [
      "number",
      "unknown",
      "string",
      "\"circle\""
    ],
    "correctIndex": 3,
    "explanation": "L’assertion const préserve le type littéral de la propriété, donc typeof obj.kind est le type littéral \"circle\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "literals"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\ntype Keys = keyof { a: number; b: string };\nconst k: Keys = \"c\";\n```",
    "options": [
      "Il compile uniquement avec le mode strict désactivé",
      "Une erreur, parce que Keys vaut \"a\" | \"b\"",
      "Une erreur, parce que keyof exige une interface",
      "Il compile parce que les clés sont des chaînes"
    ],
    "correctIndex": 1,
    "explanation": "keyof produit l’union \"a\" | \"b\", donc la chaîne \"c\" n’est pas assignable à Keys.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Quel est le type inféré de config ?\n\n```\nconst config = { url: \"/\" } satisfies { url: string };\n```",
    "options": [
      "{ url: string }",
      "unknown",
      "any",
      "{ url: \"/\" }"
    ],
    "correctIndex": 3,
    "explanation": "satisfies vérifie la contrainte mais conserve le type inféré précis, qui ici a le type littéral de propriété \"/\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Quel est le type de x à l’intérieur de la branche if ?\n\n```\nfunction isString(x: unknown): x is string {\n  return typeof x === \"string\";\n}\nif (isString(value)) { value.toUpperCase(); }\n```",
    "options": [
      "string",
      "any",
      "never",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "Le prédicat x is string indique au compilateur que la valeur gardée est string dans la branche vraie, donc les méthodes de chaîne sont autorisées.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Quelle propriété permet le rétrécissement dans ce code ?\n\n```\ntype Shape =\n  { kind: \"circle\"; r: number } |\n  { kind: \"square\"; s: number };\nfunction area(sh: Shape) {\n  if (sh.kind === \"circle\") return sh.r;\n  return sh.s;\n}\n```",
    "options": [
      "r",
      "s",
      "kind",
      "area"
    ],
    "correctIndex": 2,
    "explanation": "kind est le discriminant : ses valeurs littérales distinguent les membres de l’union, donc sa vérification rétrécit sh dans chaque branche.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Quel est le type de x après la vérification typeof ?\n\n```\ntype NumOrStr = number | string;\nfunction f(x: NumOrStr) {\n  if (typeof x === \"number\") return x.toFixed(1);\n  return x;\n}\n```",
    "options": [
      "string",
      "unknown",
      "NumOrStr",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "Dans la branche vraie, le garde typeof rétrécit x de number | string à number, autorisant toFixed.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "narrowing"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\ntype Read = Readonly<{ a: number }>;\nconst r: Read = { a: 1 };\nr.a = 2;\n```",
    "options": [
      "Il compile uniquement en mode strict",
      "Une erreur, parce que a est readonly",
      "Une erreur, parce que Readonly supprime les propriétés",
      "Il compile et r.a devient 2"
    ],
    "correctIndex": 1,
    "explanation": "Readonly marque chaque propriété comme readonly, donc assigner à r.a après l’initialisation est rejeté.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Que se passe-t-il avec strictNullChecks activé ?\n\n```\ntype Maybe = string | undefined;\nfunction f(x: Maybe) {\n  return x.length;\n}\n```",
    "options": [
      "Une erreur, parce que x peut être undefined",
      "Il compile parce que undefined est ignoré",
      "Une erreur, parce que les unions ne peuvent pas contenir undefined",
      "Il compile et retourne la longueur"
    ],
    "correctIndex": 0,
    "explanation": "Avec strictNullChecks activé, undefined reste dans l’union et doit être exclu avant d’accéder à length.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "unions"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\ntype Pair<T> = { first: T; second: T };\nconst p: Pair<string> = { first: \"a\", second: 1 };\n```",
    "options": [
      "Il compile parce que 1 est assignable à string",
      "Une erreur, parce que second doit être une chaîne",
      "Une erreur, parce que les alias de types génériques exigent deux paramètres",
      "Il compile parce que T peut différer par propriété"
    ],
    "correctIndex": 1,
    "explanation": "Les deux propriétés de Pair<string> utilisent le même argument de type, donc la valeur numérique pour second est invalide.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "type-aliases"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\ntype Flags = \"on\" | \"off\";\nfunction set(f: Flags) {}\nset(\"maybe\");\n```",
    "options": [
      "Il compile parce que toutes les chaînes sont valides",
      "Une erreur, parce que \"maybe\" n’est pas l’un des membres littéraux",
      "Il compile parce que Flags est un alias de string",
      "Une erreur, parce que les fonctions ne peuvent pas avoir de paramètres union"
    ],
    "correctIndex": 1,
    "explanation": "Le paramètre n’accepte que les types littéraux \"on\" et \"off\", donc une chaîne arbitraire est rejetée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "unions"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Quelle est la valeur de scores.b ?\n\n```\nconst scores: { [key: string]: number } = { a: 1 };\nscores.b = 2;\n```",
    "options": [
      "undefined",
      "0",
      "2",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "La signature d’indice permet d’assigner le nombre 2 sous la clé b, donc lire scores.b donne 2.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nclass C {\n  private x = 1;\n}\nnew C().x;\n```",
    "options": [
      "Il retourne 1",
      "Il retourne undefined",
      "Une erreur, parce que x est private",
      "Une erreur, parce que les champs exigent des annotations"
    ],
    "correctIndex": 2,
    "explanation": "Un membre private n’est accessible qu’à l’intérieur de la classe déclarante, donc le lire depuis une instance externe est une erreur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nabstract class Shape {\n  abstract area(): number;\n}\nnew Shape();\n```",
    "options": [
      "Une erreur, parce que les classes abstraites ne peuvent pas être instanciées",
      "Une erreur, parce que area n’a ni corps ni type de retour",
      "Il crée une instance de Shape",
      "Il retourne 0"
    ],
    "correctIndex": 0,
    "explanation": "Les classes abstraites sont faites pour être étendues, et la construction directe est une erreur de compilation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Quel est le type inféré de R ?\n\n```\ntype Result<T> = T extends string ? \"text\" : \"other\";\ntype R = Result<number>;\n```",
    "options": [
      "string",
      "boolean",
      "\"text\"",
      "\"other\""
    ],
    "correctIndex": 3,
    "explanation": "number n’est pas assignable à string, donc le type conditionnel sélectionne la branche fausse \"other\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Quelle valeur f retourne-t-elle ?\n\n```\nfunction f(x: number = 0) {\n  return x;\n}\nf();\n```",
    "options": [
      "0",
      "NaN",
      "null",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "La valeur par défaut du paramètre fournit 0 lorsque l’argument est omis, donc la fonction retourne 0.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Quel est le type inféré de T ?\n\n```\nconst arr = [1, \"two\"] as const;\ntype T = (typeof arr)[1];\n```",
    "options": [
      "number",
      "1 | \"two\"",
      "string",
      "\"two\""
    ],
    "correctIndex": 3,
    "explanation": "L’assertion const rend les types d’éléments du tuple littéraux, et l’accès indicé à la position 1 donne \"two\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "literals",
      "typeof"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\ninterface Box<T> { value: T }\nconst b: Box<number> = { value: \"x\" };\n```",
    "options": [
      "Il compile parce que T est optionnel",
      "Une erreur, parce que value doit être un nombre",
      "Une erreur, parce que les interfaces ne peuvent pas être génériques",
      "Il compile parce que les interfaces acceptent toute valeur"
    ],
    "correctIndex": 1,
    "explanation": "L’argument de type number rend value de type number, donc le littéral de chaîne est invalide.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "generics"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Que signale le compilateur pour ce code ?\n\n```\nlet a: any = 5;\na.foo.bar;\n```",
    "options": [
      "Une erreur, parce que les variables any doivent être initialisées comme des objets",
      "Une erreur, parce que number n’a pas de propriété foo",
      "Une erreur, parce que any ne peut pas être déréférencé",
      "Aucune erreur de compilation, mais le code peut échouer à l’exécution"
    ],
    "correctIndex": 3,
    "explanation": "Le type any supprime la vérification pour l’accès aux propriétés, donc le compilateur accepte l’expression même si elle peut lever une erreur à l’exécution.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Quelle valeur f(1, 2, 3) retourne-t-elle ?\n\n```\ntype Fn = (...args: number[]) => number;\nconst f: Fn = (...args) => args.length;\nf(1, 2, 3);\n```",
    "options": [
      "3",
      "6",
      "1",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "Le paramètre de reste collecte trois arguments, et la fonction retourne la longueur du tableau 3.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Quel est le type inféré de r ?\n\n```\nfunction f(x: string): number;\nfunction f(x: number): string;\nfunction f(x: any) { return x; }\nconst r = f(1);\n```",
    "options": [
      "unknown",
      "number",
      "string",
      "any"
    ],
    "correctIndex": 2,
    "explanation": "L’argument numérique sélectionne la deuxième signature de surcharge, dont le type de retour déclaré est string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Quelle est la valeur de s.size ?\n\n```\nconst s = new Set([1, 2, 2]);\ns.size;\n```",
    "options": [
      "3",
      "undefined",
      "1",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Un Set conserve les valeurs uniques, donc le 2 doublon est stocké une fois et size vaut 2.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nenum E { A = \"a\", B = \"b\" }\nconst v: E = \"a\";\n```",
    "options": [
      "Il compile uniquement lorsque le mode strict est désactivé",
      "Il compile parce que \"a\" est une valeur de membre",
      "Une erreur, parce qu’un littéral de chaîne n’est pas assignable au type enum",
      "Une erreur, parce que les enums de chaînes ne peuvent pas exister"
    ],
    "correctIndex": 2,
    "explanation": "Les types d’enums de chaînes exigent un membre comme E.A ; un littéral de chaîne brut n’est pas assignable à E.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Quel est le type inféré de m.x ?\n\n```\ntype M = { [K in \"x\" | \"y\"]?: number };\nconst m: M = {};\n```",
    "options": [
      "any",
      "never",
      "number",
      "number | undefined"
    ],
    "correctIndex": 3,
    "explanation": "Le type mappé rend les deux propriétés optionnelles, donc lire m.x a le type number | undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Quel énoncé sur ce code est vrai ?\n\n```\nfunction assertString(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new Error(\"bad\");\n}\nlet v: unknown = \"ok\";\nassertString(v);\nv.toUpperCase();\n```",
    "options": [
      "v reste unknown après l’appel",
      "L’appel à toUpperCase est une erreur de type",
      "v est rétréci en string après l’appel d’assertion",
      "La fonction d’assertion retourne un booléen"
    ],
    "correctIndex": 2,
    "explanation": "Une fonction d’assertion avec asserts x is string rétrécit l’argument dans la portée de l’appelant une fois l’appel terminé.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Cette déclaration compile-t-elle ?\n\n```\ntype Json = string | number | { [key: string]: Json };\nconst j: Json = { a: 1 };\n```",
    "options": [
      "Non, parce que les alias ne peuvent pas se référer à eux-mêmes",
      "Non, parce que les signatures d’indice ne peuvent pas contenir d’alias",
      "Oui, parce que les alias de types récursifs sont autorisés",
      "Oui, mais uniquement dans une interface"
    ],
    "correctIndex": 2,
    "explanation": "Un alias de type peut se référer à lui-même, ce qui permet des formes récursives comme les arbres JSON.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Quel est le type inféré de v ?\n\n```\nfunction g<T>(arr: T[]): T {\n  return arr[0];\n}\nconst v = g([1, 2]);\n```",
    "options": [
      "number",
      "number[]",
      "unknown",
      "any"
    ],
    "correctIndex": 0,
    "explanation": "L’argument infère T comme number à partir du type d’élément du tableau, et le type de retour déclaré est T.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Quel est le type inféré de V ?\n\n```\nconst o = { a: 1, b: \"x\" };\ntype V = (typeof o)[keyof typeof o];\n```",
    "options": [
      "number",
      "string",
      "number | string",
      "\"a\" | \"b\""
    ],
    "correctIndex": 2,
    "explanation": "keyof typeof o donne les clés, et l’indexation par ces clés produit l’union des types de propriétés, number | string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "typeof"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Quel est le type inféré de m ?\n\n```\nlet n: number | null = null;\nn = 1;\nconst m = n!;\n```",
    "options": [
      "number | null",
      "null",
      "any",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "L’assertion non-nul supprime null et undefined du type, donc m a le type number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\ninterface A { x: number }\ninterface B { y: string }\nconst c: A & B = { x: 1 };\n```",
    "options": [
      "Il compile parce que B est inutilisé",
      "Une erreur, parce que les interfaces ne peuvent pas être intersectées",
      "Il compile parce que les intersections sont optionnelles",
      "Une erreur, parce que la propriété y manque"
    ],
    "correctIndex": 3,
    "explanation": "L’intersection A & B exige à la fois x et y, et y est absent du littéral d’objet.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "interfaces"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Quelle valeur cbf retourne-t-il ?\n\n```\nfunction cbf(cb: (n: number) => number) {\n  return cb(2);\n}\ncbf((n) => n * 3);\n```",
    "options": [
      "3",
      "6",
      "undefined",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "Le callback reçoit 2 et retourne 2 * 3, donc cbf retourne 6.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Que se passe-t-il à l’exécution ?\n\n```\nconst obj: Record<string, number> = { a: 1 };\nobj.b.toFixed(1);\n```",
    "options": [
      "Il affiche \"undefined\"",
      "Il retourne 0",
      "Il lève une TypeError parce que obj.b vaut undefined",
      "Il lève une erreur de compilation parce que b n’est pas déclaré"
    ],
    "correctIndex": 2,
    "explanation": "Record autorise toute clé chaîne, donc le compilateur accepte obj.b, mais la propriété manquante vaut undefined à l’exécution et n’a pas de méthode toFixed.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "index-signatures"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nlet x = \"a\" as const;\nx = \"b\";\n```",
    "options": [
      "Il compile uniquement en mode strict",
      "Une erreur, parce que as const est invalide sur les variables",
      "Il compile parce que x s’élargit à string",
      "Une erreur, parce que x a le type littéral \"a\""
    ],
    "correctIndex": 3,
    "explanation": "L’assertion const donne à x le type littéral \"a\", donc assigner un autre littéral de chaîne est rejeté.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Que retourne o.f() ?\n\n```\nfunction f(this: { n: number }) {\n  return this.n;\n}\nconst o = { n: 3, f };\no.f();\n```",
    "options": [
      "undefined",
      "0",
      "3",
      "Une erreur, parce que this n’est pas un argument"
    ],
    "correctIndex": 2,
    "explanation": "Le paramètre this décrit le type du récepteur et est effacé à l’exécution, donc appeler o.f retourne this.n, soit 3.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Quel est le type inféré de S ?\n\n```\ntype S = Exclude<\"a\" | \"b\" | \"c\", \"b\">;\n```",
    "options": [
      "string",
      "never",
      "\"a\" | \"c\"",
      "\"b\""
    ],
    "correctIndex": 2,
    "explanation": "Exclude supprime les membres d’union assignables au deuxième argument de type, laissant \"a\" | \"c\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Qu’exige une contrainte de la forme K extends keyof T pour K ?",
    "options": [
      "K doit être un nombre",
      "K doit être un supertype de T",
      "K doit être l’une des clés de propriétés de T",
      "K doit être une valeur stockée dans T"
    ],
    "correctIndex": 2,
    "explanation": "L’opérateur keyof produit l’union des clés de propriétés de T, et extends restreint K à cette union. C’est couramment utilisé pour rendre l’accès indicé sûr au niveau des types.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "keyof"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Quel paramètre de fonction est omis lors de l’appel de la fonction ?",
    "options": [
      "Le premier paramètre ordinaire",
      "Un paramètre déclaré avec le nom this",
      "Un paramètre de reste",
      "Un paramètre avec une valeur par défaut"
    ],
    "correctIndex": 1,
    "explanation": "Un paramètre this décrit le récepteur requis et est vérifié spécialement par le compilateur. Les appelants ne le passent pas comme argument.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Que reçoit un callback passé à Array.map pour chaque élément ?",
    "options": [
      "Uniquement la longueur finale du tableau",
      "Le tableau lui-même mais aucun élément",
      "Un drapeau booléen fixe",
      "L’élément, son indice et le tableau d’origine"
    ],
    "correctIndex": 3,
    "explanation": "Le callback de map est appelé avec l’élément courant, son indice et le tableau source. Sa valeur de retour devient l’élément correspondant du nouveau tableau.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Qu’autorise une propriété optionnelle dans un type d’objet ?",
    "options": [
      "La propriété peut être absente, et les lectures incluent undefined",
      "La propriété doit être supprimée après usage",
      "La propriété ne peut être lue qu’une fois",
      "La propriété contient toujours une fonction"
    ],
    "correctIndex": 0,
    "explanation": "Un point d’interrogation après un nom de propriété rend ce membre optionnel. Sous strictNullChecks, le lire donne le type déclaré uni à undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Que décrit une signature d’indice numérique comme [key: number]: string ?",
    "options": [
      "Uniquement les propriétés dont les clés sont écrites comme des nombres dans les littéraux",
      "Une méthode qui convertit les clés en nombres",
      "Les valeurs accessibles via des clés numériques doivent être des chaînes",
      "Toute clé chaîne doit correspondre à un nombre"
    ],
    "correctIndex": 2,
    "explanation": "Une signature d’indice numérique contraint le type de valeur pour les clés numériques. Les clés chaîne à apparence numérique sont aussi couvertes car l’accès aux propriétés JavaScript les convertit en chaînes.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Quel modificateur supprime l’optionalité de chaque propriété dans un type mappé ?",
    "options": [
      "+?",
      "-?",
      "readonly",
      "?"
    ],
    "correctIndex": 1,
    "explanation": "Le modificateur point d’interrogation précédé d’un signe moins supprime le marqueur optionnel de chaque propriété mappée. Le modificateur plus fait l’inverse et rend les propriétés optionnelles.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Que produit Required<T> ?",
    "options": [
      "Un type où chaque propriété est optionnelle",
      "Un type avec uniquement des propriétés readonly",
      "Un type avec toutes les propriétés supprimées",
      "Un type où chaque propriété est requise"
    ],
    "correctIndex": 3,
    "explanation": "Required<T> est un type mappé qui supprime les modificateurs optionnels de toutes les propriétés de T. Il ne change pas les modificateurs readonly.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Quand un type conditionnel se distribue-t-il sur une union ?",
    "options": [
      "Lorsque le type vérifié est un paramètre de type nu",
      "Lorsque l’union n’apparaît que dans la branche fausse",
      "Lorsque les deux branches sont des types d’objets",
      "Jamais ; les types conditionnels sont toujours évalués en bloc"
    ],
    "correctIndex": 0,
    "explanation": "La distribution se produit lorsque le type vérifié est un paramètre de type nu plutôt qu’une expression de type enveloppée. Chaque membre de l’union est alors évalué séparément et les résultats sont unis.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Combien de membres littéraux résultent lorsqu’un type littéral de gabarit insère une union à deux membres dans une position de texte fixe ?",
    "options": [
      "Un",
      "Deux",
      "Trois",
      "Quatre"
    ],
    "correctIndex": 1,
    "explanation": "Chaque membre de l’union produit un type littéral dans cette position, donc deux membres donnent deux résultats. Plusieurs positions d’unions produisent le produit cartésien de leurs combinaisons.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Qu’est-ce que keyof d’un type qui n’a qu’une signature d’indice chaîne ?",
    "options": [
      "never",
      "string uniquement",
      "number uniquement",
      "string | number"
    ],
    "correctIndex": 3,
    "explanation": "Une signature d’indice chaîne autorise les clés chaîne et aussi les clés à apparence numérique. TypeScript signale donc string | number comme ensemble de clés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "index-signatures"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Que capture typeof utilisé en position de type ?",
    "options": [
      "L’étiquette runtime d’une variable",
      "Le type de retour de la fonction englobante",
      "Le type inféré d’une valeur",
      "L’ensemble des clés d’un objet"
    ],
    "correctIndex": 2,
    "explanation": "En position de type, typeof se réfère au type d’une valeur ou propriété existante. Il est souvent combiné avec keyof pour dériver des unions de clés à partir d’une valeur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "inference"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Qu’ajoute satisfies à une expression ?",
    "options": [
      "Une vérification que l’expression tient dans un type tout en préservant son type inféré",
      "Une assertion runtime qui lève une erreur en cas d’inadéquation",
      "Une conversion de chaque propriété en readonly",
      "Un nouveau nom pour le type de l’expression"
    ],
    "correctIndex": 0,
    "explanation": "L’opérateur satisfies vérifie l’assignabilité à un type cible sans élargir l’expression à ce type. Le type inféré de la valeur reste aussi précis que possible.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Quelle construction ne rétrécit pas un type union dans une branche de flot de contrôle ?",
    "options": [
      "Une vérification if sur un discriminant",
      "Lire la variable sans aucune vérification",
      "Un switch sur un discriminant littéral",
      "Une vérification typeof sur une union primitive"
    ],
    "correctIndex": 1,
    "explanation": "Le rétrécissement exige une vérification qui élimine des membres de l’union, comme une comparaison de discriminant ou un test typeof. Lire simplement la variable ne fournit aucune information de type nouvelle.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "unions"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Qu’est-ce qui est requis dans le type de retour d’un prédicat de type défini par l’utilisateur ?",
    "options": [
      "Uniquement le littéral booléen true",
      "Le mot-clé asserts suivi d’un type quelconque",
      "Le nom de la fonction",
      "Un nom de paramètre suivi de is et d’un type cible"
    ],
    "correctIndex": 3,
    "explanation": "Un type de retour de prédicat écrit param is Target indique au compilateur ce que signifie le résultat booléen. Lorsque la fonction retourne true, les appelants rétrécissent param à Target.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Pourquoi une union discriminée a-t-elle besoin d’un discriminant de type littéral ?",
    "options": [
      "Les vérifications d’égalité sur ce discriminant peuvent sélectionner exactement un membre de l’union",
      "Cela rend toutes les autres propriétés optionnelles",
      "Cela permet d’assigner l’union à tout objet",
      "Cela transforme l’union en intersection"
    ],
    "correctIndex": 0,
    "explanation": "Une propriété partagée avec des valeurs littérales distinctes agit comme une étiquette pour chaque membre. Comparer cette étiquette à un littéral permet à l’analyse du flot de contrôle de choisir le membre correspondant et de le rétrécir.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "En quoi protected diffère-t-il de private ?",
    "options": [
      "protected n’est disponible que dans le même fichier",
      "private autorise l’accès depuis les sous-classes",
      "protected autorise l’accès dans les sous-classes alors que private ne le permet pas",
      "protected rend une propriété statique"
    ],
    "correctIndex": 2,
    "explanation": "private restreint l’accès à la seule classe déclarante. protected autorise aussi l’accès depuis les classes dérivées.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Une classe abstraite peut-elle contenir une méthode entièrement implémentée ?",
    "options": [
      "Non, chaque membre doit être abstrait",
      "Oui, les classes abstraites peuvent mélanger des membres abstraits et concrets",
      "Uniquement si la classe n’a pas de constructeur",
      "Uniquement lorsque la méthode est privée"
    ],
    "correctIndex": 1,
    "explanation": "Les classes abstraites peuvent fournir des implémentations concrètes à côté de membres abstraits. Les membres abstraits doivent être implémentés par les classes dérivées concrètes.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Que fait export default dans un module ?",
    "options": [
      "Exporte automatiquement chaque déclaration",
      "Crée une variable globale",
      "Empêche tout autre export dans le fichier",
      "Fournit un export par défaut importé sans accolades"
    ],
    "correctIndex": 3,
    "explanation": "Un export par défaut est importé avec un nom local choisi librement et sans accolades. Un module peut aussi avoir des exports nommés à côté de l’export par défaut.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Que fournit declare module dans un fichier de déclaration ?",
    "options": [
      "Une déclaration de module ambiant décrivant un module externe",
      "Un enrobage runtime autour d’un module",
      "Une nouvelle implémentation du module",
      "Un script de build pour le module"
    ],
    "correctIndex": 0,
    "explanation": "Une déclaration de module ambiant indique au compilateur la forme d’un module sans fournir son implémentation. Elle est utile pour les bibliothèques non typées et les fichiers de déclaration.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque deux espaces de noms partagent un nom dans le même programme ?",
    "options": [
      "Le deuxième est ignoré",
      "Une erreur d’identifiant dupliqué est toujours signalée",
      "Leurs membres exportés sont fusionnés en un seul espace de noms",
      "Tous les membres deviennent privés"
    ],
    "correctIndex": 2,
    "explanation": "Les déclarations d’espaces de noms portant le même nom sont fusionnées. Les membres exportés de chaque déclaration font partie de l’unique espace de noms fusionné.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Quel champ tsconfig liste explicitement les fichiers à inclure sans motifs glob ?",
    "options": [
      "exclude",
      "files",
      "include",
      "extends"
    ],
    "correctIndex": 1,
    "explanation": "Le champ files prend une liste explicite de chemins de fichiers. Le champ include prend plutôt en charge les motifs glob et est généralement associé à exclude.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Lorsque strict est activé, quelle vérification associée est activée ?",
    "options": [
      "allowJs",
      "noEmit",
      "skipLibCheck",
      "strictNullChecks"
    ],
    "correctIndex": 3,
    "explanation": "L’interrupteur principal strict active une famille de vérifications dont strictNullChecks, noImplicitAny et strictFunctionTypes. Les vérifications individuelles peuvent toujours être désactivées explicitement.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "tsconfig"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Que signale noUnusedLocals ?",
    "options": [
      "Les variables locales déclarées mais jamais lues",
      "Les annotations de retour manquantes",
      "Tous les paramètres any implicites",
      "Les fichiers hors de la liste include"
    ],
    "correctIndex": 0,
    "explanation": "noUnusedLocals signale les déclarations locales jamais lues. Cela aide à supprimer le code mort mais n’exige pas d’annotations de retour explicites.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Que produit emitDeclarationOnly ?",
    "options": [
      "Uniquement des fichiers JavaScript",
      "Des cartes sources mais pas de déclarations",
      "Uniquement des fichiers de déclaration",
      "Uniquement le registre des modules compilés"
    ],
    "correctIndex": 2,
    "explanation": "Avec emitDeclarationOnly, TypeScript écrit des fichiers d.ts et saute la sortie JavaScript. L’option exige que declaration ou composite soit activé.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Que permet composite pour un projet utilisé par des références de projet ?",
    "options": [
      "Désactiver la vérification de type",
      "La sortie de déclarations et les builds incrémentaux",
      "La publication automatique sur npm",
      "La fusion d’espaces de noms globaux"
    ],
    "correctIndex": 1,
    "explanation": "Définir composite force la sortie de déclarations et la compilation incrémentale. Ce sont les exigences pour qu’un projet puisse être référencé par d’autres projets.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Quel est le but principal de tsc --build ?",
    "options": [
      "Formater les fichiers sources",
      "Exécuter une suite de tests",
      "Émettre uniquement les déclarations pour un fichier",
      "Construire les projets et leurs références de manière incrémentale"
    ],
    "correctIndex": 3,
    "explanation": "Le mode build lit les références de projet, vérifie si les sorties sont à jour et reconstruit uniquement ce qui a changé. C’est le pilote prévu pour les solutions multi-projets.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "project-references"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Que se passe-t-il après un appel à une fonction d’assertion ?",
    "options": [
      "L’appelant continue avec le type asserté",
      "La fonction retourne un booléen à vérifier",
      "L’argument est élargi à unknown",
      "Le compilateur émet un objet d’assertion runtime"
    ],
    "correctIndex": 0,
    "explanation": "Une fonction d’assertion a un type de retour comme asserts x is string. Après l’appel, l’analyse du flot de contrôle traite x comme rétréci sur le chemin normal.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Qu’a changé TypeScript 3.7 pour les alias de types récursifs ?",
    "options": [
      "Ils ont été entièrement interdits",
      "Ils sont devenus limités aux interfaces uniquement",
      "Ils sont évalués paresseusement, de sorte que les alias autoréférentiels sont autorisés",
      "Ils exigent le type any"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript 3.7 a différé la résolution des alias de types afin que les alias puissent se référer directement à eux-mêmes. Cela a facilité l’expression de formes récursives comme les arbres JSON.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un paramètre de type par défaut ?",
    "options": [
      "Un paramètre qui infère toujours any",
      "Un paramètre de type avec un repli utilisé lorsque l’inférence ne peut pas en fournir un",
      "Un paramètre dont la valeur est optionnelle à l’exécution",
      "Un paramètre déclaré après un paramètre de reste"
    ],
    "correctIndex": 1,
    "explanation": "Un paramètre de type peut avoir une valeur par défaut écrite avec un signe égal. Lorsqu’aucun candidat n’est inféré, le compilateur utilise ce type par défaut.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Qu’est-ce que le typage contextuel ?",
    "options": [
      "Ajouter des annotations après la compilation",
      "Inférer un type à partir d’un nom de variable",
      "Convertir une union en intersection",
      "Inférer les types de paramètres à partir du type attendu au site d’appel"
    ],
    "correctIndex": 3,
    "explanation": "Lorsqu’une expression de fonction est utilisée là où un type de fonction est attendu, les types de paramètres coulent vers l’intérieur depuis ce type attendu. Cela permet aux callbacks d’omettre les annotations dans de nombreux cas.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "callbacks"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "À quoi une valeur doit-elle satisfaire pour être assignable à une intersection de deux types d’objets ?",
    "options": [
      "Tous les membres des deux types d’objets",
      "L’un ou l’autre des deux types d’objets",
      "Uniquement le premier type d’objet",
      "Uniquement les propriétés aux noms correspondants"
    ],
    "correctIndex": 0,
    "explanation": "Une intersection exige qu’une valeur satisfasse chaque type constitutif à la fois. Pour les types d’objets, cela signifie fournir les membres requis par les deux.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "object-types"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Que signifie l’élargissement d’un type littéral ?",
    "options": [
      "Remplacer un littéral par son union",
      "Convertir le littéral en chaîne runtime",
      "Étendre un type littéral étroit vers un type plus large comme string",
      "Supprimer le littéral du code source"
    ],
    "correctIndex": 2,
    "explanation": "Les emplacements mutables élargissent souvent un type littéral vers son type primitif de base. Par exemple, un littéral de chaîne dans une propriété mutable d’objet devient généralement string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "inference"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un enum hétérogène ?",
    "options": [
      "Un enum avec uniquement des membres calculés",
      "Un enum contenant des membres de types de valeurs différents",
      "Un enum déclaré dans une fonction",
      "Un enum sans aucun membre"
    ],
    "correctIndex": 1,
    "explanation": "Un enum hétérogène mélange des types de valeurs de membres comme des membres chaîne et numériques. TypeScript le permet même si les enums homogènes sont plus courants.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Quel est le type de retour d’une fonction dont le switch épuise une union et lève une erreur dans la branche par défaut ?",
    "options": [
      "void",
      "undefined",
      "unknown",
      "never"
    ],
    "correctIndex": 3,
    "explanation": "Un switch exhaustif gère chaque membre de l’union et le défaut lève une erreur, donc aucun retour normal n’est possible. TypeScript traite le type de retour de la fonction comme never.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "narrowing"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Que décrit une signature d’appel dans une interface ?",
    "options": [
      "Que les instances peuvent être invoquées comme des fonctions",
      "Que l’interface étend une classe",
      "Qu’une propriété est privée",
      "Que l’interface n’a que des membres statiques"
    ],
    "correctIndex": 0,
    "explanation": "Une signature d’appel comme (n: number): string rend les valeurs du type de l’interface appelables avec cette forme de paramètres et de retour. Elle est utile pour les objets portant aussi des propriétés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "interfaces"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Un paramètre requis peut-il suivre un paramètre optionnel dans une signature de fonction ?",
    "options": [
      "Oui, s’il a une valeur par défaut",
      "Oui, toujours",
      "Non, les paramètres requis doivent précéder les optionnels",
      "Uniquement dans les signatures de surcharge"
    ],
    "correctIndex": 2,
    "explanation": "Les paramètres optionnels et initialisés par défaut doivent venir après tous les paramètres requis. Sinon, un appel ne pourrait pas fournir l’argument requis sans aussi fournir l’optionnel.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Qu’exprime un paramètre de reste tuple comme ...args: [string, number] ?",
    "options": [
      "Un nombre quelconque de chaînes",
      "Exactement une chaîne suivie d’un nombre",
      "Un tableau de chaînes avec des nombres optionnels",
      "Seuls les deux premiers arguments sont vérifiés"
    ],
    "correctIndex": 1,
    "explanation": "Un paramètre de reste peut utiliser un type tuple pour exiger une séquence fixe d’arguments finaux. Les appels doivent fournir ces positions avec les types correspondants.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Pourquoi la signature d’implémentation d’une surcharge doit-elle être compatible avec chaque surcharge ?",
    "options": [
      "Parce que les surcharges sont émises comme des fonctions séparées",
      "Parce qu’elle devient une surcharge publique supplémentaire",
      "Parce qu’elle masque les noms de paramètres",
      "Parce que l’implémentation doit gérer tous les appels que les surcharges autorisent"
    ],
    "correctIndex": 3,
    "explanation": "Le corps d’implémentation est l’unique fonction runtime derrière toutes les surcharges. Ses types de paramètres et de retour doivent être assez larges pour accepter chaque forme d’appel déclarée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Quelle est la différence clé entre une signature d’indice et un type mappé ?",
    "options": [
      "Une signature d’indice contraint de nombreuses clés possibles, tandis qu’un type mappé crée des propriétés à partir d’un ensemble de clés",
      "Un type mappé ne fonctionne qu’à l’exécution",
      "Une signature d’indice ne peut utiliser que des clés chaîne",
      "Ce sont des syntaxes identiques avec des noms différents"
    ],
    "correctIndex": 0,
    "explanation": "Une signature d’indice donne un type de valeur à toute une famille de clés. Un type mappé itère sur une union de clés concrète pour produire un ensemble précis de propriétés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "mapped-types"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Lorsqu’une signature d’indice chaîne est présente, que doivent faire les propriétés explicites ?",
    "options": [
      "Utiliser uniquement des noms numériques",
      "Être déclarées comme méthodes",
      "Avoir des types assignables au type de valeur de la signature d’indice",
      "Être omises du type"
    ],
    "correctIndex": 2,
    "explanation": "Chaque propriété déclarée doit aussi tenir dans le type de valeur de la signature d’indice. Sinon, la propriété explicite entrerait en conflit avec la règle pour toutes les clés chaîne.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Quelle contrainte Pick<T, K> impose-t-il à K ?",
    "options": [
      "K doit être un primitif",
      "K doit étendre keyof T",
      "K doit être un type de fonction",
      "K doit être une clé readonly"
    ],
    "correctIndex": 1,
    "explanation": "Pick est déclaré avec K extends keyof T. Toute clé hors de T est rejetée à la compilation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "keyof"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Quelle forme de type mappé rend chaque propriété readonly ?",
    "options": [
      "{ [K in keyof T]: T[K] }",
      "{ [K in keyof T]?: T[K] }",
      "{ [K: keyof T]: T[K] }",
      "{ readonly [K in keyof T]: T[K] }"
    ],
    "correctIndex": 3,
    "explanation": "Le modificateur readonly placé avant la clause de propriété mappée rend chaque propriété produite readonly. L’accès indicé avec T[K] préserve les types de propriétés d’origine.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Que fait infer à l’intérieur d’un type conditionnel ?",
    "options": [
      "Il introduit une variable de type à inférer à partir du type vérifié",
      "Il effectue une conversion runtime",
      "Il rétrécit une valeur dans une branche",
      "Il marque un type comme optionnel"
    ],
    "correctIndex": 0,
    "explanation": "Le mot-clé infer déclare une variable de type dont la valeur est déduite pendant l’évaluation du type conditionnel. Il n’est légal que dans la clause extends d’un type conditionnel.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "inference"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Quels types intrinsèques opèrent sur les types littéraux de chaînes en positions de types littéraux de gabarit ?",
    "options": [
      "Array, Promise et Record",
      "Partial, Required et Pick",
      "Uppercase, Lowercase, Capitalize et Uncapitalize",
      "keyof, typeof et satisfies"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript fournit quatre types intrinsèques de manipulation de chaînes pour transformer les types littéraux de chaînes. Ils sont évalués par le compilateur et n’ont besoin d’aucun auxiliaire runtime.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "satisfies élargit-il le type inféré d’une valeur ?",
    "options": [
      "Oui, il élargit toujours au type vérifié",
      "Non, il conserve le type inféré précis tout en vérifiant l’assignabilité",
      "Uniquement pour les littéraux numériques",
      "Uniquement lorsque la valeur est un tableau"
    ],
    "correctIndex": 1,
    "explanation": "Contrairement à une annotation de type, satisfies ne remplace pas le type inféré par le type cible. Il vérifie seulement que l’expression tient dans la cible, conservant la précision.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "À quoi une vérification de vérité rétrécit-elle une union ?",
    "options": [
      "Aux membres de l’union avec uniquement des types littéraux",
      "Toujours à l’ensemble vide",
      "À l’union complète inchangée",
      "Aux membres pouvant être véridiques dans la branche vraie"
    ],
    "correctIndex": 3,
    "explanation": "Dans la branche vraie d’une instruction if, TypeScript supprime les membres de l’union qui ne peuvent pas être véridiques. Cela élimine couramment null, undefined, zéro et la chaîne vide.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "any-unknown-never"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Que rétrécit l’opérateur in dans un garde de type ?",
    "options": [
      "Une union aux membres qui déclarent la propriété testée",
      "Une chaîne en nombre",
      "Un objet en primitif",
      "Une propriété readonly en mutable"
    ],
    "correctIndex": 0,
    "explanation": "Vérifier qu’un nom de propriété est dans un objet rétrécit le type d’objet aux membres de l’union possédant cette propriété. La branche opposée se rétrécit aux membres ne l’ayant pas.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Dans une union discriminée entièrement exhaustive, quel type la valeur a-t-elle dans la branche par défaut ?",
    "options": [
      "unknown",
      "any",
      "never",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Après que chaque discriminant a été traité, aucun membre de l’union ne reste possible. TypeScript rétrécit la valeur à never, ce qui permet des vérifications exhaustives.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Pourquoi un paramètre this explicite n’est-il pas utile dans une fonction fléchée ?",
    "options": [
      "Les fonctions fléchées ne peuvent pas avoir de paramètres",
      "Les fonctions fléchées capturent this depuis la portée environnante",
      "Les fonctions fléchées ne peuvent pas être assignées à des variables",
      "Les fonctions fléchées sont toujours async"
    ],
    "correctIndex": 1,
    "explanation": "Les fonctions fléchées n’ont pas leur propre liaison this. Elles capturent this lexicalement, donc un paramètre this ne peut pas décrire un récepteur dynamique pour elles.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Quel est l’avantage de typer le retour d’un callback comme void ?",
    "options": [
      "Cela force le callback à retourner uniquement undefined",
      "Cela rend le callback asynchrone",
      "Cela empêche de passer des fonctions nommées",
      "Cela permet de passer des fonctions retournant toute valeur"
    ],
    "correctIndex": 3,
    "explanation": "Un type de callback retournant void signifie que l’appelant ignore le résultat. Les fonctions retournant des valeurs restent assignables à ce type de callback.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Quel est le type inféré de v ?\n\n```\nfunction first<T extends { length: number }>(x: T) {\n  return x.length;\n}\nconst v = first([1, 2]);\n```",
    "options": [
      "T[]",
      "number",
      "string",
      "Erreur de compilation : number n’a pas de length"
    ],
    "correctIndex": 1,
    "explanation": "Un tableau satisfait la contrainte de longueur, donc T est inféré comme number[]. La propriété x.length est un nombre, donc v est un number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "inference"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nfunction f(this: { n: number }) {\n  return this.n;\n}\nf();\n```",
    "options": [
      "Il retourne undefined",
      "Il retourne 0",
      "Il journalise une erreur uniquement à l’exécution",
      "Erreur de compilation : le contexte this n’est pas compatible"
    ],
    "correctIndex": 3,
    "explanation": "Le paramètre this exige un récepteur avec une propriété n numérique. Un appel nu fournit un récepteur void, qui ne satisfait pas cette exigence.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Quelle est la valeur de result ?\n\n```\nconst nums = [1, 2, 3];\nconst result = nums.filter((n) => n > 1).length;\n```",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "Le callback conserve 2 et 3 car tous deux sont supérieurs à 1. Le tableau filtré a une longueur de 2.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "inference"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Quel est le type inféré de y ?\n\n```\ntype Point = { x: number; y?: number };\nconst p: Point = { x: 1 };\nconst y = p.y?.toFixed(1);\n```",
    "options": [
      "number",
      "string",
      "string | undefined",
      "Erreur de compilation : y peut manquer"
    ],
    "correctIndex": 2,
    "explanation": "Le chaînage optionnel court-circuite à undefined lorsque y est absent. Sinon toFixed retourne une chaîne, donc le résultat est string | undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "inference"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Quel est le type inféré de value ?\n\n```\nconst dict: { [key: string]: number | undefined } = {};\nconst value = dict.missing;\n```",
    "options": [
      "number",
      "number | undefined",
      "undefined",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "Une lecture via une signature d’indice chaîne a le type de valeur déclaré. Comme undefined est inclus, le résultat est number | undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "inference"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Quels membres ro a-t-il ?\n\n```\ntype M<T> = { readonly [K in keyof T]?: T[K] };\ntype ro = M<{ a: number }>;\n```",
    "options": [
      "Un a requis et mutable de type number",
      "Aucun membre car l’ensemble de clés est vide",
      "Une signature d’indice pour toutes les clés",
      "Un a optionnel et readonly de type number"
    ],
    "correctIndex": 3,
    "explanation": "Mapper sur keyof produit la propriété a, puis les modificateurs readonly et point d’interrogation sont appliqués. Les lectures de cette propriété incluent undefined sous strictNullChecks.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Quel est le type de P ?\n\n```\ntype Base = { a: number; b?: string };\ntype P = Required<Base>;\n```",
    "options": [
      "{ a: number; b: string }",
      "{ a?: number; b?: string }",
      "{ readonly a: number; readonly b: string }",
      "{ a: number }"
    ],
    "correctIndex": 0,
    "explanation": "Required supprime le modificateur optionnel de chaque propriété. La propriété b reste dans le type mais est désormais requise.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Quel est le type inféré de T ?\n\n```\ntype E<T> = T extends string | number ? T : never;\ntype T = E<boolean>;\n```",
    "options": [
      "boolean",
      "string | number",
      "never",
      "unknown"
    ],
    "correctIndex": 2,
    "explanation": "boolean n’étend ni string ni number. Le type conditionnel sélectionne donc sa branche fausse, never.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Quel est le type inféré de U ?\n\n```\ntype U = Uppercase<\"on\" | \"off\">;\n```",
    "options": [
      "\"on\" | \"off\"",
      "\"ON\" | \"OFF\"",
      "string",
      "\"On\" | \"Off\""
    ],
    "correctIndex": 1,
    "explanation": "Le type intrinsèque Uppercase est appliqué à chaque membre de l’union. Le résultat est l’union des deux littéraux en majuscules.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Quel est le type inféré de K ?\n\n```\ntype K = keyof { [key: string]: number };\n```",
    "options": [
      "never",
      "\"key\"",
      "number",
      "string | number"
    ],
    "correctIndex": 3,
    "explanation": "Une signature d’indice chaîne autorise les clés chaîne et à apparence numérique. TypeScript signale string | number pour son type keyof.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "index-signatures"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Quel est le type inféré de T ?\n\n```\nconst cfg = { retries: 3, mode: \"fast\" as const };\ntype T = typeof cfg;\n```",
    "options": [
      "{ retries: number; mode: \"fast\" }",
      "{ retries: 3; mode: \"fast\" }",
      "{ retries: number; mode: string }",
      "{ retries: 3; mode: string }"
    ],
    "correctIndex": 0,
    "explanation": "La propriété mutable retries s’élargit à number. L’assertion as const sur mode conserve cette propriété comme type littéral fast.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "inference"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nconst c = { port: 80, host: \"localhost\" } satisfies { port: number };\nc.port = \"80\";\n```",
    "options": [
      "Il compile parce que satisfies définit port sur string",
      "Il retourne 80 à l’exécution",
      "Erreur de compilation : string n’est pas assignable à number",
      "Erreur de compilation : host manque dans le type vérifié"
    ],
    "correctIndex": 2,
    "explanation": "satisfies vérifie l’objet mais préserve le type number inféré pour port. La propriété supplémentaire host est autorisée car le type vérifié ne l’interdit pas.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "object-types"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Quel est le type de x dans le retour final ?\n\n```\nfunction f(x: string | number | boolean) {\n  if (typeof x === \"string\" || typeof x === \"number\") return x;\n  return x;\n}\n```",
    "options": [
      "string | number",
      "boolean",
      "string | number | boolean",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "Le retour anticipé supprime string et number de l’union. Seul boolean reste dans la branche finale.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nfunction isArr(x: unknown): x is number[] {\n  return Array.isArray(x) && x.every((n) => typeof n === \"number\");\n}\nlet v: unknown = [\"a\"];\nif (isArr(v)) v[0].toFixed(1);\n```",
    "options": [
      "Erreur de compilation : Array.isArray retourne uniquement un booléen",
      "Erreur de compilation : le prédicat ne peut pas utiliser Array.isArray",
      "Il lève une erreur à la compilation parce que v est unknown",
      "Il compile et v est rétréci en number[] dans le if"
    ],
    "correctIndex": 3,
    "explanation": "Un prédicat défini par l’utilisateur rétrécit v dans la branche gardée. La valeur runtime contient une chaîne, donc cette branche ne s’exécuterait pas ici.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Quel est le type de sh dans la branche par défaut ?\n\n```\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number };\nfunction f(sh: Shape) {\n  switch (sh.kind) {\n    case \"circle\": return sh.r;\n    case \"square\": return sh.s;\n    default: return sh;\n  }\n}\n```",
    "options": [
      "never",
      "Shape",
      "unknown",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les deux valeurs possibles du discriminant sont traitées avant la branche par défaut. Aucun membre de l’union ne reste, donc sh se rétrécit à never.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nclass A {\n  protected x = 1;\n}\nconst a = new A();\na.x;\n```",
    "options": [
      "Il retourne 1",
      "Il retourne undefined",
      "Erreur de compilation : les membres protected ne sont pas accessibles ici",
      "Il journalise le nom de la propriété"
    ],
    "correctIndex": 2,
    "explanation": "Un membre protected n’est accessible qu’à l’intérieur de la classe déclarante et des classes dérivées. Une variable ordinaire hors de la hiérarchie de classes ne peut pas le lire.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Que se passe-t-il lorsque run est appelé ?\n\n```\nabstract class Base {\n  abstract run(): void;\n  log() { console.log(\"ok\"); }\n}\nclass Impl extends Base {\n  run() { this.log(); }\n}\nnew Impl().run();\n```",
    "options": [
      "Erreur de compilation : les classes abstraites ne peuvent pas définir de méthodes concrètes",
      "Il journalise ok",
      "Erreur de compilation : Impl doit implémenter log",
      "Il lève une erreur parce que run est abstraite"
    ],
    "correctIndex": 1,
    "explanation": "Une classe abstraite peut fournir des méthodes concrètes à côté des abstraites. Impl implémente run, et l’appel atteint la méthode log héritée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Qu’est-ce qui est exporté depuis ce module ?\n\n```\nexport const a = 1;\nconst b = 2;\nexport default a;\n```",
    "options": [
      "Uniquement b",
      "a et b comme exports nommés",
      "Rien parce que default masque les exports nommés",
      "Un export nommé a et un export par défaut de valeur 1"
    ],
    "correctIndex": 3,
    "explanation": "Le mot-clé export sur a en fait un export nommé. La clause export default rend la valeur de a disponible aussi comme export par défaut.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Qu’autorise cette déclaration ?\n\n```\ndeclare module \"legacy-lib\" {\n  export function run(): void;\n}\n```",
    "options": [
      "Des imports typés de run depuis legacy-lib sans implémentation",
      "Une implémentation runtime de run",
      "Une classe nommée module",
      "L’inclusion automatique du code source de la bibliothèque"
    ],
    "correctIndex": 0,
    "explanation": "Une déclaration de module ambiant fournit des informations de type pour un module existant. Elle n’émet aucune implémentation runtime.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Que vaut o.value ?\n\n```\nnamespace Utils {\n  export const value = 2;\n}\nconst o = { value: Utils.value };\n```",
    "options": [
      "0",
      "1",
      "2",
      "Erreur de compilation : les espaces de noms ne peuvent pas avoir de membres const"
    ],
    "correctIndex": 2,
    "explanation": "Le const exporté dans l’espace de noms vaut 2. Lire Utils.value produit cette valeur pour la propriété de l’objet.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Que se passe-t-il avec cette configuration ?\n\n```\nconst x: number = 1;\n{\n  \"compilerOptions\": { \"strict\": true },\n  \"include\": [\"app.ts\"]\n}\n```",
    "options": [
      "app.ts est ignoré parce que strict est activé",
      "app.ts est vérifié avec le mode strict activé",
      "Uniquement des fichiers de déclaration sont émis",
      "Le const x est émis mais pas vérifié"
    ],
    "correctIndex": 1,
    "explanation": "Le champ include sélectionne app.ts comme fichier d’entrée. L’option strict du compilateur active la famille de vérifications strictes pour ce fichier.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "strict-mode"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Que se passe-t-il lorsque strict vaut true ?\n\n```\nclass C {\n  x: number;\n}\n```",
    "options": [
      "x est inféré comme any",
      "x est initialisé à 0",
      "La classe devient abstraite",
      "Erreur de compilation : la propriété x n’a pas d’initialisateur et n’est pas certainement assignée"
    ],
    "correctIndex": 3,
    "explanation": "Le mode strict active strictPropertyInitialization. Une propriété déclarée comme number doit être initialisée à la déclaration ou dans le constructeur.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "classes"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Que signale noUnusedLocals ici ?\n\n```\nconst used = 1;\nconst unused = 2;\nconsole.log(used);\n```",
    "options": [
      "unused est déclaré mais jamais lu",
      "used est déclaré mais jamais lu",
      "Annotation de type manquante sur used",
      "L’objet console est unknown"
    ],
    "correctIndex": 0,
    "explanation": "used est lu par l’appel console.log. unused n’a aucune lecture, donc noUnusedLocals le signale.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Qu’est-ce qui est émis pour ce fichier lorsque emitDeclarationOnly vaut true ?\n\n```\nexport const n = 1;\n```",
    "options": [
      "Uniquement n.js",
      "n.js et n.d.ts",
      "Uniquement un fichier de déclaration avec le n exporté",
      "Aucune sortie"
    ],
    "correctIndex": 2,
    "explanation": "Le mode emit declaration only écrit des fichiers de déclaration et saute la sortie JavaScript. La constante exportée est décrite dans le fichier de déclaration généré.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Quel réglage de projet est requis pour les builds référencés ?\n\n```\nexport const build = true;\n{\n  \"compilerOptions\": { \"composite\": true }\n}\n```",
    "options": [
      "allowJs",
      "composite",
      "noEmitHelpers",
      "preserveConstEnums"
    ],
    "correctIndex": 1,
    "explanation": "Un projet référencé doit définir composite à true. Ce réglage force la sortie de déclarations et les informations incrémentales pour le mode build.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Quelle commande construit cette configuration de manière incrémentale ?\n\n```\nexport const ready = true;\n{\n  \"files\": [],\n  \"references\": [{ \"path\": \"./app\" }]\n}\n```",
    "options": [
      "tsc --noEmit",
      "tsc --init",
      "tsc --watch uniquement",
      "tsc --build"
    ],
    "correctIndex": 3,
    "explanation": "Le mode build suit les références de projet et vérifie quelles sorties doivent être reconstruites. La commande tsc --build est le point d’entrée standard.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "project-references"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Quel est le type inféré de n ?\n\n```\nfunction assertString(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new Error(\"bad\");\n}\nlet v: unknown = \"ok\";\nassertString(v);\nconst n = v.length;\n```",
    "options": [
      "number",
      "string",
      "unknown",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "La fonction d’assertion rétrécit v en string après l’appel. La propriété length d’une chaîne est un nombre.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Quel est le type inféré de node ?\n\n```\ntype Node = { value: number; next?: Node };\nconst node: Node = { value: 1, next: { value: 2 } };\n```",
    "options": [
      "{ value: number }",
      "any",
      "Node",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "L’annotation donne à node le type récursif Node. L’objet imbriqué est vérifié par rapport au même type pour la propriété optionnelle next.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Qu’est-ce qui est inféré pour pair ?\n\n```\nfunction makePair<T>(a: T, b: T): [T, T] {\n  return [a, b];\n}\nconst pair = makePair(1, 2);\n```",
    "options": [
      "number[]",
      "[number, number]",
      "[1, 2]",
      "[unknown, unknown]"
    ],
    "correctIndex": 1,
    "explanation": "Les deux arguments infèrent T comme number. Le tuple de retour déclaré a alors deux positions number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Quel est le type contextuel de n ?\n\n```\nfunction run(cb: (n: number) => string) {}\nrun((n) => n.toFixed(1));\n```",
    "options": [
      "any",
      "string",
      "number | string",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "La signature de callback attendue donne à n le type number. Le corps du callback retourne une chaîne, correspondant au type de résultat attendu.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "callbacks"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\ntype A = { kind: \"a\"; x: number };\ntype B = { kind: \"b\"; y: number };\nconst c: A & B = { kind: \"a\", x: 1, y: 2 };\n```",
    "options": [
      "Erreur de compilation : kind doit satisfaire à la fois \"a\" et \"b\"",
      "Il compile parce que y est supplémentaire",
      "Il compile et kind devient string",
      "Erreur de compilation : les intersections ne peuvent pas contenir de littéraux"
    ],
    "correctIndex": 0,
    "explanation": "L’intersection exige que kind soit à la fois le littéral a et le littéral b. Cette combinaison vaut never, donc le littéral d’objet est rejeté.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "literals"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Quel est le type inféré de v ?\n\n```\nlet v = { status: \"ok\" };\nv.status = \"error\";\n```",
    "options": [
      "{ status: \"ok\" }",
      "{ status: \"error\" }",
      "{ status: string }",
      "Erreur de compilation : status est readonly"
    ],
    "correctIndex": 2,
    "explanation": "Une propriété mutable d’objet élargit son initialisateur littéral de chaîne à string. Assigner une autre chaîne est donc autorisé.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "inference"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Quelle est la valeur de x ?\n\n```\nenum E { A = 1, B = A + 2 }\nconst x: E = E.B;\n```",
    "options": [
      "1",
      "3",
      "2",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Le membre B est calculé à partir du membre précédent A plus 2. Sa valeur est 3.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nfunction exhaustive(x: \"a\" | \"b\"): never {\n  if (x === \"a\") throw new Error(\"a\");\n  if (x === \"b\") throw new Error(\"b\");\n}\nexhaustive(\"a\");\n```",
    "options": [
      "Erreur de compilation : tous les chemins ne retournent pas une valeur",
      "Erreur de compilation : never ne peut pas être un type de retour",
      "Il retourne undefined à l’exécution",
      "Il compile parce que chaque chemin lève une erreur"
    ],
    "correctIndex": 3,
    "explanation": "Les deux membres de l’union mènent à une levée d’erreur, donc la fonction ne retourne jamais normalement. Cela satisfait l’annotation de retour never explicite.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "narrowing"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Quel est le type inféré de handler ?\n\n```\ntype Handler = { (n: number): string };\nconst handler: Handler = (n) => n.toFixed(0);\n```",
    "options": [
      "(n: number) => string",
      "(n: number) => number",
      "(n: string) => string",
      "any"
    ],
    "correctIndex": 0,
    "explanation": "La signature d’appel fournit le type de paramètre number, et toFixed retourne une chaîne. La variable annotée a donc ce type de fonction.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "inference"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nfunction f(a?: number, b: number) {\n  return a + b;\n}\n```",
    "options": [
      "Il compile et b vaut 0 par défaut",
      "Il compile parce que les paramètres optionnels peuvent être omis partout",
      "Erreur de compilation : un paramètre requis ne peut pas suivre un paramètre optionnel",
      "Erreur de compilation : a doit être initialisé"
    ],
    "correctIndex": 2,
    "explanation": "Un paramètre optionnel doit venir après tous les paramètres requis. Ici, le b requis suit le a optionnel, ce qui n’est pas autorisé.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Quel est le type inféré de r ?\n\n```\nfunction f(...rest: [string, number]) {\n  return rest;\n}\nconst r = f(\"a\", 1);\n```",
    "options": [
      "(string | number)[]",
      "[string, number]",
      "string[]",
      "[string, number?]"
    ],
    "correctIndex": 1,
    "explanation": "Un paramètre de reste tuple conserve la séquence exacte des types d’arguments finaux. L’appel fournit une chaîne et un nombre, donc r est un tuple à deux éléments.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "inference"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nfunction f(x: string): number;\nfunction f(x: number): string;\nfunction f(x: string | number): string | number {\n  return typeof x === \"string\" ? x.length : String(x);\n}\nconst r = f(true);\n```",
    "options": [
      "r est string",
      "r est number",
      "r est string | number",
      "Erreur de compilation : aucune surcharge ne correspond à boolean"
    ],
    "correctIndex": 3,
    "explanation": "Les appelants ne voient que les deux signatures de surcharge, dont aucune n’accepte un booléen. La signature d’implémentation ne fait pas partie de l’ensemble public de surcharges.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\ntype P = { x: number };\nconst p: P = { x: 1, y: 2 };\n```",
    "options": [
      "Erreur de compilation : un littéral d’objet ne peut spécifier que des propriétés connues",
      "Il compile et y est ignoré",
      "Il compile et y est ajouté à P",
      "Erreur de compilation : x doit être une chaîne"
    ],
    "correctIndex": 0,
    "explanation": "La vérification des propriétés excédentaires rejette les propriétés inconnues dans un littéral d’objet assigné à un type sans signature d’indice. La propriété y n’est pas déclarée dans P.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "index-signatures"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nconst d: { [key: string]: number } = { a: 1 };\nd.b = \"2\";\n```",
    "options": [
      "Il compile parce que b est nouveau",
      "Il retourne 2 à l’exécution",
      "Erreur de compilation : string n’est pas assignable à number",
      "Erreur de compilation : les signatures d’indice sont readonly"
    ],
    "correctIndex": 2,
    "explanation": "Chaque écriture via une signature d’indice chaîne doit utiliser le type de valeur déclaré. Une chaîne ne peut pas être assignée là où un number est requis.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Quel est le type inféré de R ?\n\n```\ntype R = Readonly<Pick<{ a: number; b: string }, \"a\">>;\n```",
    "options": [
      "{ a: number }",
      "{ readonly a: number }",
      "{ readonly a: number; readonly b: string }",
      "{ a?: number }"
    ],
    "correctIndex": 1,
    "explanation": "Pick sélectionne d’abord la propriété a. Readonly marque ensuite cette propriété sélectionnée comme readonly tout en conservant son type number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Quel est le type inféré de M ?\n\n```\ntype M = { [K in \"a\" | \"b\"]: K };\n```",
    "options": [
      "{ a: string; b: string }",
      "{ a: \"b\"; b: \"a\" }",
      "string[]",
      "{ a: \"a\"; b: \"b\" }"
    ],
    "correctIndex": 3,
    "explanation": "Le type mappé crée une propriété pour chaque clé de l’union. Le type de valeur est la clé elle-même, donc chaque propriété contient son propre littéral de clé.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "literals"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Quel est le type inféré de U ?\n\n```\ntype Unwrap<T> = T extends Array<infer E> ? E : T;\ntype U = Unwrap<string[]>;\n```",
    "options": [
      "string",
      "string[]",
      "never",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "Le type vérifié correspond à Array<infer E>, donc E est inféré comme string. Le type conditionnel retourne ce type d’élément inféré.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "inference"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Quel est le type inféré de P ?\n\n```\ntype P = Capitalize<\"click\" | \"hover\">;\n```",
    "options": [
      "\"click\" | \"hover\"",
      "string",
      "\"Click\" | \"Hover\"",
      "\"CLICK\" | \"HOVER\""
    ],
    "correctIndex": 2,
    "explanation": "Le type intrinsèque Capitalize met en majuscule le premier caractère de chaque membre littéral de chaîne. Il ne change pas les caractères restants.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Quel est le type inféré de c ?\n\n```\nconst c = { a: 1, b: \"x\" } satisfies Record<string, number | string>;\n```",
    "options": [
      "Record<string, number | string>",
      "{ a: number; b: string }",
      "{ a: 1; b: \"x\" }",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "satisfies vérifie l’objet par rapport au type Record mais préserve sa propre forme inférée. Les propriétés mutables élargissent leurs initialisateurs littéraux, donnant number et string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "utility-types"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Quel est le type de x après la vérification ?\n\n```\nfunction f(x: string | null) {\n  if (!x) return;\n  return x.length;\n}\n```",
    "options": [
      "string | null",
      "null",
      "never",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "Retourner depuis la branche fausse supprime null de l’union. Le type restant dans le code après la vérification est string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nfunction isDate(x: unknown): x is Date {\n  return x instanceof Date;\n}\nlet v: unknown = new Date();\nif (isDate(v)) v.toISOString();\n```",
    "options": [
      "Il compile et v est rétréci en Date dans le if",
      "Erreur de compilation : instanceof n’est pas autorisé dans les prédicats",
      "Erreur de compilation : unknown ne peut pas contenir un Date",
      "Il rétrécit v uniquement en object"
    ],
    "correctIndex": 0,
    "explanation": "Le type de retour de prédicat rétrécit v en Date lorsque la fonction retourne true. L’appel à la méthode Date est alors valide dans la branche.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Quel est le type inféré de r ?\n\n```\ntype Msg = { type: \"text\"; body: string } | { type: \"image\"; url: string };\nfunction f(m: Msg) {\n  if (m.type === \"image\") return m.url;\n  return m.body;\n}\nconst r = f({ type: \"text\", body: \"hi\" });\n```",
    "options": [
      "\"hi\"",
      "string | undefined",
      "string",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "La vérification du discriminant rétrécit la branche image à sa propriété url, et la branche restante à body. Les deux expressions de retour sont des chaînes, donc r est string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nconst obj = {\n  n: 1,\n  get(this: { n: number }) { return this.n; }\n};\nconst get = obj.get;\nget();\n```",
    "options": [
      "Il retourne 1",
      "Erreur de compilation : la fonction extraite a un contexte this incompatible",
      "Il retourne undefined",
      "Il journalise le corps de la méthode"
    ],
    "correctIndex": 1,
    "explanation": "Extraire la méthode fait perdre son récepteur d’origine. L’appel nu a un contexte this void, qui ne correspond pas au type this déclaré.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Quelle est la valeur de total ?\n\n```\nfunction apply(cb: (n: number) => number) {\n  return cb(3);\n}\nconst total = apply((n) => n * n) + apply((n) => n + 1);\n```",
    "options": [
      "10",
      "12",
      "6",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "Le premier callback reçoit 3 et retourne 9. Le second retourne 4, donc la somme stockée dans total vaut 13.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Qu’est-ce qu’une propriété-paramètre dans une classe TypeScript ?",
    "options": [
      "Une propriété déclarée avec uniquement un getter",
      "Une propriété dont le type est toujours unknown",
      "Une propriété dont le type est inféré d’un décorateur",
      "Un paramètre du constructeur marqué public, private, protected ou readonly qui crée aussi une propriété"
    ],
    "correctIndex": 3,
    "explanation": "Marquer un paramètre du constructeur avec un modificateur d’accès ou readonly déclare et initialise à la fois une propriété d’instance à partir de l’argument. Cela évite d’écrire un champ séparé et une assignation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Que empêche le modificateur readonly sur une propriété de classe ?",
    "options": [
      "L’assignation après la construction, sauf dans le constructeur",
      "La lecture de la propriété depuis l’extérieur de la classe",
      "La sous-classification de la classe conteneuse",
      "L’utilisation de la propriété comme argument de type"
    ],
    "correctIndex": 0,
    "explanation": "Une propriété readonly peut être initialisée à sa déclaration ou dans le constructeur, mais les assignations ultérieures sont des erreurs. Elle ne change pas par elle-même la visibilité.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Quel est le niveau d’accès par défaut d’un membre de classe lorsqu’aucun modificateur n’est écrit ?",
    "options": [
      "private",
      "protected",
      "public",
      "internal"
    ],
    "correctIndex": 2,
    "explanation": "Les membres sont publics par défaut, donc ils peuvent être lus et écrits partout où la classe est visible. Le mot-clé public explicite documente le même comportement.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Quel modificateur autorise l’accès depuis la classe déclarante et ses sous-classes mais pas depuis du code sans rapport ?",
    "options": [
      "readonly",
      "public",
      "private",
      "protected"
    ],
    "correctIndex": 3,
    "explanation": "protected autorise l’accès via les instances de la classe déclarante ou de ses sous-classes. Du code sans rapport ne peut ni lire ni écrire un membre protected.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "En quoi un champ privé # diffère-t-il d’un membre déclaré avec le mot-clé private ?",
    "options": [
      "Un champ # est entièrement effacé du JavaScript émis",
      "Le mot-clé private impose la confidentialité à l’exécution alors que # non",
      "Un champ # utilise la syntaxe JavaScript des champs privés et ne peut pas être accédé hors du corps de la classe, tandis que private n’est imposé que par le vérificateur",
      "Le mot-clé private ne fonctionne que sur les membres statiques"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript private est effacé et imposé uniquement pendant la vérification, donc un accès par crochets peut le contourner à l’exécution. Les champs # de JavaScript sont imposés par le runtime et ne sont pas des propriétés à clé chaîne.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu’on tente d’instancier une classe abstraite avec new ?",
    "options": [
      "Cela crée une instance avec les méthodes abstraites définies à undefined",
      "Cela compile uniquement en mode strict",
      "Cela retourne le constructeur de la sous-classe",
      "Cela produit une erreur de compilation"
    ],
    "correctIndex": 3,
    "explanation": "Les classes abstraites sont prévues uniquement comme classes de base, donc new sur l’une d’elles est une erreur de compilation. Une sous-classe concrète doit être instanciée à la place.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Que spécifie une déclaration de méthode abstraite ?",
    "options": [
      "Une implémentation privée partagée par les sous-classes",
      "Une méthode statique qui ne peut pas être redéfinie",
      "Une signature que chaque sous-classe concrète doit implémenter",
      "Une méthode dont le corps est généré à l’exécution"
    ],
    "correctIndex": 2,
    "explanation": "Une méthode abstraite déclare uniquement une signature, sans corps. Les classes dérivées concrètes doivent fournir une implémentation avec une signature compatible.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Avec experimentalDecorators activé, qu’émet TypeScript pour appliquer un décorateur de méthode classique ?",
    "options": [
      "Un appel __metadata(...) qui remplace le corps de la méthode",
      "Un appel __decorate(...) passant le décorateur, la cible, la clé de propriété et le descripteur",
      "Une assertion réservée aux types qui est effacée du JavaScript émis",
      "Une sous-classe générée qui remplace la méthode décorée à chaque appel"
    ],
    "correctIndex": 1,
    "explanation": "L’émission des décorateurs classiques utilise le helper __decorate (intégré ou importé depuis tslib) avec les décorateurs, la cible, la clé de propriété, et le descripteur ou le constructeur. Le helper applique les décorateurs lorsque la déclaration est évaluée, et un décorateur de méthode peut retourner un descripteur de remplacement ; __metadata est un helper distinct pour les métadonnées de conception.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Qu’est-ce qu’une fabrique de décorateurs ?",
    "options": [
      "Un décorateur appliqué uniquement aux paramètres",
      "Une fonction qui prend des arguments et retourne la fonction décorateur à appliquer",
      "Un décorateur intégré qui crée une classe",
      "Une option du compilateur qui génère des décorateurs"
    ],
    "correctIndex": 1,
    "explanation": "Écrire @factory(options) appelle d’abord factory avec ces options, puis applique la fonction retournée comme décorateur. Ce motif permet de configurer les décorateurs.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Quelle option tsconfig active la syntaxe de décorateurs héritée prise en charge par TypeScript ?",
    "options": [
      "experimentalDecorators",
      "declaration",
      "emitDecoratorMetadata",
      "allowSyntheticDefaultImports"
    ],
    "correctIndex": 0,
    "explanation": "experimentalDecorators active l’émission et la vérification classiques des décorateurs. emitDecoratorMetadata est une option séparée qui ajoute des métadonnées de types au moment de la conception.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "tsconfig"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un fichier avec un export ou un import de niveau supérieur devient-il en TypeScript ?",
    "options": [
      "Un script partageant des variables globales",
      "Un fichier de déclaration ambiant",
      "Un module avec sa propre portée",
      "Un espace de noms fusionné automatiquement avec la portée globale"
    ],
    "correctIndex": 2,
    "explanation": "Tout fichier contenant un import ou un export de niveau supérieur est un module, donc ses déclarations ne sont pas globales. Les autres fichiers doivent importer ce dont ils ont besoin.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Que fait import type { T } depuis un module ?",
    "options": [
      "Importe T comme valeur runtime et comme type",
      "Copie l’implémentation de T dans le fichier courant",
      "Renomme T en variable locale nommée type",
      "Importe T uniquement pour les positions de type et est effacé du JavaScript émis"
    ],
    "correctIndex": 3,
    "explanation": "Une clause import type ne peut être utilisée qu’en positions de type et est supprimée pendant l’émission. Elle exprime qu’aucune dépendance runtime n’est nécessaire.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules",
      "type-annotations"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Comment un export par défaut est-il importé sans utiliser de liaison nommée ?",
    "options": [
      "import { default as name } est la seule forme",
      "export name depuis le module",
      "require name depuis le module",
      "import name depuis le module"
    ],
    "correctIndex": 3,
    "explanation": "Un export par défaut peut être importé avec tout nom local via un import par défaut. Il peut aussi être importé explicitement comme import { default as name }.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Quel est l’effet de export * depuis un autre module ?",
    "options": [
      "Il réexporte tous les exports nommés de ce module, mais pas son export par défaut",
      "Il copie le texte du fichier source dans le fichier courant",
      "Il fait de ce module un script global",
      "Il réexporte uniquement l’export par défaut"
    ],
    "correctIndex": 0,
    "explanation": "Un réexport étoile transmet chaque export nommé du module cible. L’export par défaut est délibérément exclu et doit être réexporté séparément.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Quel est le but principal d’un fichier de déclaration .d.ts ?",
    "options": [
      "Contenir du code d’application exécutable",
      "Décrire les types d’une bibliothèque JavaScript existante sans corps d’implémentation",
      "Configurer le bundler de modules",
      "Stocker la sortie JavaScript compilée"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers de déclaration déclarent la forme des valeurs, des types et des modules sans contenir d’implémentation runtime. Ils permettent à TypeScript de vérifier le code utilisant du JavaScript ordinaire.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Que fait le modificateur declare dans un fichier de déclaration ?",
    "options": [
      "Il émet un stub runtime pour la déclaration",
      "Il marque un symbole comme déprécié",
      "Il introduit une déclaration supposée exister ailleurs, sans code émis",
      "Il force le symbole à être privé"
    ],
    "correctIndex": 2,
    "explanation": "declare introduit une déclaration ambiante, indiquant au vérificateur qu’une valeur ou un module existe à l’exécution sans émettre de code pour lui.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Que fournit une déclaration de module ambiant comme declare module pour une bibliothèque ?",
    "options": [
      "Une description des exports d’un module sans types disponibles",
      "Une implémentation de la bibliothèque écrite en TypeScript",
      "Un script de build pour la bibliothèque",
      "Un renommage de la bibliothèque vers un autre package"
    ],
    "correctIndex": 0,
    "explanation": "Les déclarations de modules ambiants décrivent la forme d’un module externe afin que les imports puissent être typés même lorsqu’aucun fichier de déclaration n’est fourni avec le package. Elles n’émettent aucun JavaScript.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "À quoi sert principalement un espace de noms TypeScript ?",
    "options": [
      "Déclarer une union de types d’objets",
      "Définir une contrainte générique",
      "Remplacer les modules ES dans tout le nouveau code",
      "Organiser des déclarations dans une portée nommée et regrouper les exports liés"
    ],
    "correctIndex": 3,
    "explanation": "Les espaces de noms regroupent des valeurs et types liés sous un seul nom et peuvent être répartis sur plusieurs fichiers. Les modules ES sont généralement préférés pour le nouveau code.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Quels membres d’un espace de noms sont visibles depuis l’extérieur ?",
    "options": [
      "Tous les membres par défaut",
      "Uniquement les membres statiques",
      "Uniquement les membres marqués public",
      "Uniquement les membres marqués export"
    ],
    "correctIndex": 3,
    "explanation": "Dans un espace de noms, les membres doivent être exportés pour être accessibles via le nom de l’espace de noms. Les membres non exportés restent privés à l’espace de noms.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Que fait une directive de référence triple barre oblique avec un attribut path ?",
    "options": [
      "Importe un export par défaut à l’exécution",
      "Émet une instruction d’import JavaScript",
      "Ajoute un autre fichier à la compilation et rend ses déclarations visibles",
      "Déclare une variable globale"
    ],
    "correctIndex": 2,
    "explanation": "Une référence triple barre oblique demande au compilateur d’inclure un autre fichier, ce qui est utile pour ordonner les fichiers de déclaration. Elle diffère d’un import runtime.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "declaration-files"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Où se trouvent les options du compilateur dans un fichier tsconfig.json ?",
    "options": [
      "Uniquement dans le tableau files",
      "Sous l’objet scripts",
      "Sous l’objet compilerOptions",
      "Dans un champ package.json séparé nommé typescript"
    ],
    "correctIndex": 2,
    "explanation": "compilerOptions contient des réglages comme target, module et strict. Les tableaux include et exclude sélectionnent quels fichiers font partie du programme.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Que contrôle le tableau include dans tsconfig.json ?",
    "options": [
      "Quels packages sont installés",
      "Quels fichiers font partie de la compilation",
      "Quelles fonctionnalités JavaScript sont émises",
      "Quel thème d’éditeur est utilisé"
    ],
    "correctIndex": 1,
    "explanation": "include utilise des motifs glob pour sélectionner les fichiers sources du programme. exclude peut ensuite supprimer des fichiers correspondants à include.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Que fait l’extension d’un autre fichier tsconfig ?",
    "options": [
      "Elle exécute la configuration de base comme un script",
      "Elle fusionne les fichiers sources en un seul fichier",
      "Elle hérite des options de base, que l’enfant peut surcharger",
      "Elle désactive la vérification de type dans la configuration de base"
    ],
    "correctIndex": 2,
    "explanation": "Le champ extends charge un autre fichier de configuration et fusionne ses options dans la configuration courante, les réglages locaux ayant priorité.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Que fait le drapeau strict du compilateur ?",
    "options": [
      "Désactive tout signalement d’erreurs",
      "Affecte uniquement le formatage du JavaScript émis",
      "Active les décorateurs",
      "Active une famille d’options de vérification stricte des types"
    ],
    "correctIndex": 3,
    "explanation": "strict active des options comme noImplicitAny, strictNullChecks, strictFunctionTypes et strictPropertyInitialization. Les options individuelles peuvent toujours être désactivées.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "tsconfig"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Sous strictNullChecks, quel est le type d’une valeur de propriété optionnelle lorsqu’elle est lue ?",
    "options": [
      "Le type déclaré uni à undefined",
      "Toujours le type déclaré sans undefined",
      "unknown",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "Une propriété optionnelle peut être absente, donc la lire produit le type déclaré plus undefined. Un garde ou le chaînage optionnel est nécessaire avant usage.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Quelle erreur noImplicitAny signale-t-il ?",
    "options": [
      "Un import inutilisé",
      "Une variable ou un paramètre dont le type ne peut être inféré que comme any",
      "Une instruction return manquante dans une fonction void",
      "Un membre d’enum sans valeur"
    ],
    "correctIndex": 1,
    "explanation": "noImplicitAny signale les déclarations pour lesquelles TypeScript choisirait sinon silencieusement any. Ajouter une annotation ou améliorer l’inférence le résout.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Que strictFunctionTypes impose-t-il pour les positions de paramètres de fonction ?",
    "options": [
      "Les paramètres sont toujours bivariants",
      "Les types de retour sont ignorés",
      "Une fonction acceptant un type de paramètre plus large est assignable là où un type plus étroit est attendu, mais pas l’inverse",
      "Tous les paramètres doivent être optionnels"
    ],
    "correctIndex": 2,
    "explanation": "Les paramètres de fonction sont vérifiés de façon contravariante : un gestionnaire qui accepte davantage est sûr là où un gestionnaire acceptant moins est attendu. Les méthodes sont exemptées de cette vérification plus stricte.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "function-types"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Que contrôle l’option du compilateur target ?",
    "options": [
      "Le répertoire où la sortie est écrite",
      "Le gestionnaire de packages de modules",
      "Le nombre maximal d’erreurs signalées",
      "La version ECMAScript du JavaScript émis"
    ],
    "correctIndex": 3,
    "explanation": "target sélectionne la version du langage JavaScript pour la sortie, de sorte qu’une syntaxe plus récente peut être abaissée. Elle affecte aussi la bibliothèque lib par défaut.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Que détermine l’option du compilateur module ?",
    "options": [
      "Le format de génération de code des modules, comme CommonJS ou les modules ES",
      "Les noms des déclarations de types",
      "L’encodage du fichier source",
      "L’ordre de compilation"
    ],
    "correctIndex": 0,
    "explanation": "module contrôle la façon dont la syntaxe import et export est émise, par exemple des appels require pour CommonJS ou la syntaxe native des modules ES. Il se distingue de target.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "modules"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Que fait noEmit ?",
    "options": [
      "Supprime tous les fichiers émis",
      "Saute la vérification de type",
      "Exécute le compilateur en mode watch",
      "Vérifie les types sans écrire de fichiers de sortie"
    ],
    "correctIndex": 3,
    "explanation": "noEmit conserve la vérification de type mais n’écrit ni JavaScript ni fichiers de déclaration. Il est couramment utilisé lorsqu’un autre outil gère la transpilation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Que spécifie l’option du compilateur lib ?",
    "options": [
      "Les packages tiers à installer",
      "Les noms des fichiers de sortie",
      "L’ensemble des fichiers de déclaration de bibliothèque intégrés disponibles pour le programme",
      "La liste des décorateurs à activer"
    ],
    "correctIndex": 2,
    "explanation": "lib sélectionne des déclarations intégrées comme DOM ou ES2020. Avec une lib restreinte, des globaux comme document peuvent être inconnus.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Que produit l’option du compilateur declaration ?",
    "options": [
      "Une carte source pour chaque fichier",
      "Un bundle JavaScript",
      "Une liste de déclarations inutilisées",
      "Un fichier .d.ts décrivant les types publics du code source compilé"
    ],
    "correctIndex": 3,
    "explanation": "declaration émet des fichiers .d.ts à côté de la sortie JavaScript afin que les consommateurs obtiennent des informations de type sans l’implémentation.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "tsconfig"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Qu’exige emitDeclarationOnly et que fait-il ?",
    "options": [
      "Il exige declaration et écrit uniquement des fichiers .d.ts, sans émettre de JavaScript",
      "Il exige noEmit et écrit uniquement des cartes sources",
      "Il fonctionne sans declaration et écrit uniquement du .js",
      "Il émet les déclarations dans un seul fichier bundle"
    ],
    "correctIndex": 0,
    "explanation": "emitDeclarationOnly ne peut être utilisé que lorsque declaration est activé et supprime la sortie JavaScript. Un autre outil est alors chargé de la transpilation.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Qu’ajoute declarationMap lorsque l’émission de déclarations est activée ?",
    "options": [
      "Un indice de tous les symboles exportés",
      "Une correspondance des déclarations générées vers le code source TypeScript d’origine",
      "Une copie de chaque fichier .d.ts sous forme JavaScript",
      "Une copie en ligne de l’implémentation"
    ],
    "correctIndex": 1,
    "explanation": "declarationMap émet des fichiers .d.ts.map afin que les éditeurs puissent naviguer d’une déclaration vers son code source d’origine plutôt que le fichier généré.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "tsconfig"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Que requiert la définition de composite à true ?",
    "options": [
      "Le projet doit avoir exactement un fichier source",
      "Le projet ne peut pas importer depuis d’autres projets",
      "Tous les fichiers doivent être inclus dans le projet et l’émission de déclarations doit être activée",
      "Le projet doit désactiver les builds incrémentaux"
    ],
    "correctIndex": 2,
    "explanation": "Les projets composites ont besoin d’une liste de fichiers découvrable et d’une sortie de déclarations afin que d’autres projets puissent les consommer. TypeScript active declaration par défaut pour les projets composites.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Que liste le tableau references dans tsconfig.json ?",
    "options": [
      "Les packages npm à installer",
      "Les fichiers à exclure du build",
      "Les déclarations de types globaux",
      "Les autres projets dont ce projet dépend"
    ],
    "correctIndex": 3,
    "explanation": "Chaque référence nomme un projet composite dont ce projet peut importer la sortie. L’outil de build utilise ces arêtes pour ordonner les builds.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Que fait tsc --build pour une solution avec références de projet ?",
    "options": [
      "Construit les projets obsolètes dans l’ordre des dépendances",
      "Compile chaque fichier deux fois",
      "Ignore entièrement les références de projet",
      "Vérifie uniquement les types du projet racine"
    ],
    "correctIndex": 0,
    "explanation": "Le mode build parcourt le graphe de références et reconstruit uniquement les projets dont les entrées ou sorties sont obsolètes. Il utilise les fichiers d’informations de build pour suivre l’état à jour.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Qu’ajoute l’option du compilateur incremental ?",
    "options": [
      "Un formatage automatique du code",
      "Un fichier .tsbuildinfo qui enregistre l’état du programme entre les builds",
      "Un fichier de sortie bundlé",
      "Des threads de vérification de type parallèles"
    ],
    "correctIndex": 1,
    "explanation": "incremental écrit un fichier d’informations de build qui permet aux builds ultérieurs de réutiliser des informations sur les fichiers inchangés. Les projets composites l’activent automatiquement.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Que fait le mode watch de TypeScript ?",
    "options": [
      "Surveille le registre npm pour les mises à jour",
      "Reformate les fichiers à l’enregistrement",
      "Reconstruit le programme lorsque les fichiers sources changent",
      "Exécute le JavaScript émis après chaque enregistrement"
    ],
    "correctIndex": 2,
    "explanation": "Le drapeau --watch maintient le compilateur en cours d’exécution et recompile lorsque les fichiers inclus changent. Les informations incrémentales accélèrent les builds répétés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Que fait un type de retour asserts parameterName is Type ?",
    "options": [
      "Retourne un booléen pouvant être stocké",
      "Lève une erreur uniquement en mode strict",
      "Déclare un garde de type utilisable uniquement dans les filtres",
      "Rétrécit l’expression assertée chez l’appelant après un appel réussi"
    ],
    "correctIndex": 3,
    "explanation": "Une fonction d’assertion retourne void à l’exécution mais indique à l’analyse du flot de contrôle que la condition assertée tient après l’appel. Une assertion échouée doit lever une erreur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Qu’est-ce qui est requis pour que TypeScript applique une signature d’assertion à un site d’appel ?",
    "options": [
      "La cible de l’appel doit avoir une annotation de type explicite",
      "La fonction doit être async",
      "L’argument doit être un littéral",
      "Le fichier doit être un module"
    ],
    "correctIndex": 0,
    "explanation": "Les appels d’assertion exigent que chaque nom dans la cible d’appel soit déclaré avec une annotation de type explicite, sinon TypeScript signale TS2775. Une déclaration de fonction ordinaire avec un type de retour asserts satisfait cela.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Quelle version TypeScript a permis aux alias de types de se référer directement à eux-mêmes ?",
    "options": [
      "TypeScript 2.0",
      "TypeScript 5.0",
      "TypeScript 3.0",
      "TypeScript 3.7"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript 3.7 a autorisé les alias de types récursifs, permettant à des types comme les arbres JSON ou les listes chaînées de se référer à eux-mêmes. Les types conditionnels peuvent aussi être récursifs.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Que décrit un type comme un nœud avec une valeur et un nœud suivant ou null ?",
    "options": [
      "Une référence circulaire invalide qui ne peut pas être compilée",
      "Un tableau de longueur fixe",
      "Une structure récursive où chaque nœud peut pointer vers un autre nœud ou null",
      "Une union de number et null uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Une autoréférence est légale dans un alias de type et décrit des données chaînées de profondeur arbitraire. Null termine la chaîne.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Qu’est-ce qu’une expression de classe produit lorsqu’elle est assignée à une variable ?",
    "options": [
      "Une instance singleton",
      "Un littéral d’objet ordinaire",
      "Uniquement un alias de type",
      "Une valeur de fonction constructeur pouvant être appelée avec new"
    ],
    "correctIndex": 3,
    "explanation": "Une expression de classe s’évalue au constructeur lui-même, donc l’assigner donne une valeur utilisable avec new, et son type d’instance peut être référencé avec InstanceType.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Comment les getters et setters apparaissent-ils dans un type de classe ?",
    "options": [
      "Comme des méthodes nommées getX et setX",
      "Comme une seule propriété dont le type est le type de retour du getter, inscriptible uniquement si un setter existe",
      "Comme des champs privés",
      "Uniquement comme membres statiques"
    ],
    "correctIndex": 1,
    "explanation": "Les accesseurs sont modélisés comme des propriétés dans le système de types. Un getter sans setter produit une propriété readonly.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Une sous-classe peut-elle élargir un membre private en public lors d’une redéfinition ?",
    "options": [
      "Oui, mais uniquement avec le mot-clé override",
      "Oui, les modificateurs n’affectent pas l’assignabilité",
      "Non, une classe dérivée ne peut ni accéder ni redéfinir un membre private",
      "Non, mais elle peut renommer le membre"
    ],
    "correctIndex": 2,
    "explanation": "Les membres privés sont confinés à la classe déclarante, donc une sous-classe ne les voit ni ne les redéfinit. Un membre protected, en revanche, peut être rendu public dans une classe dérivée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque deux interfaces du même nom sont déclarées dans la même portée ?",
    "options": [
      "La deuxième déclaration est une erreur",
      "La première déclaration est écartée",
      "Elles créent un type union",
      "Elles fusionnent en une seule interface combinant leurs membres"
    ],
    "correctIndex": 3,
    "explanation": "Les déclarations d’interfaces fusionnent, ce qui est utile pour ajouter des membres à des types existants comme les interfaces globales. Les alias de types ne peuvent pas fusionner de la même façon.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Quelle est une différence entre un alias de type de forme d’objet et une interface ?",
    "options": [
      "Les interfaces ne peuvent pas être implémentées par des classes",
      "Les alias de types peuvent décrire des unions et des primitifs, tandis que les interfaces décrivent des formes d’objets et peuvent fusionner",
      "Les alias de types ne peuvent pas être exportés",
      "Les interfaces ne peuvent pas avoir de membres optionnels"
    ],
    "correctIndex": 1,
    "explanation": "Les alias de types nomment toute expression de type, y compris unions et tuples ; les interfaces déclarent des formes d’objets et participent à la fusion de déclarations. Les classes peuvent implémenter l’un ou l’autre.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "interfaces"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Qu’autorise une classe générique ?",
    "options": [
      "Une seule instance existante",
      "Des méthodes retournant toujours any",
      "Des paramètres de type fixés lorsque l’instance est créée",
      "L’héritage de plusieurs classes"
    ],
    "correctIndex": 2,
    "explanation": "Une classe peut déclarer des paramètres de type utilisés dans les champs et les signatures de méthodes. Chaque instanciation fournit ses propres arguments de type.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "classes"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Dans cet extrait, qu’est-ce qui donne son type à event sans annotation sur le paramètre ?\n\n```\nconst handler: (event: \"click\") => void = (event) => {};\n```",
    "options": [
      "L’identifiant event lui-même, car les noms impliquent des types littéraux",
      "Le type de retour void, propagé à rebours vers les paramètres",
      "Le type annoté de handler, dont le type du paramètre est le type attendu pour la fonction fléchée",
      "Un repli any par défaut qui se réduit ensuite à \"click\" à l’exécution"
    ],
    "correctIndex": 2,
    "explanation": "L’annotation de handler est le type attendu (contextuel). TypeScript fait correspondre la fonction fléchée à ce type de fonction, donc event vaut \"click\" bien que le paramètre n’ait pas d’annotation propre. Sans ce type attendu, le paramètre n’aurait pas de type contextuel.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "function-types"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Quel est le type inféré de p.name ?\n\n```\nclass P {\n  constructor(public name: string) {}\n}\nconst p = new P(\"Ada\");\np.name;\n```",
    "options": [
      "string",
      "unknown",
      "any",
      "P"
    ],
    "correctIndex": 0,
    "explanation": "Le paramètre du constructeur marqué public est une propriété-paramètre, donc il crée et initialise un champ name. Le lire donne string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nclass C {\n  readonly id = 1;\n}\nconst c = new C();\nc.id = 2;\n```",
    "options": [
      "Il compile et change id en 2",
      "Il journalise un avertissement mais compile",
      "C’est une erreur de compilation parce que id est readonly",
      "Il lève une TypeError à l’exécution"
    ],
    "correctIndex": 2,
    "explanation": "readonly autorise l’initialisation uniquement à la déclaration ou dans le constructeur. Une assignation via une instance est une erreur de compilation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nclass A {\n  private secret = 1;\n}\nconst a = new A();\na.secret;\n```",
    "options": [
      "Il retourne 1",
      "Il retourne undefined",
      "C’est une erreur de compilation parce que secret est private",
      "Il lève une erreur à l’exécution"
    ],
    "correctIndex": 2,
    "explanation": "Les membres private de TypeScript ne sont accessibles qu’à l’intérieur de la classe déclarante, donc l’accès à la propriété est rejeté pendant la vérification.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Que retourne log() ?\n\n```\nclass A {\n  protected value = 7;\n}\nclass B extends A {\n  log() { return this.value; }\n}\nconsole.log(new B().log());\n```",
    "options": [
      "undefined",
      "0",
      "Une erreur de compilation parce que value est protected",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Les membres protected sont visibles dans les sous-classes, donc B peut lire value via this. Appeler log affiche 7.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nclass A {\n  #count = 3;\n  get() { return this.#count; }\n}\nnew A().get();\n```",
    "options": [
      "Il retourne 3",
      "C’est une erreur de compilation parce que #count ne peut pas être lu dans la classe",
      "Il retourne undefined",
      "Il lève une erreur parce que les champs privés exigent un constructeur"
    ],
    "correctIndex": 0,
    "explanation": "Les champs # de JavaScript sont accessibles partout dans le corps de la classe, y compris les méthodes. Le getter retourne 3.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce fichier est compilé ?\n\n```\nabstract class Shape {\n  abstract area(): number;\n}\nconst s = new Shape();\n```",
    "options": [
      "Il compile et s.area() retourne undefined",
      "C’est une erreur de compilation parce qu’une classe abstraite ne peut pas être instanciée",
      "Il compile parce que area n’a pas de corps",
      "Il lève une erreur uniquement à l’exécution"
    ],
    "correctIndex": 1,
    "explanation": "new sur une classe abstraite est une erreur de compilation. Une sous-classe concrète doit implémenter area avant de pouvoir être instanciée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Qu’affiche ce code ?\n\n```\nabstract class Base {\n  abstract run(): number;\n  log() { return this.run(); }\n}\nclass Impl extends Base {\n  run() { return 5; }\n}\nconsole.log(new Impl().log());\n```",
    "options": [
      "0",
      "undefined",
      "Une erreur de compilation parce que log ne peut pas appeler une méthode abstraite",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "Impl fournit l’implémentation requise de run, donc la sous-classe concrète peut être instanciée. log appelle run et retourne 5.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Que journalise ce code ?\n\n```\nfunction mark(target: Function) { console.log(\"decorated\"); }\n@mark\nclass A {}\nnew A();\n```",
    "options": [
      "decorated deux fois",
      "Rien",
      "decorated une fois, lorsque la classe est définie",
      "decorated une fois, lorsque new A() s’exécute"
    ],
    "correctIndex": 2,
    "explanation": "Un décorateur de classe est appliqué une fois lorsque la déclaration de classe est évaluée, avant la construction d’une instance. Il ne s’exécute pas à chaque instanciation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Quel changement tsconfig permet à cet extrait de compiler ?\n\n```\nfunction sealed(target: Function) { return target; }\n@sealed\nclass A {}\n```",
    "options": [
      "Définir declaration à true",
      "Définir experimentalDecorators à true",
      "Définir allowJs à true",
      "Définir noEmit à true"
    ],
    "correctIndex": 1,
    "explanation": "La syntaxe héritée des décorateurs exige l’option du compilateur experimentalDecorators. Sans elle, TypeScript signale que les décorateurs ne sont pas valides ici.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "tsconfig"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Quelle est la valeur de n à l’exécution ?\n\n```\n// a.ts\nexport const n = 2;\n// b.ts\nimport { n } from \"./a\";\nconsole.log(n);\n```",
    "options": [
      "undefined",
      "2",
      "Une erreur de compilation parce que n n’est pas exporté",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "L’import nommé se lie à la valeur exportée depuis a.ts, donc le journal affiche 2.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Quelle est la valeur de answer ?\n\n```\n// a.ts\nexport default 42;\n// b.ts\nimport result from \"./a\";\nconst answer = result;\n```",
    "options": [
      "undefined",
      "42",
      "Une erreur de compilation parce que les exports par défaut exigent des accolades",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "Un import par défaut peut utiliser tout nom local, ici result. Il se lie à la valeur 42 exportée par a.ts.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Que se passe-t-il dans b.ts ?\n\n```\n// a.ts\nexport const one = 1;\n// b.ts\nimport { two } from \"./a\";\nconsole.log(two);\n```",
    "options": [
      "Il affiche undefined",
      "Il affiche 1",
      "C’est une erreur de compilation parce que two n’est pas exporté depuis ./a",
      "Il compile uniquement avec allowJs"
    ],
    "correctIndex": 2,
    "explanation": "Les imports nommés doivent correspondre à un nom exporté. Comme a.ts n’exporte que one, l’import de two est une erreur de compilation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Quel est le type inféré de value ?\n\n```\ndeclare module \"legacy\" {\n  export function run(): number;\n}\nimport { run } from \"legacy\";\nconst value = run();\n```",
    "options": [
      "any",
      "number",
      "unknown",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "La déclaration de module ambiant donne à run un type de retour number, donc l’expression d’appel est inférée comme number. Aucune implémentation n’est émise pour la déclaration.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Qu’autorise cette déclaration ?\n\n```\ndeclare const VERSION: string;\nconsole.log(VERSION.toUpperCase());\n```",
    "options": [
      "Elle déclare une valeur globale chaîne supposée exister à l’exécution",
      "Elle crée une constante chaîne dans le JavaScript émis",
      "C’est une erreur de compilation parce que declare ne peut pas être utilisé dans un fichier .ts",
      "Elle change VERSION en nombre"
    ],
    "correctIndex": 0,
    "explanation": "declare introduit une valeur ambiante : TypeScript connaît son type mais n’émet aucun code et suppose que le runtime la fournit.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Qu’affiche ceci ?\n\n```\nnamespace Utils {\n  export const double = (n: number) => n * 2;\n}\nconsole.log(Utils.double(3));\n```",
    "options": [
      "3",
      "undefined",
      "Une erreur de compilation parce que double n’est pas exporté",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "double est exporté depuis l’espace de noms et donc accessible comme Utils.double. Multiplier 3 par 2 affiche 6.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nnamespace Utils {\n  const secret = 1;\n  export const get = () => secret;\n}\nUtils.secret;\n```",
    "options": [
      "Il retourne 1",
      "Il retourne undefined",
      "C’est une erreur de compilation parce que secret n’est pas exporté depuis l’espace de noms",
      "Il compile parce que les membres d’espaces de noms sont publics par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Les membres d’espace de noms non exportés sont privés à l’espace de noms. Seul get est visible depuis l’extérieur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Avec compilerOptions.strict défini à true, que se passe-t-il ici ?\n\n```\nlet count: number = null;\nconsole.log(count);\n```",
    "options": [
      "Il compile parce que null est assignable à number",
      "Il compile uniquement en mode non strict et est une erreur sous strictNullChecks",
      "Il journalise null à l’exécution",
      "Il infère count comme any"
    ],
    "correctIndex": 1,
    "explanation": "strict active strictNullChecks, donc null n’est pas assignable à number. La déclaration exige number | null ou une valeur non nulle.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "tsconfig"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Une configuration enfant étend une base avec strict défini à true. Que se passe-t-il ici ?\n\n```\nfunction identity(x) {\n  return x;\n}\nidentity(1);\n```",
    "options": [
      "Il compile parce que strict n’affecte pas les paramètres",
      "Il signale une erreur any implicite pour x",
      "Il infère x comme number",
      "Il signale une erreur de variable inutilisée"
    ],
    "correctIndex": 1,
    "explanation": "strict hérité active noImplicitAny, donc un paramètre sans type inférable est une erreur. Ajouter une annotation de type le corrige.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "strict-mode"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Avec noImplicitAny activé, quelle ligne est une erreur ?\n\n```\nfunction first(x) {\n  return x[0];\n}\nfirst([1]);\n```",
    "options": [
      "La ligne 1, parce que x a implicitement un type any",
      "La ligne 2, parce que l’indexation n’est pas autorisée",
      "La ligne 3, parce que l’argument est un tableau",
      "Aucune ligne ; l’inférence réussit"
    ],
    "correctIndex": 0,
    "explanation": "Sans annotation ni type contextuel, x serait any, ce que noImplicitAny interdit. L’indexation de tableau elle-même est correcte une fois x typé.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "strict-mode"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Avec target défini à ES5, quel est le JavaScript émis pour cette ligne ?\n\n```\nconst answer: number = 42;\n```",
    "options": [
      "const answer = 42;",
      "var answer = 42;",
      "let answer = 42;",
      "var answer: number = 42;"
    ],
    "correctIndex": 1,
    "explanation": "La sortie ES5 abaisse les déclarations const en var. Les annotations de type sont effacées quel que soit target.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Avec noEmit défini à true, que se passe-t-il lors de la compilation de ce fichier ?\n\n```\nexport const port = 8080;\n```",
    "options": [
      "Aucun fichier JavaScript n’est écrit mais les types sont vérifiés",
      "Un fichier JavaScript est écrit sans vérification de type",
      "Le fichier est supprimé",
      "Un fichier de déclaration est toujours écrit à la place"
    ],
    "correctIndex": 0,
    "explanation": "noEmit supprime la sortie tout en conservant la vérification de type activée. Un autre outil doit gérer la transpilation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Avec lib défini uniquement à ES2020, que se passe-t-il ici ?\n\n```\nconst el = document.querySelector(\"p\");\n```",
    "options": [
      "Il compile parce que DOM est intégré",
      "C’est une erreur de compilation parce que document n’est pas déclaré dans les bibliothèques sélectionnées",
      "Il retourne any",
      "Il émet un import runtime pour document"
    ],
    "correctIndex": 1,
    "explanation": "L’option lib choisit quelles déclarations intégrées sont disponibles. Sans DOM, le global document est inconnu du compilateur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Avec declaration défini à true, quel corps .d.ts est émis ?\n\n```\nexport function greet(name: string): string {\n  return \"hi \" + name;\n}\n```",
    "options": [
      "export declare function greet(name: string): string;",
      "export function greet(name: string) { return string; }",
      "export const greet: (name: string) => void;",
      "declare const greet: any;"
    ],
    "correctIndex": 0,
    "explanation": "L’émission de déclarations conserve la signature exportée et supprime le corps de l’implémentation. Le type de retour annoté est préservé.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Avec emitDeclarationOnly et declaration tous deux à true, qu’est-ce qui est produit ?\n\n```\nexport const n: number = 1;\n```",
    "options": [
      "Uniquement un fichier .js",
      "Un fichier .js et un fichier .d.ts",
      "Uniquement un fichier .d.ts",
      "Une carte source uniquement"
    ],
    "correctIndex": 2,
    "explanation": "emitDeclarationOnly écrit des fichiers de déclaration et supprime la sortie JavaScript. Il exige que declaration soit activé.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Avec composite défini à true, quelle erreur peut survenir si ce fichier n’est pas couvert par include ?\n\n```\nexport const value = 1;\n```",
    "options": [
      "TS6307, le fichier n’est pas listé dans la liste de fichiers du projet",
      "TS2304, impossible de trouver le nom value",
      "TS2322, inadéquation de type",
      "Aucune erreur ; composite ignore include"
    ],
    "correctIndex": 0,
    "explanation": "Les projets composites exigent que chaque fichier source soit listé dans la liste de fichiers du projet. Les fichiers non couverts sont signalés avec TS6307.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Le tsconfig racine référence un projet composite dans ./core. Que fait tsc --build ?\n\n```\nimport { helper } from \"./core\";\nhelper();\n```",
    "options": [
      "Il saute entièrement le projet référencé",
      "Il construit ./core d’abord s’il est obsolète, puis le projet racine",
      "Il construit d’abord le projet racine et ignore core",
      "Il publie la sortie sur npm"
    ],
    "correctIndex": 1,
    "explanation": "Le mode build respecte le graphe de références, construisant les dépendances avant les dépendants. Les reconstructions sont limitées aux projets obsolètes.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Avec incremental défini à true, quel artefact supplémentaire apparaît après un build ?\n\n```\nexport const ready = true;\n```",
    "options": [
      "Un fichier .tsbuildinfo",
      "Un fichier .css",
      "Un fichier package-lock.json",
      "Un fichier .d.ts.map"
    ],
    "correctIndex": 0,
    "explanation": "Les builds incrémentaux écrivent un fichier .tsbuildinfo enregistrant l’état du programme. Les builds ultérieurs l’utilisent pour sauter le travail inchangé.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Que fait l’exécution de tsc --watch avec ce fichier ?\n\n```\nexport const value = 1;\n```",
    "options": [
      "Il compile une fois et se termine",
      "Il recompile lorsque value ou d’autres fichiers inclus changent",
      "Il démarre un serveur web",
      "Il formate uniquement le fichier"
    ],
    "correctIndex": 1,
    "explanation": "Le mode watch maintient le compilateur en vie et reconstruit après des modifications des fichiers inclus. Combiné à incremental, les builds répétés sont plus rapides.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Quel est le type de x à la dernière ligne ?\n\n```\nfunction assertString(v: unknown): asserts v is string {\n  if (typeof v !== \"string\") throw new Error(\"bad\");\n}\nlet x: unknown = \"ok\";\nassertString(x);\nx.toUpperCase();\n```",
    "options": [
      "unknown",
      "never",
      "any",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "La signature d’assertion rétrécit x en string après l’appel parce qu’une valeur non chaîne aurait levé une erreur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Quelle erreur est signalée à la dernière ligne ?\n\n```\nfunction assertString(v: unknown): asserts v is string {\n  if (typeof v !== \"string\") throw new Error(\"bad\");\n}\nconst check = assertString;\nlet value: unknown = \"ok\";\ncheck(value);\n```",
    "options": [
      "TS2775, la cible d’appel a besoin d’une annotation de type explicite",
      "TS2322, unknown n’est pas assignable à string",
      "TS2304, impossible de trouver le nom check",
      "Aucune erreur"
    ],
    "correctIndex": 0,
    "explanation": "Un appel d’assertion exige que chaque nom de la cible d’appel ait une annotation de type explicite. L’alias check a un type inféré, donc TS2775 est signalé ; annoter l’alias le corrige.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Quel est le type inféré de first.value ?\n\n```\ntype Node = { value: number; next: Node | null };\nconst first: Node = { value: 1, next: { value: 2, next: null } };\nfirst.value;\n```",
    "options": [
      "number",
      "Node",
      "unknown",
      "number | null"
    ],
    "correctIndex": 0,
    "explanation": "Node est un alias récursif légal, et value est déclaré comme number sur chaque nœud. Lire first.value a donc le type number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Quelle valeur satisfait Json ?\n\n```\ntype Json = string | number | boolean | null | Json[] | { [key: string]: Json };\n```",
    "options": [
      "{ a: [1, { b: true }] }",
      "new Date()",
      "{ a: () => 1 }",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les alias récursifs autorisent les tableaux et objets dont les membres sont eux-mêmes des valeurs Json. Les fonctions, undefined et les instances de classes ne font pas partie de cette union.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "unions"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Quel est le type inféré de tuple ?\n\n```\nconst tuple = [1, \"a\"];\n```",
    "options": [
      "number[]",
      "readonly [1, \"a\"]",
      "[number, string]",
      "(string | number)[]"
    ],
    "correctIndex": 3,
    "explanation": "Un littéral de tableau sans as const est inféré comme un tableau de l’union de ses types d’éléments, pas comme un tuple. Utilisez as const pour un tuple readonly de types littéraux.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "literals"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Quel est le type de x à la dernière ligne ?\n\n```\nfunction f(x: string | number) {\n  if (typeof x === \"string\") return x.length;\n  return x;\n}\n```",
    "options": [
      "string | number",
      "string",
      "number",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "Après le retour anticipé, le flot de contrôle exclut string, laissant number. L’expression finale a donc le type number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Quel est le type de K ?\n\n```\nconst config = { host: \"localhost\", port: 80 };\ntype K = keyof typeof config;\n```",
    "options": [
      "\"host\" | \"port\"",
      "string",
      "keyof any",
      "number"
    ],
    "correctIndex": 0,
    "explanation": "typeof config donne le type d’objet, et keyof produit l’union de ses noms de propriétés littéraux.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "typeof"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Quel est le type inféré de copy ?\n\n```\nconst original = { id: 1 };\nconst copy: typeof original = { id: 2 };\n```",
    "options": [
      "any",
      "{ id: 1 }",
      "{ id: number }",
      "object"
    ],
    "correctIndex": 2,
    "explanation": "Une propriété d’objet const est inférée comme number, pas comme type littéral, donc typeof original vaut { id: number }. Ajouter as const à l’objet préserverait le littéral.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "inference"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nconst settings = { port: 80, host: \"localhost\" } satisfies { port: number };\nsettings.port = \"80\";\n```",
    "options": [
      "Il compile parce que port est une chaîne",
      "C’est une erreur de compilation parce que port est inféré comme number",
      "Cela change host en nombre",
      "C’est une erreur de compilation parce que satisfies interdit les propriétés supplémentaires"
    ],
    "correctIndex": 1,
    "explanation": "satisfies vérifie l’objet par rapport au type cible tout en préservant ses types inférés précis. port reste number, donc assigner une chaîne est une erreur ; les propriétés supplémentaires sont autorisées.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Quel est le type de Result ?\n\n```\ntype E<T> = T extends string ? \"yes\" : \"no\";\ntype Result = E<\"a\" | 1>;\n```",
    "options": [
      "\"yes\"",
      "\"no\"",
      "\"yes\" | \"no\"",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "Le type vérifié est un paramètre de type nu, donc le conditionnel se distribue sur l’union. Chaque branche est évaluée séparément et les résultats sont unis.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Quel est le type de Optional ?\n\n```\ntype Optional<T> = { [K in keyof T]?: T[K] };\ntype Optional = Optional<{ a: number; b: string }>;\n```",
    "options": [
      "{ a: number; b: string }",
      "{ a?: number; b?: string }",
      "{ a?: unknown; b?: unknown }",
      "Partial<never>"
    ],
    "correctIndex": 1,
    "explanation": "Un type mappé itère sur keyof T et le point d’interrogation marque chaque propriété mappée comme optionnelle. Les types de propriétés sont pris depuis T[K].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "keyof"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Quel est le type de Picked ?\n\n```\ntype Picked = Pick<{ a: number; b: string; c: boolean }, \"a\" | \"c\">;\n```",
    "options": [
      "{ a: number; c: boolean }",
      "{ a: number; b: string }",
      "{ b: string }",
      "{ a?: number; c?: boolean }"
    ],
    "correctIndex": 0,
    "explanation": "Pick construit un type à partir des clés nommées de T. Les propriétés sélectionnées conservent leurs types et leur optionalité d’origine.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "keyof"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Quel est le type inféré de result ?\n\n```\nfunction identity<T>(value: T): T {\n  return value;\n}\nconst result = identity(\"hi\");\n```",
    "options": [
      "string",
      "\"hi\"",
      "unknown",
      "T"
    ],
    "correctIndex": 0,
    "explanation": "T est inféré à partir de l’argument, et un argument littéral de chaîne ordinaire est élargi à string. La valeur retournée a donc le type string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nfunction f(x: string): string;\nfunction f(x: number): number;\nfunction f(x: string | number) { return x; }\nf(true);\n```",
    "options": [
      "Il retourne true",
      "Il retourne undefined",
      "C’est une erreur de compilation parce qu’aucune surcharge n’accepte boolean",
      "Il compile parce que l’implémentation accepte toute valeur"
    ],
    "correctIndex": 2,
    "explanation": "Les appelants ne voient que les signatures de surcharge, pas la signature d’implémentation. boolean ne correspond à aucune surcharge, donc l’appel est rejeté.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Quel est le type inféré de y ?\n\n```\nfunction f(x: number, y?: number) {\n  return y;\n}\nconst y = f(1);\n```",
    "options": [
      "number",
      "number | undefined",
      "undefined",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "Un paramètre optionnel a le type number | undefined dans la fonction, et l’appel peut retourner undefined lorsque l’argument est omis.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Quel est le type inféré de total ?\n\n```\nfunction sum(...nums: number[]) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconst total = sum(1, 2, 3);\n```",
    "options": [
      "number",
      "number[]",
      "any",
      "void"
    ],
    "correctIndex": 0,
    "explanation": "Un paramètre de reste est un tableau dans la fonction, et reduce avec une valeur initiale numérique retourne number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "inference"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Qu’affiche ce code ?\n\n```\nenum Color { Red, Green }\nconsole.log(Color.Green);\n```",
    "options": [
      "\"Green\"",
      "undefined",
      "0",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "Les enums numériques s’auto-incrémentent à partir de zéro, donc Red vaut 0 et Green vaut 1. L’objet enum runtime contient des valeurs numériques.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Quel est le type de dir ?\n\n```\nconst dir = \"left\" as const;\n```",
    "options": [
      "string",
      "\"left\"",
      "any",
      "String"
    ],
    "correctIndex": 1,
    "explanation": "Une assertion const préserve le type littéral au lieu de l’élargir à string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "type-annotations"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Qu’est-ce qui est vrai concernant x à la dernière ligne ?\n\n```\nfunction fail(): never {\n  throw new Error(\"stop\");\n}\nconst x = fail();\n```",
    "options": [
      "x a le type any",
      "x a le type never et le code suivant est inaccessible",
      "x a le type void",
      "C’est une erreur de compilation parce que never ne peut pas être retourné"
    ],
    "correctIndex": 1,
    "explanation": "Une fonction qui lève toujours une erreur retourne never. Un appel à celle-ci ne produit jamais de valeur, donc le code qui la suit est traité comme inaccessible.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "inference"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Quel est le type inféré de l’expression retournée ?\n\n```\nfunction f(value: unknown) {\n  if (typeof value === \"number\") {\n    return value.toFixed(2);\n  }\n}\n```",
    "options": [
      "unknown",
      "number",
      "any",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "Le garde typeof rétrécit value en number dans la branche, et toFixed retourne une chaîne. Le chemin else implicite retourne undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Quel est le type de shape à la dernière ligne ?\n\n```\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number };\nfunction f(shape: Shape) {\n  if (shape.kind === \"circle\") return shape.r;\n  return shape;\n}\n```",
    "options": [
      "Shape",
      "{ kind: \"square\"; s: number }",
      "never",
      "{ kind: \"circle\"; r: number }"
    ],
    "correctIndex": 1,
    "explanation": "Le rétrécissement sur le discriminant supprime la variante circle dans la branche fausse, laissant la variante square.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\ninterface Config {\n  readonly port: number;\n}\nconst c: Config = { port: 80 };\nc.port = 90;\n```",
    "options": [
      "Il compile et change port en 90",
      "Il lève une erreur à l’exécution",
      "Il retourne undefined",
      "C’est une erreur de compilation parce que port est readonly"
    ],
    "correctIndex": 3,
    "explanation": "Une propriété readonly d’interface peut être définie pendant l’initialisation mais pas réassignée ensuite. L’assignation est une erreur de compilation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "object-types"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Quelles valeurs le type objet vide {} accepte-t-il lorsque strictNullChecks est activé ?",
    "options": [
      "Toute valeur sauf null et undefined, y compris les nombres et les chaînes",
      "Seulement des objets simples créés avec des littéraux d’objet",
      "Seulement des valeurs dont le type est exactement object",
      "Aucune valeur"
    ],
    "correctIndex": 0,
    "explanation": "Avec strictNullChecks activé, {} exclut null et undefined mais accepte toujours des primitifs comme les nombres et les chaînes. Ce n’est que rarement le type visé pour la forme d’un objet simple.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types",
      "any-unknown-never"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Quelle paire liste deux types primitifs qui ne font pas partie des types de valeurs JavaScript de base string, number et boolean ?",
    "options": [
      "symbol et object",
      "bigint et symbol",
      "undefined et null",
      "never et void"
    ],
    "correctIndex": 1,
    "explanation": "bigint et symbol sont tous deux des types primitifs en TypeScript. object est un type non primitif, tandis que undefined, null, never et void sont des constructions spéciales au niveau des types plutôt que des catégories de valeurs ordinaires.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Dans quelle déclaration un littéral de chaîne conserve-t-il son type littéral au lieu de s’élargir ?",
    "options": [
      "Une variable let initialisée avec une chaîne et réassignée ensuite",
      "Un élément de tableau mutable inféré à partir d’un littéral mixte",
      "Une déclaration const, ou une valeur dans un contexte as const",
      "Un paramètre de fonction sans annotation"
    ],
    "correctIndex": 2,
    "explanation": "L’élargissement des littéraux transforme \"left\" en string pour les liaisons mutables, mais les déclarations const et les contextes as const conservent le type littéral. Cette conservation permet au code en aval de distinguer la valeur exacte.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "inference"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "En quoi les signatures de méthodes diffèrent-elles des propriétés de type fonction sous strictFunctionTypes ?",
    "options": [
      "Les méthodes sont vérifiées strictement et les propriétés de fonction de façon bivariante",
      "Les deux ne sont pas vérifiées pour les types de paramètres",
      "Les propriétés de fonction sont covariantes dans leurs paramètres",
      "Les paramètres de méthode sont vérifiés de façon bivariante, tandis que les propriétés de type fonction sont vérifiées de façon contravariante"
    ],
    "correctIndex": 3,
    "explanation": "strictFunctionTypes rend les types de fonction autonomes contravariants dans leurs paramètres, mais les méthodes déclarées dans les interfaces et les classes restent bivariantes pour des raisons de compatibilité. Une propriété contenant un type de fonction est donc plus stricte qu’une méthode.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "strict-mode"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Lorsqu’un paramètre de type reçoit des candidats d’inférence de plusieurs positions sans rapport, comment les candidats sont-ils normalement combinés ?",
    "options": [
      "TypeScript choisit le premier candidat qui apparaît",
      "TypeScript infère un surtype commun optimal, souvent une union des candidats",
      "TypeScript signale toujours une erreur d’inférence",
      "TypeScript retombe silencieusement sur any"
    ],
    "correctIndex": 1,
    "explanation": "Plusieurs sites d’inférence fournissent des candidats et TypeScript sélectionne un type commun optimal, formant souvent une union comme string | number. Il ne se contente pas du premier candidat ni ne retombe par défaut sur any.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "generics"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Que fait l’utilitaire intégré NoInfer<T> dans une position d’inférence ?",
    "options": [
      "Il bloque toute inférence pour la fonction entière",
      "Il rend l’argument erroné",
      "Il empêche l’inférence depuis cette position, de sorte que T est inféré à partir d’autres sites",
      "Il élargit T à unknown"
    ],
    "correctIndex": 2,
    "explanation": "NoInfer<T> marque une position comme non inférante, de sorte que le compilateur n’utilise pas cet argument pour choisir T. Cela est utile lorsqu’une valeur n’est connue qu’une fois que T est fixé par un autre argument.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Que vaut keyof (A | B) pour deux types d’objets A et B ?",
    "options": [
      "Toutes les clés de A plus toutes les clés de B",
      "Seulement les clés qui sont des méthodes de A ou de B",
      "Les chaînes \"a\" et \"b\" uniquement",
      "L’intersection de keyof A et de keyof B, les clés communes aux deux"
    ],
    "correctIndex": 3,
    "explanation": "keyof se distribue sur une union en intersectant les ensembles de clés, car une valeur de l’union n’est garantie d’avoir que les clés présentes sur chaque membre. Les clés présentes sur un seul membre ne sont pas garanties.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "unions"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Que contrôle la clause as dans un type mappé ?",
    "options": [
      "Elle renomme l’alias de type mappé lui-même",
      "Elle modifie le type de valeur de chaque propriété",
      "Elle supprime tous les modificateurs du résultat",
      "Elle remappe chaque clé vers un nouveau type de clé avant la création de la propriété"
    ],
    "correctIndex": 3,
    "explanation": "Dans un type mappé comme { [K in keyof T as `get${Capitalize<K & string>}`]: T[K] }, la clause as transforme chaque clé. Le mappage de valeur à droite reste distinct de l’ensemble de clés résultant.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "keyof"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Que fait le modificateur -readonly dans un type mappé ?",
    "options": [
      "Il supprime readonly de chaque propriété du résultat",
      "Il ajoute un modificateur readonly à chaque propriété",
      "Il rend chaque propriété optionnelle",
      "Il supprime les propriétés dont les valeurs sont readonly"
    ],
    "correctIndex": 0,
    "explanation": "Les modificateurs préfixés ajoutent ou suppriment des traits : -readonly retire readonly, -? supprime l’optionalité, et +? ou +readonly les ajoutent. Les types de valeurs sous-jacents restent inchangés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Comment écrire un type conditionnel de sorte qu’il ne se distribue pas sur une union ?",
    "options": [
      "En ajoutant extends never à la vérification",
      "En enveloppant le type vérifié dans un tuple, comme dans [T] extends [string]",
      "En utilisant keyof sur le type vérifié",
      "En écrivant la vérification avec infer"
    ],
    "correctIndex": 1,
    "explanation": "La distribution se produit lorsqu’un paramètre de type nu est vérifié. Envelopper ce paramètre dans un tuple, [T] extends [U], teste l’union entière à la fois et arrête la distribution.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Dans le type T = U extends Array<infer E> ? E : never, que capture E pour U = string[] ?",
    "options": [
      "Le type de tableau entier string[]",
      "Le type d’indice number",
      "Le type d’élément string",
      "Le type de longueur"
    ],
    "correctIndex": 2,
    "explanation": "infer E dans le modèle extends capture ce qui remplit cet emplacement lorsque le type de tableau est apparié. Pour string[], l’emplacement d’élément est string, donc le type résultant est string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Que peut capturer un type littéral de gabarit avec infer à partir d’un type de chaîne ?",
    "options": [
      "Seulement des chaînes commençant par un chiffre",
      "Des valeurs à l’exécution issues d’une expression de gabarit",
      "Seulement des segments en majuscules",
      "Des sous-chaînes correspondant aux parties variables, comme les nombres dans `${string}-${number}`"
    ],
    "correctIndex": 3,
    "explanation": "Les types littéraux de gabarit conditionnels peuvent inférer des morceaux d’un type littéral de chaîne, par exemple en scindant \"route-42\" en un préfixe et un suffixe à apparence numérique. L’inférence se produit entièrement au niveau des types.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "conditional-types"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Quelle affirmation concernant une union de littéraux de chaînes, comme \"on\" | \"off\", est correcte ?",
    "options": [
      "Elle accepte exactement les chaînes listées et rejette les autres chaînes",
      "Elle accepte toute valeur de chaîne",
      "Elle accepte seulement la chaîne vide",
      "Elle est identique au type boolean"
    ],
    "correctIndex": 0,
    "explanation": "Une union de littéraux est un ensemble fermé : \"on\" et \"off\" sont autorisés, alors que \"maybe\" n’est pas assignable même s’il s’agit d’une chaîne. Cette fermeture rend les unions de littéraux utiles pour les drapeaux et les modes.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "unions"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Quel mappage inverse existe à l’exécution pour un enum de chaînes ?",
    "options": [
      "Valeur vers nom, pour chaque membre",
      "Nom vers valeur, pour chaque membre",
      "Aucun mappage inverse n’est émis pour les membres d’un enum de chaînes",
      "Les membres se mappent vers leurs numéros d’ordre de déclaration"
    ],
    "correctIndex": 2,
    "explanation": "Les enums numériques émettent un mappage inverse de la valeur vers le nom, mais les enums de chaînes émettent seulement le sens nom vers valeur. Le code ne doit pas compter sur la recherche d’un membre d’enum de chaînes par sa valeur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Comment un membre d’enum utilisé comme type se comporte-t-il par rapport à son type primitif sous-jacent ?",
    "options": [
      "Enum.Linear est exactement le type number",
      "Toute chaîne est assignable à un enum de chaînes",
      "Un membre précis comme Direction.Up agit comme un type singleton assimilable à un littéral pour ce membre",
      "Les types de membres d’enum disparaissent après la fusion de déclarations"
    ],
    "correctIndex": 2,
    "explanation": "Chaque membre d’enum possède un type distinct assimilable à un littéral, de sorte que Direction.Up se rétrécit au-delà du simple type numérique ou de chaîne. L’assignation d’un nombre ou d’une chaîne brut à un type d’enum est généralement rejetée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Avec strictNullChecks activé, quelle est la seule valeur du type undefined utilisé comme annotation autonome ?",
    "options": [
      "Toute valeur falsy",
      "null ainsi que undefined",
      "La chaîne vide",
      "Seulement la valeur undefined"
    ],
    "correctIndex": 3,
    "explanation": "Sous strictNullChecks, undefined est un type unitaire ne contenant que undefined. C’est pourquoi les paramètres et propriétés optionnels ont le type T | undefined lorsqu’on les lit.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "types"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Que représente une requête de type import, comme type Cfg = import(\"./config\").Config ?",
    "options": [
      "Un import à l’exécution du module de configuration",
      "Une référence uniquement au niveau des types à un type exporté d’un autre module sans émettre d’import",
      "Une valeur de type Config créée à l’exécution",
      "Un fichier de déclaration sur disque"
    ],
    "correctIndex": 1,
    "explanation": "Le type import à la manière de typeof, ici import(\"./config\").Config, nomme un type exporté d’un autre module dans une position de type. Il n’émet aucun import à l’exécution et ne nécessite aucune instruction d’import de haut niveau.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "typeof",
      "modules"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Quelle restriction s’applique lorsqu’une interface étend un type d’objet ?",
    "options": [
      "Une interface ne peut étendre que des classes",
      "Une interface peut étendre librement tout type de fonction",
      "Elle peut étendre des types d’objets dont les membres sont statiquement connus, et non des signatures d’indice arbitraires",
      "Elle ne peut rien étendre du tout"
    ],
    "correctIndex": 2,
    "explanation": "L’héritage d’interface exige des membres statiquement connus afin que la liste d’héritage reste explicite. Étendre un type à forme calculée ou uniquement à signature d’indice est rejeté avec une erreur spécifique.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "object-types"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Que décrit un type hybride fonction-objet, avec une signature d’appel et des propriétés ?",
    "options": [
      "Un constructeur de classe uniquement",
      "Un tuple avec des indices nommés",
      "Un enum avec des signatures d’appel",
      "Une valeur appelable portant aussi des propriétés, comme une fonction avec un état joint"
    ],
    "correctIndex": 3,
    "explanation": "Un type combinant une signature d’appel avec des déclarations de propriétés décrit un objet fonctionnel doté de propriétés supplémentaires. Les fonctions réelles créées puis augmentées de propriétés correspondent à cette forme.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "function-types"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Dans une méthode de classe, que garantit le retour du type polymorphique this ?",
    "options": [
      "Le résultat a le type de l’instance de sous-classe réelle sur laquelle la méthode a été appelée",
      "Le résultat est toujours le type de la classe de base",
      "Le résultat est une nouvelle instance de la base",
      "La méthode devient statique"
    ],
    "correctIndex": 0,
    "explanation": "Le this polymorphique suit le type du récepteur, de sorte qu’une méthode de chaînage déclarée comme retournant this conserve le type de sous-classe dans une chaîne. Retourner le nom de la classe élargirait le résultat au type de base.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "this-parameter"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "À quoi sert une signature de constructeur abstraite ?",
    "options": [
      "Appeler directement une classe abstraite avec new",
      "Déclarer le corps d’une méthode abstraite",
      "Rendre un constructeur appelable à l’exécution",
      "Contraindre un générique pour que les sous-classes doivent être instanciables alors que la contrainte elle-même ne peut pas être instanciée"
    ],
    "correctIndex": 3,
    "explanation": "Une signature new abstraite décrit un type de constructeur que les sous-classes réelles fournissent mais que le côté abstrait ne peut pas invoquer lui-même. Les génériques l’utilisent pour exiger une classe constructible sans avoir besoin d’une classe concrète.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Que requiert l’option de compilateur noImplicitOverride ?",
    "options": [
      "Chaque méthode doit être marquée override même sans base",
      "Un modificateur override explicite sur les membres qui remplacent un membre de base",
      "Aucune sous-classe ne peut rien remplacer",
      "Les constructeurs doivent utiliser super sans arguments"
    ],
    "correctIndex": 1,
    "explanation": "Avec noImplicitOverride, remplacer silencieusement un membre de base est une erreur tant que le mot-clé override n’est pas écrit. Cela rend les remplacements intentionnels visibles et détecte les dérives accidentelles de signature.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "classes",
      "compiler-options"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Pourquoi deux classes déclarées séparément avec des membres private ne sont-elles pas compatibles structurellement ?",
    "options": [
      "Les membres private sont effacés et ignorés dans la compatibilité",
      "Les membres private doivent seulement avoir des noms et des types identiques",
      "Protected n’importe pas, seuls les membres publics comptent",
      "Les membres private et protected doivent provenir de la même déclaration pour que deux types soient compatibles"
    ],
    "correctIndex": 3,
    "explanation": "Les membres private et protected agissent de façon nominale : la compatibilité exige qu’ils proviennent de la même déclaration. Deux classes semblables avec leurs propres champs private ne sont donc pas assignables l’une à l’autre.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Quand TypeScript rétrécit-il à travers une condition aliasée stockée dans un booléen const ?",
    "options": [
      "Pour toute expression d’accès à une propriété mutable",
      "Seulement lorsque la variable aliasée contient le résultat d’un appel de fonction",
      "Lorsque le discriminant est une propriété readonly d’un objet const ou que la vérification porte sur un discriminant readonly, de sorte que l’alias reste valide",
      "Jamais, les conditions aliasées ne sont pas prises en charge"
    ],
    "correctIndex": 2,
    "explanation": "Le rétrécissement par condition aliasée fonctionne lorsque le discriminant vérifié ne peut pas changer entre l’assignation de l’alias et la branche, ce que le vérificateur contrôle pour les discriminants readonly. Une propriété mutable pourrait changer, donc aucun rétrécissement n’est appliqué.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "discriminated-unions"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Quels types de propriétés peuvent servir de discriminant dans une union discriminée ?",
    "options": [
      "Des types littéraux comme les littéraux string, number, boolean ou d’enum, et des types symbol uniques",
      "Tout type d’objet",
      "Une autre union de types d’objets",
      "Le type any"
    ],
    "correctIndex": 0,
    "explanation": "Un discriminant doit être une propriété littérale ou à symbole unique dont la valeur identifie une variante de façon unique. Les propriétés de type string ordinaire ou objet ne peuvent pas déterminer une seule variante.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "literals"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Que décrit un type de tuple variadique comme [...string[], number] ?",
    "options": [
      "Un tuple d’exactement une chaîne suivie d’un nombre quelconque de nombres",
      "Un tuple avec un nombre quelconque de chaînes suivi d’un dernier nombre unique",
      "Un tableau qui doit contenir au moins un nombre et aucune chaîne",
      "Un tuple fixe d’une chaîne et d’un nombre"
    ],
    "correctIndex": 1,
    "explanation": "Étaler string[] dans un type de tuple rend ce segment variadique, tandis que le nombre final reste un dernier élément fixe unique. Le résultat accepte [\"a\", \"b\", 3] mais pas [1, \"a\"].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "types"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Avec exactOptionalPropertyTypes activé, que change { name?: string } ?",
    "options": [
      "L’assignation explicite de undefined est autorisée et signifie que la propriété est présente",
      "Les propriétés optionnelles doivent toujours être définies avant utilisation",
      "L’assignation de { name: undefined } est une erreur sauf si le type de la propriété inclut lui-même undefined",
      "Les propriétés optionnelles deviennent requises"
    ],
    "correctIndex": 2,
    "explanation": "exactOptionalPropertyTypes distingue une propriété absente d’une propriété présente avec la valeur undefined. Sans | undefined dans le type déclaré, une assignation explicite de undefined est rejetée même si la propriété est optionnelle.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "optional-parameters"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Que ajoute noUncheckedIndexedAccess au type d’un accès indexé comme dict[key] et arr[0] ?",
    "options": [
      "Il transforme le résultat en any",
      "Il retire undefined du résultat",
      "Il ajoute undefined au type du résultat, car la clé peut ne pas exister",
      "Il rend l’accès indexé erroné partout"
    ],
    "correctIndex": 2,
    "explanation": "Avec noUncheckedIndexedAccess, lire dict[key] donne le type de valeur uni à undefined, tout comme lire une propriété optionnelle sous strictNullChecks. Le code doit rétrécir avant d’utiliser la valeur comme certainement présente.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "index-signatures"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Que produit Extract<T, U> ?",
    "options": [
      "Les membres de T qui sont assignables à U",
      "Chaque membre de T plus chaque membre de U",
      "Seulement les membres de U qui ne sont pas dans T",
      "T avec null et undefined retirés"
    ],
    "correctIndex": 0,
    "explanation": "Extract se distribue sur T et conserve chaque membre assignable à U, en écartant le reste. C’est le complément de Exclude, qui conserve les membres non assignables.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Que retire NonNullable<T> de T ?",
    "options": [
      "Tous les membres littéraux de chaînes",
      "Chaque propriété optionnelle",
      "null et undefined de l’union",
      "Les membres fonction de T"
    ],
    "correctIndex": 2,
    "explanation": "NonNullable<T> est défini en excluant null et undefined tout en laissant les autres membres de l’union intacts. Un paramètre typé string | null | undefined devient simplement string après son application.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "unions"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "En quoi Awaited<T> diffère-t-il d’un seul niveau de déballage de Promise ?",
    "options": [
      "Il ne déballe Promise<Promise<number>> qu’une seule fois",
      "Il convertit tout objet avec une méthode then en unknown",
      "Il exige que T soit un type de fonction",
      "Il déballe récursivement les promesses imbriquées jusqu’à ce qu’un type qui n’est pas une promesse subsiste"
    ],
    "correctIndex": 3,
    "explanation": "Awaited<T> continue de déballer tant que le résultat est lui-même un type assimilable à une promesse, de sorte que Awaited<Promise<Promise<number>>> est number. Un modèle manuel Promise<T> ne retirerait qu’une seule couche.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Quel type Parameters<F> produit-il pour un type de fonction F ?",
    "options": [
      "Un type de tuple des types de paramètres de F, dans l’ordre",
      "Le type de retour de F",
      "Un tableau de valeurs unknown",
      "Le type du paramètre this de F"
    ],
    "correctIndex": 0,
    "explanation": "Parameters<F> extrait la liste de paramètres sous forme de tuple, de sorte que Parameters<(a: string, b: number) => void> est [string, number]. Ce tuple peut être réutilisé pour typer des paramètres rest transmis à F.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "function-types"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Pour type Greet = (name: string) => string, que vaut ReturnType<Greet> ?",
    "options": [
      "string",
      "void",
      "[string]",
      "(name: string) => string"
    ],
    "correctIndex": 0,
    "explanation": "ReturnType<F> lit l’annotation de retour depuis le type de fonction F. Ici le retour déclaré est string, donc ReturnType<Greet> se résout en string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "function-types"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Quelle condition doit respecter le type rétréci dans un prédicat défini par l’utilisateur comme x is T ?",
    "options": [
      "T doit être un sous-type ou la relation de surtype est libre, tout T convient",
      "T doit être assignable au type du paramètre pour que le prédicat soit accepté",
      "Le paramètre doit être typé any pour qu’un prédicat fonctionne",
      "T doit toujours être un type littéral"
    ],
    "correctIndex": 1,
    "explanation": "TypeScript vérifie que le type de prédicat T est assignable au type de paramètre déclaré, car la garde affirme que la valeur devient un T. Affirmer un T sans rapport est une erreur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Pourquoi une interface peut-elle se référer à elle-même dans un membre, comme dans interface Tree { children: Tree[] }, sans atteindre la limite de récursion des alias ?",
    "options": [
      "Les interfaces sont effacées, donc la récursion est ignorée",
      "Les auto-références ne sont autorisées que dans les enums",
      "Les membres des interfaces et des types d’objets sont évalués paresseusement, de sorte que la référence récursive est différée jusqu’à l’utilisation",
      "La référence est remplacée par any aux sites d’utilisation"
    ],
    "correctIndex": 2,
    "explanation": "Les membres des types d’objets sont vérifiés paresseusement, ce qui permet précisément les interfaces et alias directement récursifs. Le vérificateur ne suit la référence que lorsqu’un membre concret est réellement nécessaire.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "recursive-types",
      "interfaces"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Que fait un bloc declare global dans un fichier de module ?",
    "options": [
      "Il rend le fichier entier un script sans imports",
      "Il masque toutes les exportations du fichier",
      "Il augmente les déclarations globales, et n’est autorisé que dans un fichier de module",
      "Il crée un nouvel espace de noms pour le fichier"
    ],
    "correctIndex": 2,
    "explanation": "Un bloc declare global dans un module ajoute ou remplace des déclarations globales pour le programme entier. Le mettre dans un fichier script non module est une erreur car il n’existe aucun scope de module pour ancrer l’augmentation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Quelle restriction s’applique à l’assignation export = dans un module ?",
    "options": [
      "Elle peut être combinée librement avec des exportations nommées",
      "Elle ne peut être utilisée que dans des fichiers .d.ts pour les classes",
      "L’entité exportée est l’unique valeur module.exports, et d’autres formes d’export ne peuvent pas être mélangées avec elle",
      "Elle rend le module un espace de noms"
    ],
    "correctIndex": 2,
    "explanation": "export = modélise module.exports = ..., une valeur unique. Le mélanger avec d’autres déclarations d’export est une erreur, et l’importer nécessite import = require(\"./x\") ou esModuleInterop.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules",
      "declaration-files"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu’une déclaration de fonction et un espace de noms de même nom apparaissent dans un même scope ?",
    "options": [
      "L’espace de noms est supprimé à l’exécution",
      "Erreur d’identifiant dupliqué dans tous les cas",
      "La fonction gagne les membres de l’espace de noms comme propriétés exportées, une forme de fusion de déclarations",
      "La fonction devient abstraite"
    ],
    "correctIndex": 2,
    "explanation": "Les fonctions et les espaces de noms peuvent fusionner : les membres exportés de l’espace de noms pendent de l’objet fonction. C’est le modèle classique pour attacher des auxiliaires à une valeur appelable.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "declaration-files"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Qu’affectent les mappages paths dans tsconfig.json ?",
    "options": [
      "La disposition du dossier de sortie après compilation",
      "Seulement la résolution des modules des spécificateurs d’import, pas l’endroit où les fichiers sont émis",
      "Les noms des fichiers JavaScript émis",
      "Si des fichiers de déclaration sont générés ou non"
    ],
    "correctIndex": 1,
    "explanation": "paths est un alias au moment de la résolution : il indique au vérificateur où @app/util se résout, mais les spécificateurs d’import émis et les emplacements de sortie restent inchangés. baseUrl définit le point de départ contre lequel ces modèles se résolvent.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "modules"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Que fait skipLibCheck pendant la compilation ?",
    "options": [
      "Il ignore la vérification de tous les fichiers de bibliothèque .d.ts, échangeant leur signalement d’erreurs contre de la vitesse",
      "Il ignore entièrement l’émission de déclarations",
      "Il ignore seulement la vérification du JavaScript dans node_modules",
      "Il ignore l’étape finale d’émission"
    ],
    "correctIndex": 0,
    "explanation": "skipLibCheck arrête le vérificateur de types des fichiers de déclaration, y compris ceux de tiers. Les erreurs dans les fichiers .ts du projet sont toujours signalées, mais les typages de bibliothèque défectueux passeront inaperçus.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "build-tools"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Avec strict activé, quel type une variable de clause catch reçoit-elle par défaut ?",
    "options": [
      "any",
      "unknown",
      "never",
      "string"
    ],
    "correctIndex": 1,
    "explanation": "useUnknownInCatchVariables, qui fait partie de strict, type les variables catch comme unknown au lieu de any. Le code doit rétrécir avec instanceof ou typeof avant de traiter la valeur attrapée comme un type précis.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "compiler-options"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Que fait tsc --build --force différemment d’une compilation incrémentale ordinaire ?",
    "options": [
      "Il supprime les fichiers tsconfig.json",
      "Il compile sans références de projet",
      "Il force une reconstruction complète des projets référencés, en ignorant l’état à jour",
      "Il émet seulement des fichiers de déclaration"
    ],
    "correctIndex": 2,
    "explanation": "Une compilation ordinaire ignore les projets dont les entrées sont inchangées. --force écarte cette vérification d’à-jour et reconstruit chaque projet référencé à partir de zéro.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Qu’est-ce qui doit accompagner allowImportingTsExtensions lors de l’import d’un fichier avec son extension .ts ?",
    "options": [
      "experimentalDecorators doit être true",
      "composite doit être false",
      "moduleResolution doit être classic",
      "noEmit ou emitDeclarationOnly doit être activé, car le spécificateur ne peut pas être réécrit dans le JavaScript émis"
    ],
    "correctIndex": 3,
    "explanation": "allowImportingTsExtensions autorise des imports comme \"./util.ts\" seulement lorsqu’aucun contenu exécutable n’est attendu dans la sortie, car l’extension ne peut pas survivre dans de vrais imports JavaScript. Il faut l’associer à noEmit ou emitDeclarationOnly.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Que dit au vérificateur une assertion d’assignation définie, écrite let x!: string ?",
    "options": [
      "Que x est certainement assigné avant utilisation, ce qui supprime l’erreur d’assignation définie de type strictPropertyInitialization pour cette déclaration",
      "Que x ne peut jamais être réassigné",
      "Que x a le type string | undefined",
      "Que x est une variable globale"
    ],
    "correctIndex": 0,
    "explanation": "L’assertion ! en position de déclaration affirme que la variable sera assignée avant toute lecture que le vérificateur peut voir. Elle fait taire les plaintes d’assignation définie pour les modèles que le vérificateur ne peut pas suivre, comme une assignation dans un rappel.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "type-annotations",
      "strict-mode"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Que change le mot-clé accessor sur un membre de classe dans la sémantique émise ?",
    "options": [
      "Il rend le membre privé à l’exécution",
      "Il déclare un accesseur automatique dont le stockage dorsal est installé avec une sémantique defineProperty plutôt qu’un champ simple",
      "Il interdit la sous-classification de la classe",
      "Il transforme le membre en méthode statique"
    ],
    "correctIndex": 1,
    "explanation": "Un membre accessor reçoit un stockage dorsal caché installé par instance avec un comportement de type Object.defineProperty, distinct à la fois des champs simples et des getters et setters écrits à la main.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Dans le modèle hérité experimentalDecorators, que peut retourner un décorateur de classe ?",
    "options": [
      "Seulement une chaîne décrivant la classe",
      "Seulement undefined, tout le reste est ignoré",
      "Une fonction de constructeur de remplacement utilisée ensuite comme valeur de la classe",
      "Une promesse qui se résout en la classe"
    ],
    "correctIndex": 2,
    "explanation": "Un décorateur de classe hérité reçoit le constructeur et peut retourner un nouveau constructeur. S’il en retourne un, ce remplacement est ce vers quoi les références ultérieures au nom de la classe s’évaluent.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "classes"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Lorsque plusieurs signatures de surcharge pourraient correspondre à un appel, laquelle TypeScript sélectionne-t-il ?",
    "options": [
      "La dernière signature correspondante",
      "La première signature correspondante dans l’ordre de déclaration",
      "La signature avec le plus de paramètres",
      "Il choisit toujours la signature d’implémentation"
    ],
    "correctIndex": 1,
    "explanation": "La résolution de surcharge essaie les signatures dans l’ordre où elles sont écrites et utilise la première qui accepte les arguments. L’ordre des surcharges, de la plus spécifique à la plus générale, est donc significatif.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Qu’exige un paramètre this dans un type de rappel, comme (this: HTMLElement, e: Event) => void, aux sites d’appel ?",
    "options": [
      "Le rappel doit être une fonction flèche",
      "Rien, les paramètres this sont purement documentaires",
      "Les appelants doivent l’invoquer avec une valeur this correspondante, et passer une fonction simple sans ce contexte est une erreur",
      "Le rappel prend HTMLElement comme son premier vrai argument"
    ],
    "correctIndex": 2,
    "explanation": "Un paramètre this est un faux premier paramètre : il n’est pas passé comme argument, mais le vérificateur contrôle la valeur this à chaque appel. C’est ainsi que les API typent les rappels invoqués avec .call(element).",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "this-parameter"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Que produit l’intersection de deux types de fonction, F & G, pour l’invocabilité ?",
    "options": [
      "Un type invocable seulement via F",
      "Une fonction qui peut être appelée avec l’une ou l’autre signature et doit satisfaire les deux",
      "Seulement la signature d’implémentation de G",
      "Un objet non invocable"
    ],
    "correctIndex": 1,
    "explanation": "Une intersection de types de fonction combine leurs signatures d’appel comme un jeu de surcharges. Une valeur de type F & G peut être appelée de toute façon permise par l’une ou l’autre signature et doit être assignable aux deux vues.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "function-types"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Si B est un sous-type de A, vers quoi l’union A | (A & B) se simplifie-t-elle, et pourquoi ?",
    "options": [
      "B",
      "never",
      "unknown",
      "A, car toute valeur A & B est déjà un A"
    ],
    "correctIndex": 3,
    "explanation": "Puisque A & B est un sous-type de A, l’ajouter à une union avec A n’apporte rien de nouveau. TypeScript normalise de telles unions et affiche le résultat comme A.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "intersections"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Quel est le type résultant ?\n\n```\ntype Renamed = {\n  [K in \"a\" | \"b\" as `x-${K}`]: number;\n};\n```",
    "options": [
      "{ \"x-a\": number; \"x-b\": number }",
      "{ a: number; b: number }",
      "{ \"x-a\" | \"x-b\": number }",
      "{ x: number }"
    ],
    "correctIndex": 0,
    "explanation": "La clause as remappe chaque clé K vers le type littéral de gabarit `x-${K}`, produisant les propriétés \"x-a\" et \"x-b\". Le type de valeur reste number pour les deux.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "template-literal-types"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Quel est le type inféré de B ?\n\n```\ntype A = [string, number];\ntype B = [boolean, ...A];\n```",
    "options": [
      "[boolean, string, number][]",
      "[boolean, string, number]",
      "[string, number, boolean]",
      "boolean[]"
    ],
    "correctIndex": 1,
    "explanation": "Étaler le type tuple A dans B insère ses éléments en place après l’élément boolean. Le résultat est le tuple fixe [boolean, string, number].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "types"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Quel est le type de R ?\n\n```\ntype Wrap<T> = [T] extends [string] ? \"text\" : \"other\";\ntype R = Wrap<string | number>;\n```",
    "options": [
      "\"text\"",
      "\"text\" | \"other\"",
      "string | number",
      "\"other\""
    ],
    "correctIndex": 3,
    "explanation": "Envelopper T dans un tuple arrête la distribution, de sorte que l’union entière string | number est testée à la fois. Elle ne s’étend pas à [string], donc le résultat est \"other\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Quel est le type inféré de R ?\n\n```\ntype Ret<F> = F extends (...args: never[]) => infer R ? R : never;\ntype R = Ret<(a: number) => boolean>;\n```",
    "options": [
      "boolean",
      "number",
      "never",
      "(a: number) => boolean"
    ],
    "correctIndex": 0,
    "explanation": "L’emplacement infer R correspond au type de retour du type de fonction testé. Pour (a: number) => boolean, cet emplacement est boolean.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Quel est le type de E ?\n\n```\ntype E = Extract<\"a\" | 1 | \"b\", string>;\n```",
    "options": [
      "\"a\" | 1 | \"b\"",
      "\"a\" | \"b\"",
      "string",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "Extract conserve les membres de l’union assignables à string et écarte le reste. \"a\" et \"b\" survivent tous deux, tandis que le membre numérique 1 est retiré.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "unions"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Quel est le type de N ?\n\n```\ntype N = NonNullable<string | null | undefined>;\n```",
    "options": [
      "string | null",
      "string | undefined",
      "unknown",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "NonNullable retire null et undefined de l’union, ne laissant que string. Les autres membres de l’union étaient déjà absents ici.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "any-unknown-never"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Quel est le type de A ?\n\n```\ntype A = Awaited<Promise<Promise<number>>>;\n```",
    "options": [
      "number",
      "Promise<number>",
      "Promise<Promise<number>>",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "Awaited déballe les promesses récursivement, retirant les deux couches Promise jusqu’à ce qu’un type qui n’est pas une promesse subsiste. Ce type final est number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Quel est le type de P ?\n\n```\ntype P = Parameters<(name: string, age: number) => void>;\n```",
    "options": [
      "string",
      "[string, number]",
      "void",
      "number[]"
    ],
    "correctIndex": 1,
    "explanation": "Parameters<F> produit un tuple des types de paramètres dans l’ordre. Pour ce type de fonction, ce tuple est [string, number], tandis que void est plutôt son type de retour.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "function-types"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Quel est le type de K ?\n\n```\ntype K = keyof ({ a: number; b: string } | { a: number; c: boolean });\n```",
    "options": [
      "\"a\" | \"b\" | \"c\"",
      "\"b\" | \"c\"",
      "never",
      "\"a\""
    ],
    "correctIndex": 3,
    "explanation": "keyof sur une union intersecte les ensembles de clés, ne conservant que les clés garanties sur chaque membre. Les deux membres possèdent \"a\", et ni \"b\" ni \"c\" n’est commune.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "unions"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Quel est le type inféré de v ?\n\n```\nfunction get<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconst v = get({ x: 1 }, \"x\");\n```",
    "options": [
      "number",
      "unknown",
      "{ x: number }",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "K est inféré comme le littéral \"x\", de sorte que l’accès indexé T[K] se résout en le type de la propriété x sur l’objet, à savoir number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "generic-constraints"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Avec exactOptionalPropertyTypes activé, que se passe-t-il à la dernière ligne ?\n\n```\ntype Opt = { name?: string };\nconst o: Opt = { name: undefined };\n```",
    "options": [
      "Il compile et name est présent avec la valeur undefined",
      "C’est une erreur de compilation parce que le type déclaré n’inclut pas undefined",
      "Il compile et name est retiré de l’objet",
      "Il lève une erreur à l’exécution"
    ],
    "correctIndex": 1,
    "explanation": "exactOptionalPropertyTypes traite une propriété présente mais undefined comme différente d’une propriété absente. Le type déclaré string n’inclut pas undefined, donc l’assignation est rejetée.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "optional-parameters"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Avec noUncheckedIndexedAccess activé, quel est le type inféré de v ?\n\n```\nconst arr: number[] = [1];\nconst v = arr[0];\n```",
    "options": [
      "number",
      "number | null",
      "any",
      "number | undefined"
    ],
    "correctIndex": 3,
    "explanation": "noUncheckedIndexedAccess ajoute undefined aux résultats d’accès indexé, car l’indice pourrait être hors limites. Donc v est number | undefined même si cet élément existe.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "index-signatures"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nconst ro: readonly number[] = [1, 2];\nconst m: number[] = ro;\n```",
    "options": [
      "C’est une erreur de compilation parce qu’un tableau readonly n’est pas assignable à un type de tableau mutable",
      "Il compile et m partage le tableau",
      "Il compile mais m devient readonly à l’exécution",
      "Il lève un TypeError à l’exécution"
    ],
    "correctIndex": 0,
    "explanation": "La mutabilité est unidirectionnelle : les tableaux mutables s’assignent aux tableaux readonly, mais les tableaux readonly ne peuvent pas être assignés là où une mutation est attendue. L’assignation est rejetée à la compilation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "types"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nconst m: number[] = [1, 2];\nconst ro: readonly number[] = m;\nro.push(3);\n```",
    "options": [
      "Il compile et pousse 3",
      "Les deux premières lignes compilent, et ro.push(3) est une erreur de compilation parce que push n’existe pas sur les tableaux readonly",
      "ro est une copie, donc m n’est pas affecté",
      "Il compile et lève une erreur à l’exécution"
    ],
    "correctIndex": 1,
    "explanation": "Assigner un tableau mutable à un type de tableau readonly est autorisé et alias le même tableau. Mais les tableaux readonly n’exposent aucune méthode push, donc la dernière ligne est une erreur de compilation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "utility-types"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Quel est le type de s dans la branche if ?\n\n```\nfunction f(s: string | number) {\n  const isStr = typeof s === \"string\";\n  if (isStr) {\n    return s.toUpperCase();\n  }\n}\n```",
    "options": [
      "string | number",
      "unknown",
      "never",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript rétrécit à travers les conditions aliasées conservées dans des variables const, donc dans la branche s est le membre string. L’appel à toUpperCase est donc autorisé.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Quel est le type inféré de n ?\n\n```\nlet x: string | number = \"a\";\nx = 42;\nconst n = x;\n```",
    "options": [
      "number",
      "string | number",
      "42",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "L’analyse du flot de contrôle rétrécit x selon son assignation la plus récente, donc après x = 42 la variable a le type number. L’union déclarée régit toujours les assignations futures.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "inference"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Quel est le type de pet dans la branche if ?\n\n```\nclass Animal { name = \"\"; }\nclass Dog extends Animal { bark() { return \"woof\"; } }\nfunction f(pet: Animal) {\n  if (pet instanceof Dog) {\n    return pet.bark();\n  }\n}\n```",
    "options": [
      "Animal",
      "Dog",
      "Animal | Dog",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "instanceof rétrécit le paramètre déclaré Animal à la sous-classe Dog dans la branche, où bark est disponible. Hors de la branche, le type reste Animal.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Quel est le type de v.x dans la branche if ?\n\n```\ntype A = { kind: \"a\"; x: number };\ntype B = { kind: \"b\" };\nfunction f(v: A | B) {\n  if (\"x\" in v) {\n    return v.x;\n  }\n}\n```",
    "options": [
      "number | undefined",
      "unknown",
      "never",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "L’opérateur in rétrécit l’union aux membres qui déclarent x, ne laissant que A dans cette branche. Lire v.x a donc le type number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Qu’affiche ce code ?\n\n```\nenum Dir { Up = \"up\" }\nconst lookup = Dir as unknown as Record<string, string>;\nconsole.log(lookup[\"up\"]);\n```",
    "options": [
      "\"Up\"",
      "\"up\"",
      "undefined",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "Les enums de chaînes émettent seulement le mappage nom vers valeur et aucun mappage inverse. Rechercher la valeur \"up\" comme clé ne trouve rien, donc le résultat est undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Quel est le type inféré de d ?\n\n```\nenum Direction { Up, Down }\nconst d = Direction.Up;\n```",
    "options": [
      "Direction",
      "Direction.Up",
      "number",
      "string"
    ],
    "correctIndex": 1,
    "explanation": "Un const initialisé avec un membre d’enum précis conserve ce type de membre, Direction.Up, plutôt que de s’élargir à l’enum entier. Une déclaration let s’élargirait à Direction.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "inference"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\nfunction create<T>(id: T, fallback: NoInfer<T>) {\n  return fallback;\n}\ncreate(1, \"x\");\n```",
    "options": [
      "Il compile et retourne \"x\"",
      "Il compile et T est inféré comme string | number",
      "Il compile et T est inféré à partir du deuxième argument",
      "C’est une erreur de compilation parce que le repli doit correspondre au T inféré à partir du premier argument"
    ],
    "correctIndex": 3,
    "explanation": "NoInfer empêche le deuxième argument d’influencer T, qui est fixé à number par le premier argument. La chaîne \"x\" échoue ensuite à la vérification contre NoInfer<number>.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Quel est le type de P ?\n\n```\ntype Parse<S> = S extends `${infer A}-${infer B}` ? [A, B] : never;\ntype P = Parse<\"a-1\">;\n```",
    "options": [
      "[\"a\", \"1\"]",
      "[string, string]",
      "[\"a-1\"]",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "Le modèle de littéral de gabarit scinde \"a-1\" au niveau du tiret, capturant \"a\" dans A et \"1\" dans B. Les deux captures conservent leurs types littéraux issus du type de chaîne source.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "conditional-types"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Quel est le type de V ?\n\n```\ntype Props = { a: { b: number } };\ntype V = Props[\"a\"][\"b\"];\n```",
    "options": [
      "{ b: number }",
      "number",
      "\"b\"",
      "Props"
    ],
    "correctIndex": 1,
    "explanation": "Les types d’accès indexé se chaînent : Props[\"a\"] est { b: number }, et l’indexer avec \"b\" donne number. C’est ainsi que l’on lit les types de propriétés imbriquées à partir d’un type d’objet.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "object-types",
      "keyof"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Avec strictPropertyInitialization activé, que se passe-t-il lorsque cette classe est compilée ?\n\n```\nclass C {\n  x!: string;\n  get() { return this.x.length; }\n}\n```",
    "options": [
      "C’est toujours une erreur parce que le mode strict interdit !",
      "Il compile mais x est une erreur à l’exécution",
      "Il requiert plutôt un paramètre de constructeur",
      "Il compile parce que l’assertion d’assignation définie promet que x sera assigné avant utilisation"
    ],
    "correctIndex": 3,
    "explanation": "Le ! dans x!: string affirme l’assignation définie, satisfaisant strictPropertyInitialization pour les modèles que le vérificateur ne peut pas tracer. Sans lui, la déclaration serait une erreur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "strict-mode"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nclass A {\n  #n = 1;\n}\nconst a = new A();\nconsole.log(a.#n);\n```",
    "options": [
      "Il affiche 1",
      "Il affiche undefined",
      "C’est une erreur de compilation parce que #n ne peut être référencé que dans le corps de la classe",
      "Il compile et contourne la visibilité comme le private de TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Les champs # de JavaScript sont limités au corps de la classe par la syntaxe, contrairement au private de TypeScript qui n’est qu’une règle du vérificateur. Référencer a.#n hors de la classe ne s’analyse même pas comme un accès à un champ.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Quel est le type inféré de r ?\n\n```\ntype F = ((a: string) => string) & ((a: number) => number);\ndeclare const f: F;\nconst r = f(1);\n```",
    "options": [
      "number",
      "string",
      "string | number",
      "void"
    ],
    "correctIndex": 0,
    "explanation": "L’intersection de types de fonction fusionne leurs signatures d’appel en un jeu de surcharges. Appeler avec un nombre sélectionne la signature numérique, donc r a le type number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "function-types"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Quel est le type de E ?\n\n```\nconst arr = [1, 2] satisfies number[];\ntype E = (typeof arr)[number];\n```",
    "options": [
      "1 | 2",
      "number",
      "number[]",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "satisfies vérifie le tableau contre number[] sans changer son type inféré, qui s’est élargi à number[]. L’indexer par number donne donc number, et non les types littéraux d’éléments.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Quel est le type de Full ?\n\n```\ntype Full<T> = { [K in keyof T]-?: T[K] };\ntype Full = Full<{ a?: string; b?: number }>;\nconst v: Full = { a: \"x\" };\n```",
    "options": [
      "{ a?: string; b?: number }",
      "{ a: string }",
      "{ readonly a: string; readonly b: number }",
      "{ a: string; b: number }"
    ],
    "correctIndex": 3,
    "explanation": "Le modificateur -? retire l’optionalité de chaque propriété mappée. La dernière ligne est alors une erreur dans du code réel parce que b est requis, ce qui est exactement le but du type mappé.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\ntype Locked<T> = { readonly [K in keyof T]: T[K] };\ntype L = Locked<{ a: number }>;\nconst m: L = { a: 1 };\nm.a = 2;\n```",
    "options": [
      "C’est une erreur de compilation parce que a est readonly dans L",
      "Il compile et change a en 2",
      "Il lève une erreur à l’exécution",
      "Il compile parce que readonly ne s’applique qu’aux tableaux"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur readonly dans le type mappé rend chaque propriété readonly dans le résultat. Réassigner m.a après l’initialisation est donc une erreur de compilation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Quel est le type de R ?\n\n```\ntype ToArr<T> = T extends string ? T[] : never;\ntype R = ToArr<string | number>;\n```",
    "options": [
      "string[] | number[]",
      "string[]",
      "never",
      "(string | number)[]"
    ],
    "correctIndex": 1,
    "explanation": "Le conditionnel se distribue sur l’union parce que T est nu : string donne string[] et number donne never, et l’union de ces résultats écarte never. Le résultat est string[].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Quel est le type de V ?\n\n```\ntype Prop<T> = T extends { value: infer V } ? V : never;\ntype V = Prop<{ value: boolean }>;\n```",
    "options": [
      "{ value: boolean }",
      "never",
      "unknown",
      "boolean"
    ],
    "correctIndex": 3,
    "explanation": "Le modèle correspond aux objets avec une propriété value et infère V comme ce type de propriété. Pour { value: boolean } le type capturé est boolean.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Quel est le type de L ?\n\n```\ntype L = Lowercase<\"ON\" | \"Off\">;\n```",
    "options": [
      "\"on\" | \"off\"",
      "\"ON\" | \"Off\"",
      "string",
      "\"on\""
    ],
    "correctIndex": 0,
    "explanation": "Lowercase est un type intrinsèque de manipulation de chaînes distributif, s’appliquant à chaque membre de l’union séparément. Les deux littéraux sont mis en minuscules, donnant \"on\" | \"off\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "unions"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Quel est le type de B ?\n\n```\ntype Box<T = number> = { v: T };\ntype B = Box;\n```",
    "options": [
      "{ v: unknown }",
      "{ v: number }",
      "{ v: string }",
      "Box<number> est une erreur sans arguments"
    ],
    "correctIndex": 1,
    "explanation": "Lorsqu’un alias de type générique est utilisé sans arguments, les paramètres non remplis retombent sur leurs valeurs par défaut. Box signifie donc Box<number>, un objet avec une propriété v numérique.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "type-aliases"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Quel est le type de R ?\n\n```\nfunction id(n: number) {\n  return n;\n}\ntype R = ReturnType<typeof id>;\n```",
    "options": [
      "typeof id",
      "(n: number) => number",
      "unknown",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "typeof id lit le type de fonction, ReturnType en extrait l’annotation de retour, et le type de retour inféré ici est number. Le type de paramètre number ne fait pas partie du résultat.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "typeof"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Quel est le type de I ?\n\n```\nclass Widget {\n  name = \"\";\n}\ntype I = InstanceType<typeof Widget>;\n```",
    "options": [
      "Widget",
      "typeof Widget",
      "never",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "InstanceType<F> prend un type de constructeur et produit le type de ses instances. Appliqué à typeof Widget, il se résout en Widget lui-même.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "classes"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Quel est le type inféré de made ?\n\n```\nclass Animal { name = \"\"; }\nclass Dog extends Animal { bark() { return \"woof\"; } }\nfunction make<T extends abstract new () => Animal>(ctor: T): InstanceType<T> {\n  return new ctor();\n}\nconst made = make(Dog);\n```",
    "options": [
      "Animal",
      "Dog",
      "typeof Dog",
      "abstract new () => Animal"
    ],
    "correctIndex": 1,
    "explanation": "La signature de constructeur abstraite exige un constructeur produisant un Animal, et InstanceType<T> se résout en le type d’instance de l’argument réel. Passer Dog donne donc un Dog.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "utility-types"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nclass A { private x = 1; }\nclass B { private x = 1; }\nconst a: A = new B();\n```",
    "options": [
      "Il compile parce que les formes correspondent",
      "Il compile mais x est inaccessible",
      "Il lève une erreur à l’exécution",
      "C’est une erreur de compilation parce que les membres private doivent provenir de la même déclaration"
    ],
    "correctIndex": 3,
    "explanation": "Les membres private rendent les types nominaux pour la compatibilité : B n’est pas assignable à A parce que son x private provient d’une autre déclaration, même si les formes semblent identiques.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Que se passe-t-il dans ce code lorsqu’il est compilé avec le mode strict ?\n\n```\nclass A { protected x = 1; }\nclass B extends A {\n  read(other: A) { return other.x; }\n}\n```",
    "options": [
      "C’est une erreur de compilation parce que l’accès protected à travers une référence de classe de base n’est pas autorisé dans une sous-classe",
      "Il compile et retourne 1",
      "Il compile seulement si other est typé any",
      "Il lève une erreur à l’exécution lorsque read est appelé"
    ],
    "correctIndex": 0,
    "explanation": "Une sous-classe ne peut accéder aux membres protected qu’à travers des références typées comme elle-même ou une sous-classe d’elle-même. Lire other.x alors que other est de type A, le type de base, est rejeté.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Avec noImplicitOverride activé, que se passe-t-il lorsque ceci est compilé ?\n\n```\nclass A { run() { return 1; } }\nclass B extends A {\n  run() { return 2; }\n}\n```",
    "options": [
      "Il compile normalement",
      "C’est une erreur de compilation tant que run n’est pas marqué avec le modificateur override",
      "Il rend run privé",
      "Il lève une erreur lorsque B est instancié"
    ],
    "correctIndex": 1,
    "explanation": "noImplicitOverride exige le mot-clé override sur les membres qui remplacent un membre de base. Sans lui, une méthode qui remplace est signalée comme une erreur même lorsque les signatures correspondent.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "compiler-options"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Qu’affiche ce code ?\n\n```\nclass C {\n  accessor count = 5;\n}\nconsole.log(new C().count);\n```",
    "options": [
      "undefined",
      "Une fonction",
      "Une erreur à l’exécution",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "Un membre accessor est initialisé à partir de son initialiseur comme un champ, installé avec une sémantique defineProperty. Lire count sur l’instance donne la valeur initialisée 5.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Qu’affiche ce code ?\n\n```\nconst C = class {\n  greet() { return \"hi\"; }\n};\nconsole.log(new C().greet());\n```",
    "options": [
      "undefined",
      "Une erreur de compilation parce que les expressions de classe ont besoin d’un nom",
      "\"hi\"",
      "TypeError à l’exécution"
    ],
    "correctIndex": 2,
    "explanation": "Une expression de classe s’évalue en une valeur de constructeur liée à C, exactement comme une déclaration. L’instancier et appeler greet affiche \"hi\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "object-types"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Que permet cette déclaration ?\n\n```\ndeclare global {\n  interface Window {\n    version: string;\n  }\n}\nconst v: string = window.version;\n```",
    "options": [
      "Rien, declare global est illégal dans les modules",
      "Il crée une variable locale nommée version",
      "Il augmente l’interface globale Window afin que window.version soit une propriété string connue",
      "Il déclare un module nommé global"
    ],
    "correctIndex": 2,
    "explanation": "Dans un fichier de module, declare global augmente les déclarations globales dans tout le programme. Après ce bloc, le vérificateur sait que Window possède une propriété version: string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Qu’affiche ce code ?\n\n```\nfunction greet() { return \"hi\"; }\nnamespace greet {\n  export const lang = \"en\";\n}\nconsole.log(greet.lang);\n```",
    "options": [
      "\"en\"",
      "undefined",
      "Une erreur de compilation parce qu’une fonction et un espace de noms ne peuvent pas partager un nom",
      "\"hi\""
    ],
    "correctIndex": 0,
    "explanation": "Un espace de noms peut fusionner avec une fonction de même nom, attachant ses membres exportés comme propriétés de l’objet fonction. greet.lang se lit donc \"en\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "function-types"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Avec baseUrl \".\" et paths { \"@lib/*\": [\"src/*\"] } dans tsconfig.json, où cet import se résout-il ?\n\n```\nimport { util } from \"@lib/util\";\n```",
    "options": [
      "node_modules/@lib/util",
      "La racine du dossier courant",
      "src/util par rapport au baseUrl",
      "Il ne se résout pas, car paths nécessite des URL absolues"
    ],
    "correctIndex": 2,
    "explanation": "Le modèle @lib/* correspond à @lib/util et substitue la partie capturée dans src/*, donnant src/util. paths n’affecte que la résolution, pas le spécificateur émis.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "modules"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Avec skipLibCheck à true, que se passe-t-il lorsqu’un fichier .d.ts tiers contient une erreur de type mais que le code du projet passe la vérification des types ?\n\n```\n// tsconfig: { \"compilerOptions\": { \"skipLibCheck\": true } }\nimport { run } from \"legacy-lib\";\nrun();\n```",
    "options": [
      "La compilation échoue toujours sur l’erreur de la bibliothèque",
      "L’erreur n’est signalée qu’à l’exécution",
      "Elle n’émet toujours rien parce que tsc s’arrête",
      "La compilation réussit parce que les fichiers de déclaration ne sont pas vérifiés par le vérificateur de types"
    ],
    "correctIndex": 3,
    "explanation": "skipLibCheck exclut les fichiers .d.ts de la vérification, donc les erreurs dans les déclarations de bibliothèque sont ignorées. Les fichiers .ts du projet sont toujours entièrement vérifiés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "declaration-files"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Avec strict activé, que se passe-t-il lorsque ceci est compilé ?\n\n```\ntry {\n  throw \"boom\";\n} catch (e) {\n  e.toUpperCase();\n}\n```",
    "options": [
      "Il compile et appelle toUpperCase sur la chaîne",
      "Il compile parce que les variables catch sont any",
      "C’est une erreur de compilation parce que e est unknown et n’a aucune méthode tant qu’il n’est pas rétréci",
      "Il lève plutôt une erreur à l’exécution"
    ],
    "correctIndex": 2,
    "explanation": "Sous strict, les variables catch sont unknown (useUnknownInCatchVariables), et non any. Appeler une méthode exige un rétrécissement préalable, par exemple avec typeof e === \"string\".",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "narrowing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Quel type la déclaration KEY donne-t-elle aux valeurs symbol ?\n\n```\ndeclare const KEY: unique symbol;\ntype Dict = { [KEY]: string };\n```",
    "options": [
      "symbol",
      "string",
      "unique symbol",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "Un const déclaré avec le type unique symbol a ce type de symbole unique, utilisable comme clé de propriété calculée dans un type. Un simple type symbol est trop large pour indexer un type d’objet précis.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "types",
      "literals"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Quel est le type inféré de v ?\n\n```\ntype Cb = () => void;\nconst cb: Cb = () => 42;\nconst v = cb();\n```",
    "options": [
      "42",
      "void",
      "number",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le type de rappel déclare un retour void, donc une fonction retournant 42 est acceptée et sa valeur de retour est écartée au niveau des types. v a donc le type void.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Quel est le type de C[\"x\"] ?\n\n```\ntype A = { x: string };\ntype B = { x: \"on\" };\ntype C = A & B;\n```",
    "options": [
      "string",
      "never",
      "string | \"on\"",
      "\"on\""
    ],
    "correctIndex": 3,
    "explanation": "L’intersection des deux déclarations intersecte leurs propriétés x : string & \"on\" se réduit au type littéral \"on\". Seule cette valeur satisfait les deux côtés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "literals"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nconst pair = [\"a\", 1] as const;\npair[0] = \"b\";\n```",
    "options": [
      "Il compile et modifie l’élément",
      "Il lève une erreur à l’exécution",
      "C’est une erreur de compilation parce que as const a rendu le tuple readonly",
      "Il compile parce que les tableaux sont mutables"
    ],
    "correctIndex": 2,
    "explanation": "as const rend le tableau un tuple readonly et ses éléments littéraux. Assigner à pair[0] ensuite est une erreur de compilation, contrairement au cas du tableau mutable élargi.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "types"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Pourquoi l’émission de déclarations peut-elle échouer avec une erreur concernant un nom privé lorsqu’une fonction exportée retourne une instance d’une classe non exportée ?",
    "options": [
      "Les fichiers de déclaration ne peuvent contenir aucun type de classe",
      "Le fichier .d.ts émis devrait nommer un type qui n’est pas exporté, donc le vérificateur signale que le nom est privé et ne peut pas être référencé",
      "Les classes doivent toujours être abstraites pour être émises",
      "Les types de retour ne sont jamais écrits dans les fichiers de déclaration"
    ],
    "correctIndex": 1,
    "explanation": "Un fichier .d.ts ne peut référencer que des noms qu’il exporte ou importe. Lorsqu’une signature publique mentionne une classe non exportée, l’émission de déclarations ne peut pas écrire un nom valide pour elle et signale l’erreur de nom privé.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "classes"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Que fait stripInternal aux déclarations marquées d’une balise JSDoc @internal pendant l’émission de déclarations ?",
    "options": [
      "Il omet ces déclarations des fichiers .d.ts émis",
      "Il les rend privées à l’exécution",
      "Il supprime les fichiers source",
      "Il les renomme dans la sortie"
    ],
    "correctIndex": 0,
    "explanation": "Avec stripInternal activé, les membres et déclarations marqués @internal sont laissés de côté dans les fichiers de déclaration générés. Ils existent toujours dans la sortie JavaScript et dans la source, simplement pas dans les typages publics.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "declaration-files"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Pourquoi une fonction d’assertion doit-elle prendre un paramètre identificateur simple plutôt qu’un modèle déstructuré ?",
    "options": [
      "Les modèles sont toujours plus lents à vérifier",
      "Les fonctions d’assertion ne peuvent avoir qu’un seul paramètre au total",
      "La déstructuration est interdite dans toutes les signatures de fonction",
      "Le rétrécissement nécessite une référence nommée à laquelle appliquer l’assertion, ce qu’un modèle déstructuré ne fournit pas"
    ],
    "correctIndex": 3,
    "explanation": "Une signature d’assertion affirme quelque chose sur une référence précise, comme asserts value is string. Un paramètre déstructuré n’a aucune référence unique à rétrécir, donc les fonctions d’assertion exigent un identificateur simple.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Comment un type conditionnel récursif intentionnellement terminé, comme un type de traversée d’arbre limité en profondeur, est-il habituellement empêché de s’instancier indéfiniment ?",
    "options": [
      "En faisant utiliser any à chaque niveau",
      "En transportant un compteur de profondeur, généralement un tuple qui grandit à chaque niveau, et en s’arrêtant lorsqu’il atteint une limite",
      "En désactivant le typage structurel",
      "En enveloppant le type entier dans unknown"
    ],
    "correctIndex": 1,
    "explanation": "Les types conditionnels récursifs qui parcourent des structures imbriquées transportent un tuple compteur, étalant un élément de plus par niveau. Lorsque le tuple atteint la longueur choisie, le conditionnel retourne un cas de base au lieu de continuer la récursion.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "conditional-types"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Quelle est la différence clé entre annoter une variable et affirmer son type avec as ?",
    "options": [
      "Elles sont identiques dans leur effet",
      "Les annotations sont vérifiées contre l’initialisateur, tandis qu’une assertion as dit au vérificateur de faire confiance au programmeur et n’effectue aucune telle vérification",
      "Les assertions as émettent du code de conversion à l’exécution",
      "Les annotations ne fonctionnent que sur les paramètres de fonction"
    ],
    "correctIndex": 1,
    "explanation": "Une annotation déclare le type visé et l’initialisateur doit y être assignable, donc les incohérences sont des erreurs. Une assertion as contourne cette vérification par décret, ce qui explique pourquoi elle peut masquer de vrais bugs.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "types"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque le même nom d’alias de type est déclaré deux fois dans un même scope ?",
    "options": [
      "Les deux alias fusionnent comme les interfaces",
      "Le dernier alias l’emporte silencieusement",
      "C’est une erreur d’identifiant dupliqué, contrairement aux interfaces qui peuvent fusionner",
      "Les deux alias deviennent any"
    ],
    "correctIndex": 2,
    "explanation": "Les alias de type ne peuvent pas fusionner par déclaration : un second alias portant le même nom est une erreur. Les interfaces sont la construction conçue pour fusionner sur plusieurs déclarations dans un même scope.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "interfaces"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Quelles signatures d’une fonction surchargée sont visibles aux appelants ?",
    "options": [
      "Seulement la signature d’implémentation",
      "Les signatures de surcharge, tandis que la signature d’implémentation elle-même n’est pas appelable de l’extérieur",
      "Toutes les signatures, y compris l’implémentation",
      "Aucune, les surcharges sont entièrement effacées"
    ],
    "correctIndex": 1,
    "explanation": "Les appelants ne voient que les signatures de surcharge déclarées ; la signature d’implémentation existe uniquement pour décrire le corps de la fonction. Appeler avec des arguments qui ne correspondent qu’à l’implémentation est une erreur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "En position de retour, quel type une expression vérifiée avec satisfies conserve-t-elle ?",
    "options": [
      "Le type de contrainte contre lequel elle a été vérifiée",
      "unknown",
      "never",
      "Son propre type inféré étroit, la contrainte n’étant utilisée que pour la vérification"
    ],
    "correctIndex": 3,
    "explanation": "satisfies valide l’expression contre la contrainte mais ne modifie pas son type, où qu’elle apparaisse. Un littéral d’objet retourné conserve donc ses propriétés typées littéralement dans le type de retour inféré.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Que ajoute emitDecoratorMetadata au JavaScript émis pour les membres de classe décorés ?",
    "options": [
      "Une validation à l’exécution des arguments du décorateur",
      "Des métadonnées design:type décrivant les types réfléchis, stockées via Reflect.metadata lorsqu’il est disponible",
      "Un fichier .d.ts séparé par décorateur",
      "Des conteneurs d’injection de dépendances automatiques"
    ],
    "correctIndex": 1,
    "explanation": "Avec emitDecoratorMetadata, le compilateur émet des appels __metadata(\"design:type\", ...) dérivés des annotations de type sur les membres décorés. Les frameworks lisent ces métadonnées via un polyfill Reflect.metadata.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "declaration-emit"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Lorsque tsc --build traite les références de projet, dans quel ordre les projets sont-ils compilés ?",
    "options": [
      "Dans l’ordre des dépendances, de sorte que les projets référencés sont compilés avant les projets qui les référencent",
      "Par ordre alphabétique du nom de dossier",
      "Dans l’ordre inverse des dépendances",
      "Tous les projets complètement en parallèle sans aucun ordre"
    ],
    "correctIndex": 0,
    "explanation": "Les références de projet forment un graphe orienté et la compilation le parcourt topologiquement, en compilant d’abord les dépendances. Un projet référençant peut ensuite consommer les déclarations fraîchement compilées de ses dépendances.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Pourquoi un alias de type comme type Handler = () => Handler est-il accepté bien qu’il se réfère à lui-même ?",
    "options": [
      "Les alias auto-référencés sont remplacés par any",
      "L’alias n’est vérifié que lorsqu’un membre est réellement accédé, différant la référence récursive",
      "Il n’est accepté que dans les espaces de noms",
      "Les types de fonction sont exemptés de toute vérification"
    ],
    "correctIndex": 1,
    "explanation": "Les références en position de membre et de retour sont évaluées paresseusement, donc un alias récursif n’a pas besoin d’un dépliage infini au moment de la déclaration. Le vérificateur ne suit la référence que lorsqu’un usage concret l’exige.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Quel type évolue pour let arr = [] suivi de arr.push(1) puis plus tard arr.push(\"two\") dans un fichier .ts ?",
    "options": [
      "never[] dès le départ",
      "any[] de façon permanente, sans vérifications",
      "string[] après le premier push seulement",
      "Un type de tableau évolutif qui s’élargit à chaque push, se terminant en (string | number)[] avec des erreurs pour de futurs usages erronés"
    ],
    "correctIndex": 3,
    "explanation": "Un littéral de tableau vide dans une liaison mutable reçoit un type évolutif : les push l’élargissent, et les sites d’assignation sont vérifiés contre le type d’élément évolutif. C’est pourquoi pousser des valeurs sans rapport produit toujours des erreurs.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "type-annotations"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Que décrit une signature de constructeur dans une interface, écrite new (x: number): Foo ?",
    "options": [
      "Un type de fonction constructeur dont les appels new produisent des instances Foo",
      "Une méthode qui doit s’appeler new",
      "Une propriété statique",
      "Une méthode d’instance retournant Foo"
    ],
    "correctIndex": 0,
    "explanation": "Une signature de constructeur type le comportement d’appel-new d’une valeur constructeur. Les interfaces et les alias de type l’utilisent pour décrire abstraitement des fabriques et des constructeurs de classe.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "classes"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Quel effet les étiquettes dans un type tuple, comme [x: number, y: number], ont-elles sur l’assignabilité ?",
    "options": [
      "Les tuples étiquetés n’acceptent que des objets avec ces clés",
      "Les étiquettes sont une documentation pour les éditeurs et les messages d’erreur, et n’affectent pas l’assignabilité",
      "Les étiquettes rendent les éléments du tuple optionnels",
      "Les étiquettes deviennent des noms de propriétés à l’exécution"
    ],
    "correctIndex": 1,
    "explanation": "Les étiquettes de tuple nomment les positions pour la lisibilité, IntelliSense et des erreurs plus claires. Au niveau des types, [x: number, y: number] est le même tuple que [number, number].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "types"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Pour la fonction f(x?: string), quels appels sont valides sans exactOptionalPropertyTypes ?",
    "options": [
      "f() seulement",
      "f(null)",
      "f(0)",
      "f() et f(undefined) tous deux"
    ],
    "correctIndex": 3,
    "explanation": "Un paramètre optionnel a le type string | undefined dans la fonction. Omettre l’argument et passer undefined explicitement sont donc tous deux acceptés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Un paramètre rest peut-il apparaître ailleurs qu’en dernière position dans une liste de paramètres ?",
    "options": [
      "Oui, s’il est typé comme un tuple",
      "Non, un paramètre rest doit être le paramètre final",
      "Seulement dans les signatures de surcharge",
      "Oui, lorsqu’il a une valeur par défaut"
    ],
    "correctIndex": 1,
    "explanation": "Comme en JavaScript, un paramètre rest collecte tous les arguments restants, donc tout ce qui le suit ne pourrait jamais recevoir de valeur. TypeScript exige qu’il soit le dernier paramètre.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Que fait l’argument thisArg de Array.prototype.forEach ?",
    "options": [
      "Il devient le premier argument du rappel",
      "Il est ignoré par le vérificateur",
      "Il fournit la valeur this vue par un rappel non-flèche, typée à travers le paramètre this du rappel",
      "Il définit la longueur du tableau"
    ],
    "correctIndex": 2,
    "explanation": "forEach passe thisArg comme this aux rappels en fonctions simples, et les types de bibliothèque capturent cela avec un paramètre this dans la signature du rappel. Les fonctions flèche l’ignorent car elles conservent leur this lexical.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "this-parameter"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Quels types de clés une signature d’indice peut-elle utiliser dans un type d’objet ?",
    "options": [
      "string, number ou symbol, chacun déclaré avec sa propre signature d’indice",
      "Seulement des clés string",
      "Seulement des clés number dans les interfaces",
      "Tout type d’objet comme clé"
    ],
    "correctIndex": 0,
    "explanation": "Les signatures d’indice acceptent les types de clés string, number et symbol, et différents types peuvent coexister. Les propriétés doivent se conformer à la signature correspondant au type de leur clé.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Pourquoi les const enums sont-ils une erreur lorsque isolatedModules est activé ?",
    "options": [
      "Les const enums nécessitent plus de mémoire",
      "Les enums sont interdits dans les modules en général",
      "La transcompilation isolée de fichiers uniques ne peut pas intégrer les valeurs de const enum provenant d’autres fichiers, donc la combinaison est rejetée",
      "Les const enums exigent l’émission de déclarations"
    ],
    "correctIndex": 2,
    "explanation": "Un const enum n’a aucun objet à l’exécution ; ses usages sont intégrés pendant la compilation. Sous isolatedModules, un transcompilateur traitant un fichier à la fois manque de cette information inter-fichiers, donc la combinaison est interdite.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "compiler-options"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Pourquoi never est-il appelé le type du bas du système de types de TypeScript ?",
    "options": [
      "C’est le surtype de tous les types",
      "Il est assignable à tout autre type, alors qu’aucune valeur non-never ne lui est assignable",
      "Il n’apparaît que comme type de retour",
      "Il est identique à unknown"
    ],
    "correctIndex": 1,
    "explanation": "never est un sous-type de tous les types car l’ensemble vide de valeurs satisfait vacuement toute contrainte. C’est aussi pourquoi un switch exhaustif laisse sa valeur restante typée never.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "types"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Dans un fichier .tsx, pourquoi une fonction flèche générique doit-elle habituellement être écrite avec une virgule finale, comme dans <T,>(x: T) => x ?",
    "options": [
      "La virgule déclare deux paramètres de type",
      "Une flèche commençant par <T> serait analysée comme du JSX",
      "Les génériques sont interdits dans les fonctions flèche en .tsx",
      "La virgule active l’inférence"
    ],
    "correctIndex": 1,
    "explanation": "Dans les fichiers .tsx, <T> en position d’expression commence un élément JSX, donc une fonction flèche générique nue est une erreur de syntaxe. La virgule finale <T,> rend l’intention sans ambiguïté pour l’analyseur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "function-types"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Que se passe-t-il si un argument de type par défaut ne satisfait pas sa contrainte de paramètre, comme dans function f<T extends string = number>() {} ?",
    "options": [
      "La valeur par défaut est silencieusement remplacée par string",
      "La contrainte est ignorée",
      "C’est une erreur de compilation parce que la valeur par défaut doit satisfaire la contrainte",
      "La fonction devient non générique"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs par défaut sont vérifiées comme les autres arguments de type : number n’est pas assignable à la contrainte string. Déclarer une telle valeur par défaut est rejeté au site de déclaration.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Pour une classe C, que désigne typeof C ?",
    "options": [
      "Une instance de C",
      "Le type de fonction constructeur de C, utilisable là où un C constructible est attendu",
      "Seulement le type d’objet prototype",
      "Une chaîne nommant la classe"
    ],
    "correctIndex": 1,
    "explanation": "typeof sur une valeur de classe lit son type de fonction constructeur, exactement comme typeof lit un type de valeur de fonction. Les types d’instance s’écrivent avec le seul nom de la classe, et non avec typeof.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "classes"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Que désigne keyof appliqué à un type tableau comme string[] ?",
    "options": [
      "Seulement \"length\"",
      "Seulement les indices numériques",
      "Le type d’indice number",
      "Les indices numériques plus les noms de méthodes et de propriétés du tableau comme \"length\" et \"push\""
    ],
    "correctIndex": 3,
    "explanation": "keyof lit tous les noms de propriétés du type, y compris les membres hérités de Array.prototype. Pour les tableaux, cela signifie la signature d’indice number plus des noms comme length, push et map.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "types"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Dans un fichier de module, que fait l’augmentation d’un module existant avec declare module \"some-lib\" { ... } ?",
    "options": [
      "Elle ajoute des déclarations aux exportations du module existant sans remplacer son implémentation",
      "Elle crée un module d’exécution entièrement nouveau",
      "Elle supprime les exportations originales",
      "Elle rend le fichier un script"
    ],
    "correctIndex": 0,
    "explanation": "Un bloc declare module dans un fichier de module effectue une augmentation de module : de nouvelles exportations fusionnent dans le module existant nommé. Il ajoute des typages plutôt que de fournir une implémentation à l’exécution.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Pendant la résolution de surcharge, comment les arguments de type sont-ils inférés pour chaque signature candidate ?",
    "options": [
      "Seule la signature d’implémentation contribue à l’inférence",
      "L’inférence se fait une seule fois globalement avant l’essai des signatures",
      "Chaque signature de surcharge est essayée avec sa propre inférence, et la première signature qui accepte l’appel est utilisée",
      "Les signatures de surcharge ne peuvent pas impliquer de génériques"
    ],
    "correctIndex": 2,
    "explanation": "Le vérificateur essaie les signatures dans l’ordre, en exécutant l’inférence indépendamment pour chaque candidat. Une signature ultérieure peut donc inférer des arguments de type différents de ceux d’une signature antérieure qui a échoué.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "generics"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Après un appel à une fonction déclarée avec un type de retour asserts x is T, comment le vérificateur traite-t-il x dans le code suivant ?",
    "options": [
      "Comme le type T, en supposant que la fonction établit cela ou ne retourne pas normalement",
      "Comme unknown jusqu’à une seconde vérification",
      "Comme le type T seulement dans le corps de la fonction",
      "Comme any"
    ],
    "correctIndex": 0,
    "explanation": "Une signature d’assertion dit au vérificateur qu’un retour normal implique la validité du type affirmé. C’est pourquoi les fonctions d’assertion lèvent généralement une erreur en cas d’échec au lieu de retourner un booléen.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Si une variable est annotée string | number et initialisée avec \"a\", quel est le type de flux déclaré avant toute réassignation ?",
    "options": [
      "\"a\"",
      "string",
      "L’union string | number, car une annotation fixe le type au lieu de l’inférer du seul initialiseur",
      "unknown"
    ],
    "correctIndex": 2,
    "explanation": "Une annotation explicite remplace l’inférence pour la déclaration, donc la variable est régie par string | number dès le départ. Le rétrécissement par flot de contrôle peut raffiner les lectures, mais l’annotation reste le type déclaré.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "unions"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Quel type de retour est inféré pour une fonction qui retourne 1 dans une branche et \"x\" dans une autre, sans annotation ?",
    "options": [
      "number | string",
      "any",
      "1 | \"x\" seulement dans des contextes const",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "Les expressions de retour s’élargissent et s’unissent, donnant un type de retour commun optimal de number | string. Annoter le type de retour est le moyen de rétrécir ce contrat.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "function-types"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "À quelle profondeur as const s’applique-t-il à une valeur imbriquée comme { list: [1, 2] } ?",
    "options": [
      "Seul l’objet le plus externe devient readonly",
      "Il s’applique récursivement, rendant chaque objet et tableau imbriqué readonly avec des types littéraux",
      "Il n’affecte que les propriétés primitives",
      "Il n’a aucun effet au-delà du premier niveau"
    ],
    "correctIndex": 2,
    "explanation": "as const est profond : les tableaux imbriqués deviennent des tuples readonly et les propriétés imbriquées conservent des types littéraux. Cette profondeur le distingue d’un mappage Readonly<T> superficiel.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "type-annotations"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Qu’est-ce qu’instancier une interface générique, comme Box<string>, fixe pour ses membres ?",
    "options": [
      "Rien, les membres restent génériques aux sites d’utilisation",
      "Les arguments de type sont substitués aux paramètres de l’interface dans chaque type de membre",
      "L’interface devient une classe",
      "Les arguments de type sont effacés pour les interfaces seulement"
    ],
    "correctIndex": 1,
    "explanation": "Utiliser Box<string> substitue string au paramètre de type dans toute la déclaration. Un membre value: T déclaré dans l’interface est alors une string pour cette instanciation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "generics"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Pourquoi lire une propriété qui n’existe que sur un seul membre d’une union est-il une erreur sans rétrécissement ?",
    "options": [
      "Les unions ne peuvent pas du tout avoir de propriétés lues",
      "D’autres membres peuvent ne pas avoir cette propriété, donc l’accès n’est pas garanti sûr",
      "Les propriétés doivent être déclarées avec un accès public",
      "Les membres d’union doivent tous être des classes"
    ],
    "correctIndex": 1,
    "explanation": "Une valeur d’union pourrait être le membre qui n’a pas la propriété, donc le vérificateur rejette tout accès non protégé. Le rétrécissement préalable prouve quel membre est présent.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "narrowing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Comment une intersection se distribue-t-elle sur une union dans (A | B) & C ?",
    "options": [
      "Elle se réduit toujours à never",
      "Elle devient A | B | C",
      "Elle supprime entièrement C",
      "Elle se normalise en (A & C) | (B & C)"
    ],
    "correctIndex": 3,
    "explanation": "L’intersection se distribue sur l’union comme dans l’algèbre des ensembles : chaque membre de l’union est intersecté séparément avec C. TypeScript normalise le résultat en cette union d’intersections.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "unions"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Qu’est-ce qui rend un type mappé homomorphe, comme dans { [K in keyof T]: T[K] } ?",
    "options": [
      "Le mappage sur keyof T, qui préserve automatiquement les modificateurs readonly et optionnel de T",
      "L’utilisation de clés string seulement",
      "L’ajout d’un mot-clé readonly avant le crochet",
      "Le mappage sur une union littérale explicite"
    ],
    "correctIndex": 0,
    "explanation": "Lorsque le type mappé itère directement sur keyof T, TypeScript copie chaque modificateur de propriété depuis la source. Mapper sur une union de clés écrite à la main repart plutôt de zéro.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "keyof"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Comment Omit<T, K> est-il conceptuellement construit à partir d’autres types utilitaires ?",
    "options": [
      "Comme T avec K retiré via Record",
      "Comme Pick<T, Exclude<keyof T, K>>, conservant chaque propriété sauf celles dans K",
      "Comme Partial<T> moins K",
      "Comme Extract<T, K>"
    ],
    "correctIndex": 1,
    "explanation": "Omit exclut d’abord les clés indésirables de keyof T puis choisit les propriétés restantes avec Pick. Avec une entrée d’union, l’opération s’applique par membre à travers ces briques.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Quel est le résultat de l’évaluation d’un type conditionnel dont le type vérifié est encore un paramètre de type non résolu ?",
    "options": [
      "Il reste différé et non résolu jusqu’à ce que le paramètre soit instancié avec un type concret",
      "Il se résout immédiatement vers la branche fausse",
      "Il se résout en unknown",
      "Écrire un tel type est une erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les types conditionnels sont paresseux : avec un T abstrait, il n’y a encore aucun fait établi, donc le type reste en attente. Instancier le générique fournit le fait manquant et l’évaluation se poursuit.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Quels types constitutifs peuvent être interpolés dans un type littéral de gabarit ?",
    "options": [
      "Seulement des objets avec des méthodes toString",
      "Des types de fonction",
      "Des unions littérales de string, number, bigint, boolean, null et undefined",
      "Seulement le type string sans littéraux"
    ],
    "correctIndex": 2,
    "explanation": "Les types littéraux de gabarit acceptent des unions finies de types littéraux primitifs dans chaque position d’interpolation et développent le produit cartésien. Les types d’objet et de fonction ne peuvent pas y apparaître.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Lorsqu’un type d’objet déclare une clé symbol unique, qu’inclut keyof ?",
    "options": [
      "Seulement des clés string",
      "La clé symbol ainsi que toute clé string et number",
      "Seulement des clés number",
      "Rien, les clés symbol sont cachées à keyof"
    ],
    "correctIndex": 1,
    "explanation": "keyof collecte chaque type de clé déclaré : les littéraux de chaînes, les littéraux de nombres et les symboles uniques. C’est ce qui permet aux types mappés d’itérer aussi sur les propriétés à clé symbolique.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "types"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Pour une variable contenant une fonction surchargée, que capture typeof ?",
    "options": [
      "Seulement la signature d’implémentation",
      "Seulement la première signature de surcharge",
      "Toutes les signatures de surcharge comme un type appelable combiné",
      "Le type de retour de la dernière surcharge"
    ],
    "correctIndex": 2,
    "explanation": "typeof lit le type de valeur de la variable, et une valeur de fonction surchargée porte chaque signature visible. Utiliser typeof préserve donc le jeu de surcharges complet.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "overloads"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Que retire une vérification d’inégalité lâche x != null d’une union sous strictNullChecks ?",
    "options": [
      "Seulement null",
      "À la fois null et undefined",
      "Chaque valeur falsy",
      "Rien, elle ne rétrécit pas"
    ],
    "correctIndex": 1,
    "explanation": "L’égalité lâche avec null correspond à la fois à null et undefined, donc la branche != null exclut les deux. C’est la garde idiomatique pour les valeurs optionnelles sous strictNullChecks.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "any-unknown-never"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Vers quoi Array.isArray rétrécit-il une valeur unknown dans la branche vraie ?",
    "options": [
      "string[]",
      "any[]",
      "unknown[]",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "Array.isArray est une garde intégrée dont la branche vraie raffine la valeur en un type tableau. Comme le type d’élément est inconnu à partir de la seule garde, le tableau résultant est any[].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Pourquoi une propriété discriminante devrait-elle être requise, plutôt qu’optionnelle, sur chaque variante d’une union ?",
    "options": [
      "Les propriétés optionnelles ne peuvent pas du tout être comparées",
      "Un discriminant absent ne donne aucune information fiable sur la variante, ce qui sape le rétrécissement exhaustif",
      "Les discriminants doivent être privés",
      "Des discriminants optionnels transforment l’union en any"
    ],
    "correctIndex": 1,
    "explanation": "Basculer sur ou comparer un discriminant littéral requis identifie exactement une variante par branche. Un discriminant optionnel pourrait être absent, donc les branches ne peuvent pas prouver l’appartenance de la même façon.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "literals"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Comment accède-t-on aux membres statiques d’une classe ?",
    "options": [
      "À travers la fonction constructeur de la classe, et non à travers les instances",
      "Seulement à travers les instances",
      "Exclusivement à travers la chaîne de prototypes",
      "Seulement via des requêtes typeof"
    ],
    "correctIndex": 0,
    "explanation": "Les membres statiques vivent sur l’objet fonction constructeur lui-même. Les instances ne les voient pas par accès aux propriétés, ce qui est une source fréquente de confusion.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Quels arguments un décorateur de paramètre hérité reçoit-il ?",
    "options": [
      "Seulement la valeur du paramètre",
      "L’instance de classe entière",
      "La cible, la clé de propriété et l’indice du paramètre",
      "Aucun argument, les paramètres ne peuvent pas être décorés en TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Les décorateurs de paramètres hérités sont invoqués avec le prototype ou le constructeur de la classe comme cible, le nom du membre comme clé de propriété, et l’indice du paramètre. Ils ne peuvent pas remplacer directement la valeur du paramètre.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "classes"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Avec isolatedModules activé, comment une réexportation uniquement de type doit-elle être écrite ?",
    "options": [
      "Comme une réexportation de valeur ordinaire du nom de type",
      "Il est impossible de réexporter des types",
      "Avec la syntaxe declare module",
      "Avec export type, pour que les transcompileurs mono-fichier sachent qu’il faut l’effacer"
    ],
    "correctIndex": 3,
    "explanation": "Sous isolatedModules, un transcompileur ne peut pas savoir si un nom réexporté est un type ou une valeur. export type le marque explicitement comme effaçable, évitant une réexportation à l’exécution de rien.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules",
      "compiler-options"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Quel JavaScript est émis pour un fichier de déclaration .d.ts lorsqu’il fait partie d’une compilation ?",
    "options": [
      "Aucun, les fichiers de déclaration sont des entrées pour la vérification seulement et ne produisent aucune émission",
      "Une copie des déclarations en JavaScript",
      "Seulement les valeurs const exportées",
      "Le même fichier renommé en .js"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers de déclaration ne contiennent que des instructions au niveau des types sans aucun code à l’exécution à émettre. Ils participent à la vérification et à la sortie de déclarations, mais ne génèrent jamais de JavaScript.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "declaration-emit"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Lorsque des espaces de noms de même nom fusionnent entre fichiers, auxquels des membres un fichier ultérieur peut-il accéder ?",
    "options": [
      "Seulement aux membres exportés, car les membres non exportés restent privés dans leur propre partie de fichier",
      "À tous les membres, y compris ceux non exportés",
      "À aucun membre, la fusion entre fichiers est illégale",
      "Seulement aux membres déclarés sans const"
    ],
    "correctIndex": 0,
    "explanation": "Les parties d’espaces de noms fusionnés partagent la surface exportée dans tout le programme, mais les membres locaux au fichier restent limités au fichier qui les a déclarés. L’export est la frontière de visibilité entre fichiers.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "modules"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Quels champs de tsconfig ne sont pas hérités via extends ?",
    "options": [
      "compilerOptions",
      "Les champs files, include et exclude, qui appartiennent à la configuration qui les nomme",
      "references",
      "strict"
    ],
    "correctIndex": 1,
    "explanation": "extends hérite compilerOptions, mais les champs de sélection de fichiers sont interprétés par rapport à la configuration qui les déclare. La configuration qui s’étend doit indiquer ses propres modèles files et include.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Quelle vérification strictPropertyInitialization, activé par strict, effectue-t-il sur les propriétés de classe ?",
    "options": [
      "Il exige que chaque propriété soit initialisée dans sa déclaration ou son constructeur, ou marquée avec une assertion d’assignation définie",
      "Il interdit les propriétés statiques",
      "Il exige des getters pour toutes les propriétés",
      "Il interdit les propriétés optionnelles"
    ],
    "correctIndex": 0,
    "explanation": "Avec strictPropertyInitialization, une propriété non optionnelle doit recevoir de façon démontrable une valeur pendant la construction. L’assertion ! est l’échappatoire explicite lorsque l’initialisation se produit de façons que le vérificateur ne peut pas voir.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "classes"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Quelle est la limitation définissante des outils de compilation transpile-only pour TypeScript, comparés à tsc ?",
    "options": [
      "Ils vérifient les types plus strictement que tsc",
      "Ils retirent les types sans effectuer de vérification de types, donc les erreurs de type ne font pas échouer la compilation",
      "Ils ne peuvent pas du tout émettre de JavaScript",
      "Ils ne fonctionnent que sur les fichiers de déclaration"
    ],
    "correctIndex": 1,
    "explanation": "Les outils transpile-only convertissent la syntaxe fichier par fichier sans vérification du programme entier. La sortie s’exécute de la même façon, mais les erreurs de type que tsc signalerait sont passées sous silence.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "types"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Avec declaration et stripInternal tous deux activés, que contient le fichier .d.ts émis pour ce module ?\n\n```\n/** @internal */\nexport const hidden = 1;\nexport const shown = 2;\n```",
    "options": [
      "Seulement la déclaration shown ; hidden est retiré du .d.ts",
      "Les deux déclarations inchangées",
      "Seulement la déclaration hidden",
      "Aucune déclaration, l’émission échoue"
    ],
    "correctIndex": 0,
    "explanation": "stripInternal retire les déclarations marquées @internal de la sortie de déclaration tout en laissant l’émission JavaScript intacte. Les consommateurs du .d.ts ne voient donc pas hidden.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "declaration-files"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Avec l’émission de déclarations activée, que se passe-t-il lorsque ceci est compilé ?\n\n```\nclass Hidden { value = 1; }\nexport function make() {\n  return new Hidden();\n}\n```",
    "options": [
      "Il compile et Hidden est exporté automatiquement",
      "Il compile et le type de retour est any dans le .d.ts",
      "Il échoue parce que la déclaration émise référencerait le nom non exporté Hidden",
      "Il échoue à l’exécution lorsque make est appelé"
    ],
    "correctIndex": 2,
    "explanation": "Le type de retour inféré mentionne Hidden, qui n’est pas exporté, donc aucune signature .d.ts valide ne peut être écrite pour make. L’émission de déclarations signale l’erreur de nom privé.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "classes"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nfunction assertNumber(v: unknown): asserts v is number {\n  if (typeof v !== \"number\") throw new Error(\"no\");\n}\nlet x: unknown = 5;\nassertNumber(x);\nconst doubled = x * 2;\n```",
    "options": [
      "C’est une erreur de compilation parce que les assertions ne rétrécissent pas les variables let",
      "Il compile mais x reste unknown, donc la multiplication est une erreur",
      "Il lève une erreur à l’exécution parce que les assertions lèvent toujours une erreur",
      "Il compile parce qu’après l’appel d’assertion x est rétréci en number"
    ],
    "correctIndex": 3,
    "explanation": "Un appel d’assertion réussi rétrécit la référence d’argument pour le code suivant dans le même scope. x est ensuite traité comme number, donc la multiplication passe la vérification.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Ce code compile-t-il, et si oui quelle est la valeur à l’exécution de root.children[0].label ?\n\n```\ntype Tree = { label: string; children: Tree[] };\nconst root: Tree = {\n  label: \"root\",\n  children: [{ label: \"leaf\", children: [] }],\n};\n```",
    "options": [
      "Il compile et la valeur est \"leaf\"",
      "C’est une erreur de compilation parce que Tree ne peut pas se référer à lui-même",
      "Il compile mais le label est undefined",
      "Il provoque une instanciation infinie à la compilation"
    ],
    "correctIndex": 0,
    "explanation": "La propriété children se réfère paresseusement à Tree, donc des arbres finis arbitrairement profonds passent la vérification. Le littéral d’objet imbriqué satisfait la forme et le label de la feuille se lit \"leaf\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "interfaces"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Que se passe-t-il au deuxième push ?\n\n```\nconst tools = [];\ntools.push(1);\ntools.push(true);\n```",
    "options": [
      "Il compile et tools est any[]",
      "Il compile parce que les tableaux évolutifs acceptent tout",
      "C’est une erreur de compilation parce que le type d’élément évolutif est devenu number après le premier push",
      "Il lève une erreur à l’exécution au deuxième push"
    ],
    "correctIndex": 2,
    "explanation": "Un tableau évolutif s’élargit au fur et à mesure que des éléments sont poussés, et chaque push est vérifié contre le type d’élément établi jusque-là. Après le push d’un nombre, pousser un booléen ne convient plus.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "type-annotations"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Quel est le type inféré de r ?\n\n```\nfunction pick(x: string): \"s\";\nfunction pick(x: number): \"n\";\nfunction pick(x: string | number): \"s\" | \"n\" {\n  return typeof x === \"string\" ? \"s\" : \"n\";\n}\nconst r = pick(\"a\");\n```",
    "options": [
      "\"s\" | \"n\"",
      "string | number",
      "never",
      "\"s\""
    ],
    "correctIndex": 3,
    "explanation": "La surcharge de chaîne est essayée en premier et correspond à l’argument chaîne, donc le type du résultat est son retour déclaré \"s\". L’union de la signature d’implémentation n’est pas visible aux appelants.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code compile et s’exécute ?\n\n```\nconst n = \"42\" as number;\nconsole.log(n.toFixed(1));\n```",
    "options": [
      "Il compile parce que as affirme le type, puis lève une erreur à l’exécution parce qu’une chaîne n’a pas de méthode toFixed",
      "C’est une erreur de compilation parce que as entre des types sans rapport est toujours rejeté",
      "Il affiche \"42.0\"",
      "Il affiche 42"
    ],
    "correctIndex": 0,
    "explanation": "L’assertion remplace le vérificateur, donc l’appel passe la vérification bien que la valeur soit en réalité une chaîne à l’exécution. Le TypeError résultant est exactement le danger que portent les assertions de type.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "types"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\ntype Pair = [x: number, y: number];\nconst p: Pair = [1, 2];\nconsole.log(p.x);\n```",
    "options": [
      "Il affiche 1",
      "C’est une erreur de compilation parce que les étiquettes de tuple ne créent pas de propriétés à l’exécution",
      "Il affiche undefined et compile",
      "Il affiche le tuple entier"
    ],
    "correctIndex": 1,
    "explanation": "Les étiquettes n’existent que dans le système de types pour la documentation et les diagnostics. La valeur reste un simple tableau, donc p.x n’est pas un accès à une propriété valide.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "types",
      "type-aliases"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Qu’affiche ce code ?\n\n```\nfunction f(x?: string) {\n  return x;\n}\nconsole.log(f(undefined));\n```",
    "options": [
      "Une chaîne vide",
      "null",
      "Une erreur de compilation est signalée pour l’appel",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Sans exactOptionalPropertyTypes, un paramètre optionnel accepte un argument undefined explicite. La fonction retourne ce undefined, qui est affiché.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Que se passe-t-il lorsque cette déclaration de fonction est compilée ?\n\n```\nfunction f(...args: number[], last: string) {\n  return last;\n}\n```",
    "options": [
      "Il compile et last reçoit le dernier argument",
      "Il compile seulement lorsqu’il est appelé sans arguments rest",
      "C’est une erreur de compilation parce qu’un paramètre rest doit être en dernier",
      "Il rend last optionnel automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "Un paramètre rest consomme tous les arguments restants, donc aucun paramètre ne peut le suivre. La déclaration est rejetée quelle que soit la façon dont la fonction serait appelée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Qu’affiche ce code ?\n\n```\nconst d: { [index: number]: string } = [\"a\", \"b\"];\nconsole.log(d[1]);\n```",
    "options": [
      "\"b\"",
      "undefined",
      "Une erreur de compilation parce que les tableaux ne peuvent pas utiliser de signatures d’indice numériques",
      "Le nombre 1"
    ],
    "correctIndex": 0,
    "explanation": "Les tableaux sont assignables à des types à signature d’indice numérique, et l’indexation donne l’élément à cette position. d[1] est donc la chaîne \"b\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Avec isolatedModules activé, que se passe-t-il lorsque ce fichier est compilé ?\n\n```\nenum Dir { Up, Down }\nconst d = Dir.Up;\n```",
    "options": [
      "Il compile parce que les enums ordinaires émettent des objets à l’exécution",
      "C’est correct, mais un const enum Dir2 { Up } serait rejeté dans la même configuration",
      "Il échoue parce que les enums nécessitent l’émission de déclarations",
      "Il lève une erreur à l’exécution"
    ],
    "correctIndex": 1,
    "explanation": "Les enums ordinaires émettent un véritable objet à l’exécution, donc un transcompileur traitant des fichiers isolés peut les conserver. Les const enums n’ont aucun objet à l’exécution et exigent une intégration, ce qu’interdit isolatedModules.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "modules"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Que se passe-t-il lorsque cette fonction est compilée ?\n\n```\nfunction f(x: \"a\" | \"b\") {\n  if (x === \"a\") return 1;\n  if (x === \"b\") return 2;\n  const check: never = x;\n  return 0;\n}\n```",
    "options": [
      "C’est une erreur de compilation parce que x ne peut pas être assigné à never",
      "Il compile mais retourne toujours 0",
      "Il lève une erreur à l’exécution dans la dernière branche",
      "Il compile parce qu’après les deux cas x est rétréci en never"
    ],
    "correctIndex": 3,
    "explanation": "Le rétrécissement exhaustif retire les deux cas littéraux, laissant never dans le flot restant. Assigner cette valeur never à une constante typée never est légal et prouve l’exhaustivité.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "any-unknown-never"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Dans un fichier .tsx, que se passe-t-il lorsque cette ligne est compilée ?\n\n```\nconst id = <T,>(x: T) => x;\nconst n = id(5);\n```",
    "options": [
      "Elle compile comme une fonction flèche générique et n est number",
      "Elle est analysée comme un élément JSX et échoue",
      "C’est une erreur de compilation parce que les génériques nécessitent une déclaration de fonction",
      "Il compile mais n est unknown"
    ],
    "correctIndex": 0,
    "explanation": "La virgule finale dans <T,> désambiguïse la fonction flèche générique du JSX dans les fichiers .tsx. L’inférence fixe ensuite T à number à partir de l’argument 5.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "function-types"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Que se passe-t-il lorsque cette déclaration est compilée ?\n\n```\nfunction f<T extends string = number>() {\n  return null;\n}\n```",
    "options": [
      "Il compile et T vaut number par défaut lorsqu’il est omis",
      "Il compile et la valeur par défaut est ignorée",
      "C’est une erreur de compilation parce que la valeur par défaut number ne satisfait pas la contrainte string",
      "Il rend T une string à chaque appel"
    ],
    "correctIndex": 2,
    "explanation": "Un argument de type par défaut doit lui-même satisfaire la contrainte, tout comme un argument explicitement fourni. number n’est pas assignable à string, donc la déclaration est rejetée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Quel appel compile ?\n\n```\nclass C { value = 1; }\nfunction make(ctor: typeof C) {\n  return new ctor();\n}\nmake(C);\nmake(new C());\n```",
    "options": [
      "Les deux appels compilent",
      "Aucun appel ne compile",
      "Seul make(new C()) compile",
      "Seul make(C) compile, car le paramètre attend le type constructeur typeof C"
    ],
    "correctIndex": 3,
    "explanation": "typeof C est le type de fonction constructeur, donc la valeur de classe C elle-même est l’argument qui convient. Une instance n’est pas appelable comme type constructeur et est rejetée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "classes"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Quelle description correspond à keyof string[] ?",
    "options": [
      "La signature d’indice number plus les noms de propriétés du tableau comme \"length\", \"push\" et \"map\"",
      "Seulement \"length\"",
      "Seulement les indices numériques",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "keyof inclut les membres hérités, donc les tableaux contribuent les indices number ainsi que les noms de propriétés de Array.prototype. \"length\" seul manquerait la majeure partie de l’ensemble de clés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "types"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Que se passe-t-il lorsque cette assignation est effectuée ?\n\n```\ntype Copy<T> = { [K in keyof T]: T[K] };\ntype C = Copy<{ readonly a?: number }>;\ndeclare const c: C;\nc.a = 2;\n```",
    "options": [
      "Il compile et définit a à 2",
      "Il compile parce que les types mappés écartent readonly",
      "C’est une erreur de compilation parce que le type mappé homomorphe a préservé le modificateur readonly",
      "Il ne produit une erreur que sous exactOptionalPropertyTypes"
    ],
    "correctIndex": 2,
    "explanation": "Mapper sur keyof T est homomorphe, copiant les modificateurs readonly et optionnel depuis le type source. La propriété a reste readonly dans C, donc l’assignation est rejetée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce code est compilé ?\n\n```\ntype O = Omit<{ a: number; b: string; c: boolean }, \"b\">;\nconst o: O = { a: 1, c: true };\nconsole.log(o.c);\n```",
    "options": [
      "C’est une erreur de compilation parce que Omit conserve b requis",
      "Il compile et affiche undefined",
      "Il lève une erreur à l’exécution",
      "Il compile et affiche true"
    ],
    "correctIndex": 3,
    "explanation": "Omit retire la propriété b du type, ne laissant que a et c. Le littéral d’objet correspond à cette forme, et o.c se lit comme le booléen true.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "object-types"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Quel est le type de T ?\n\n```\ntype T = `${\"a\" | \"b\"}-${1 | 2}`;\n```",
    "options": [
      "\"a-1\" | \"a-2\" | \"b-1\" | \"b-2\"",
      "\"a-1\" | \"b-2\"",
      "string",
      "\"a\" | \"b\" | 1 | 2"
    ],
    "correctIndex": 0,
    "explanation": "Chaque interpolation se développe sur son union, produisant le produit cartésien des préfixes et des suffixes. Les quatre combinaisons apparaissent dans l’union littérale résultante.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "unions"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ceci est compilé ?\n\n```\ntype U = { a: string } | { b: number };\ndeclare const u: U;\nconsole.log(u.a);\n```",
    "options": [
      "Il compile et affiche undefined pour la variante b",
      "Il compile parce que a existe sur un membre",
      "C’est une erreur de compilation parce que tous les membres de U n’ont pas la propriété a",
      "Il lève un TypeError seulement lorsque u est la variante b"
    ],
    "correctIndex": 2,
    "explanation": "L’accès aux propriétés sur une union exige que la propriété existe sur chaque membre. Comme la variante b n’a pas de a, l’accès est rejeté tant que u n’est pas rétréci.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "object-types"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Quel type est équivalent à T ?\n\n```\ntype T = ({ a: string } | { b: number }) & { id: number };\n```",
    "options": [
      "{ a: string; b: number; id: number }",
      "{ id: number }",
      "never",
      "{ a: string; id: number } | { b: number; id: number }"
    ],
    "correctIndex": 3,
    "explanation": "L’intersection se distribue sur l’union, associant la propriété partagée id à chaque variante. Le résultat est une union des deux formes d’objets combinées.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "unions"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Un tsconfig de base dans /repo a \"include\": [\"src\"]. Un tsconfig enfant dans /repo/app l’étend et ne déclare aucun include propre. Quels fichiers l’enfant inclut-il par défaut ?",
    "options": [
      "Tous les fichiers sous /repo/app, car include n’est pas hérité via extends",
      "Seulement /repo/src, hérité de la base",
      "L’union des deux dossiers",
      "Aucun fichier, la compilation est vide"
    ],
    "correctIndex": 0,
    "explanation": "Seul compilerOptions est hérité via extends ; files, include et exclude viennent de la configuration qui s’étend. Sans aucun déclaré, la valeur par défaut est tout ce qui se trouve sous le répertoire de la configuration enfant.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Avec le mode strict activé, que se passe-t-il lorsque cette classe est compilée ?\n\n```\nclass C {\n  name: string;\n}\n```",
    "options": [
      "Il compile et name est undefined à l’exécution",
      "Il compile parce que strict autorise les propriétés non initialisées",
      "C’est une erreur de compilation parce que strictPropertyInitialization exige un initialiseur, une assignation dans le constructeur, un marqueur optionnel ou une assertion !",
      "Il ne devient une erreur de compilation que lorsque name est lu"
    ],
    "correctIndex": 2,
    "explanation": "strictPropertyInitialization signale les propriétés qui ne sont jamais démontrablement assignées pendant la construction. Déclarer name: string sans aucun de ces correctifs est une erreur sous strict.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "classes"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Un fichier contient une erreur de type mais une syntaxe valide, et il est compilé avec un outil transpile-only au lieu de tsc. Que se passe-t-il ?",
    "options": [
      "La compilation échoue avec la même erreur que tsc signalerait",
      "Du JavaScript est émis mais l’exécution lève toujours une erreur",
      "Seuls des fichiers de déclaration sont émis",
      "La compilation réussit et émet du JavaScript, car aucune vérification de types n’est effectuée"
    ],
    "correctIndex": 3,
    "explanation": "Les outils transpile-only retirent les types syntaxe par syntaxe sans aucune vérification. Les vraies erreurs de type passent donc silencieusement dans la sortie, contrairement à une compilation tsc qui s’arrêterait et les signalerait.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "types"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Avec rootDir \"src\", outDir \"dist\" et \"declaration\": true, quels fichiers sont produits pour src/a/b.ts ?",
    "options": [
      "dist/a/b.js et dist/a/b.d.ts",
      "dist/b.js et dist/b.d.ts au niveau supérieur",
      "Seulement dist/a/b.d.ts, avec le JavaScript à côté de la source",
      "src/a/b.js à côté de la source"
    ],
    "correctIndex": 0,
    "explanation": "Le compilateur reproduit la structure de dossiers sous rootDir dans outDir pour chaque type de sortie. Le JavaScript et son fichier de déclaration atterrissent donc tous deux dans dist/a/.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "tsconfig"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Quel est le type inféré de v ?\n\n```\nconst vals = [];\nvals.push(\"a\");\nconst v = vals[0];\n```",
    "options": [
      "string[]",
      "any",
      "string",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "Le type de tableau évolutif enregistre string comme type d’élément après le push. Lire le premier élément a donc le type string dans le flot évolué.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "types"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Que se passe-t-il à l’appel toFixed ?\n\n```\nlet s: string | number = \"a\";\ns = 1;\ns.toFixed(1);\n```",
    "options": [
      "C’est une erreur de compilation parce que s est déclaré string | number",
      "Il compile mais lève une erreur parce que s pourrait être une chaîne",
      "Il compile et affiche undefined",
      "Il compile parce que l’assignation a rétréci s en number à ce point du flot"
    ],
    "correctIndex": 3,
    "explanation": "Le rétrécissement par assignation remplace le type de flot de s par number après s = 1. L’appel de méthode est donc vérifié contre number et compile.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "inference"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Quel est le type de retour inféré de make ?\n\n```\nfunction make() {\n  return { mode: \"fast\" } satisfies { mode: string };\n}\n```",
    "options": [
      "{ mode: \"fast\" }",
      "{ mode: string }",
      "unknown",
      "{ mode: string } satisfies { mode: string }"
    ],
    "correctIndex": 0,
    "explanation": "satisfies vérifie le littéral contre la contrainte sans l’élargir, donc le retour inféré conserve le type littéral \"fast\". Une annotation aurait plutôt élargi mode à string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Cette assignation compile-t-elle ?\n\n```\ntype Copy<T> = { [K in keyof T]: T[K] };\ntype C = Copy<{ a?: number }>;\nconst c: C = {};\n```",
    "options": [
      "Non, parce que les types mappés rendent chaque propriété requise",
      "Oui, parce que le type mappé homomorphe a préservé le modificateur optionnel sur a",
      "Non, parce que C est readonly",
      "Oui, mais seulement avec exactOptionalPropertyTypes désactivé pour une autre raison"
    ],
    "correctIndex": 1,
    "explanation": "Les types mappés homomorphes copient l’optionalité depuis la source lors du mappage sur keyof T. La propriété a reste optionnelle dans C, donc l’objet vide est un C valide.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "optional-parameters"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Quel est le type de O ?\n\n```\ntype O = Omit<{ kind: \"a\"; x: number } | { kind: \"b\"; y: number }, \"x\">;\n```",
    "options": [
      "{ kind: \"a\"; x: number } | { kind: \"b\"; y: number }",
      "{ kind: \"a\" | \"b\" }",
      "{ kind: \"a\" }",
      "{ kind: \"a\" } | { kind: \"b\"; y: number }"
    ],
    "correctIndex": 1,
    "explanation": "Omit est Pick<T, Exclude<keyof T, K>> ; keyof de l’union n’est que la clé commune \"kind\", donc Pick produit un seul type d’objet dont kind est \"a\" | \"b\" et les propriétés propres aux variantes sont perdues.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "unions"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Quel est le type de K ?\n\n```\nclass C {\n  a = 1;\n  b = \"x\";\n}\nconst inst = new C();\ntype K = keyof typeof inst;\n```",
    "options": [
      "\"a\"",
      "\"a\" | \"b\"",
      "never",
      "string"
    ],
    "correctIndex": 1,
    "explanation": "typeof inst est le type d’instance de C, dont les propriétés sont a et b. keyof donne donc l’union de ces deux noms de propriétés.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "typeof"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ceci est compilé ?\n\n```\nfunction f(x: string): \"s\";\nfunction f(x: number): \"n\";\nfunction f(x: string | number) {\n  return typeof x === \"string\" ? \"s\" : \"n\";\n}\nconst g: (x: string) => \"s\" = f;\nconst r = g(\"a\");\n```",
    "options": [
      "Il compile et r a le type \"s\"",
      "C’est une erreur de compilation parce que les fonctions surchargées ne peuvent pas être assignées",
      "Il compile et r a le type \"s\" | \"n\"",
      "Il compile mais g n’accepte que des nombres"
    ],
    "correctIndex": 0,
    "explanation": "Une fonction surchargée est assignable à tout type de signature constitutive, car ses signatures visibles incluent celle-là. À travers g, le type du résultat est le retour étroit \"s\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Quel est le type inféré de r ?\n\n```\ntype V = { a?: { b: string } };\ndeclare const v: V | undefined;\nconst r = v?.a?.b;\n```",
    "options": [
      "string",
      "{ b: string }",
      "never",
      "string | undefined"
    ],
    "correctIndex": 3,
    "explanation": "Chaque chaînage optionnel court-circuite vers undefined lorsque son récepteur est nullish, et les types de propriétés incluent déjà undefined. Le type final est donc string | undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "optional-parameters"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ceci est compilé ?\n\n```\nconst cfg = { port: \"80\" } satisfies { port: number };\n```",
    "options": [
      "Il compile et port est la chaîne \"80\"",
      "Il lève une erreur à l’exécution parce que satisfies convertit les valeurs",
      "C’est une erreur de compilation parce que la chaîne port ne satisfait pas la contrainte number",
      "Il compile et élargit port à string | number"
    ],
    "correctIndex": 2,
    "explanation": "satisfies exige que l’expression soit assignable au type de contrainte. Une chaîne \"80\" n’est pas assignable à number, donc la déclaration est rejetée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "types"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Quel est le type de D ?\n\n```\ntype D = {\n  [K in \"a\" | \"b\" as K extends \"a\" ? never : K]: number;\n};\n```",
    "options": [
      "{ b: number }",
      "{ a: number; b: number }",
      "{ a: number }",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "Le remappage de clé vers never supprime entièrement cette propriété, ce qui est l’idiome standard pour filtrer les clés dans un type mappé. Seul b survit, avec son type de valeur number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "conditional-types"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nfunction get<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nget({ x: 1 }, \"y\");\n```",
    "options": [
      "Il compile et retourne undefined",
      "Il compile et retourne 1",
      "Il lève une erreur à l’exécution",
      "C’est une erreur de compilation parce que \"y\" ne satisfait pas K extends keyof T"
    ],
    "correctIndex": 3,
    "explanation": "La contrainte K extends keyof T restreint les arguments de clé aux propriétés réelles du type d’objet. \"y\" n’est pas une clé de { x: number }, donc l’appel est rejeté.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "keyof"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ceci est compilé ?\n\n```\nclass A {\n  #secret = 1;\n  static isA(v: unknown): v is A {\n    return #secret in v;\n  }\n}\n```",
    "options": [
      "C’est une erreur de syntaxe parce que #secret ne peut pas apparaître dans une expression in",
      "Seules les instances créées dans un autre fichier peuvent passer",
      "Il compile et isA est une vraie vérification de marque pour les instances de A",
      "Il retourne toujours false parce que les champs privés sont effacés"
    ],
    "correctIndex": 2,
    "explanation": "Dans le corps de la classe, #secret in v teste la marque du champ privé, que seules les vraies instances de A portent. Le prédicat rétrécit donc de façon fiable vers A.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "type-guards"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ceci est compilé ?\n\n```\nclass A { protected x = 1; }\nclass B extends A {\n  read(other: B) { return other.x; }\n}\n```",
    "options": [
      "Il compile parce que other est typé comme la sous-classe B",
      "C’est une erreur parce que les membres protected ne peuvent pas être lus à travers des paramètres",
      "Il compile seulement si other est any",
      "Il lève une erreur à l’exécution lorsque read est appelé"
    ],
    "correctIndex": 0,
    "explanation": "L’accès protected à travers une référence typée comme la sous-classe accédante (ou un sous-type de celle-ci) est autorisé. Typer le paramètre comme B satisfait cette règle, contrairement à un paramètre typé comme la base.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Qu’affiche ce code ?\n\n```\nclass C {\n  static count = 0;\n  static {\n    C.count = 5;\n  }\n}\nconsole.log(C.count);\n```",
    "options": [
      "0",
      "undefined",
      "Une erreur de compilation parce que les blocs statiques ne peuvent pas assigner les statiques",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "Un bloc d’initialisation statique s’exécute une fois lorsque la classe est définie, après les initialiseurs de champs statiques. Il assigne 5 à count avant que la classe soit utilisable.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "types"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Que permet cette augmentation ?\n\n```\n// in a module file\ndeclare module \"legacy-lib\" {\n  interface Options { strict: boolean }\n}\n```",
    "options": [
      "Il remplace l’implémentation de legacy-lib",
      "Il crée un module à l’exécution nommé legacy-lib",
      "Il ajoute une interface Options aux typages existants du module legacy-lib pour les importateurs",
      "Il rend Options globale"
    ],
    "correctIndex": 2,
    "explanation": "Un bloc declare module dans un fichier de module augmente le module existant nommé en fusionnant de nouvelles déclarations dans ses typages. Les importateurs peuvent alors utiliser Options depuis legacy-lib.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Le tsconfig racine liste des références vers ./app en premier et ./core en second, et ./app dépend de ./core. Avec tsc --build, quel projet est compilé en premier ?",
    "options": [
      "./app, parce qu’il est listé en premier",
      "./core, parce que les dépendances sont compilées avant leurs dépendants indépendamment de l’ordre de listage",
      "Les deux démarrent ensemble sans ordre",
      "Aucun, les références sont seulement indicatives"
    ],
    "correctIndex": 1,
    "explanation": "Le mode de compilation parcourt le graphe de références topologiquement, donc core est compilé avant l’app qui en dépend. L’ordre de listage dans le tableau references ne remplace pas l’ordre des dépendances.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Quel est le type de msg dans la branche if ?\n\n```\nfunction f() {\n  try {\n    throw new Error(\"x\");\n  } catch (e) {\n    if (e instanceof Error) {\n      const msg = e.message;\n      return msg;\n    }\n  }\n}\n```",
    "options": [
      "unknown",
      "any",
      "never",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "Sous strict, la variable catch est unknown, et instanceof Error la rétrécit en Error dans la branche. La propriété message sur Error est une string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "strict-mode"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Ce code compile-t-il, et quelle clé l’objet possède-t-il ?\n\n```\nconst KEY = Symbol(\"k\");\ntype Obj = { [KEY]: string };\nconst o: Obj = { [KEY]: \"v\" };\n```",
    "options": [
      "Il compile et o a le symbole KEY comme clé",
      "C’est une erreur de compilation parce que les clés calculées nécessitent des littéraux de chaînes",
      "Il compile mais la clé devient la chaîne \"k\"",
      "Il compile seulement si KEY est typé comme string"
    ],
    "correctIndex": 0,
    "explanation": "Un const initialisé avec Symbol() reçoit le type unique symbol, autorisé comme clé de propriété calculée dans un type. Le littéral d’objet utilise cette même valeur de symbole comme sa clé à l’exécution.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "index-signatures"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Avec strictFunctionTypes activé, que se passe-t-il lorsque ceci est compilé ?\n\n```\ntype Handler = (e: Event) => void;\nconst h: Handler = (e: MouseEvent) => {};\n```",
    "options": [
      "Il compile parce que MouseEvent étend Event",
      "Il compile parce que les paramètres de fonction sont bivariants partout",
      "C’est une erreur de compilation parce qu’un gestionnaire requérant MouseEvent ne peut pas accepter en sécurité tout Event",
      "Il lève une erreur à l’exécution lorsqu’il est appelé avec un Event simple"
    ],
    "correctIndex": 2,
    "explanation": "La contravariance exige que le type du paramètre source accepte tout ce que la cible peut passer. Un gestionnaire limité à MouseEvent ne peut pas accepter des Event arbitraires, donc l’assignation est rejetée.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "strict-mode"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Que se passe-t-il au push ?\n\n```\ntype T = [string, ...number[]];\nconst t: T = [\"a\", 1, 2];\nt.push(\"x\");\n```",
    "options": [
      "C’est une erreur de compilation parce que la queue doit rester des nombres",
      "Il compile et t devient un tuple plus long à l’exécution",
      "Il lève une erreur immédiatement à l’exécution",
      "Il compile mais modifie le premier élément"
    ],
    "correctIndex": 1,
    "explanation": "Le push sur un tuple accepte l’union des types d’éléments, et string est ici le type d’élément de tête. L’appel passe donc la vérification et ajoute \"x\" à l’exécution.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "types"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ceci est compilé ?\n\n```\nlet handler!: () => void;\nhandler = () => {};\nhandler();\n```",
    "options": [
      "C’est une erreur de compilation parce que ! n’est que pour les propriétés de classe",
      "Il compile parce que l’assertion d’assignation définie promet que handler est assigné avant utilisation",
      "Il compile mais handler est undefined et l’appel lève une erreur",
      "Il exige que strictPropertyInitialization soit désactivé"
    ],
    "correctIndex": 1,
    "explanation": "L’assertion d’assignation définie sur la déclaration dit à l’analyse d’assignation définie que handler sera défini avant les lectures. L’appel est alors accepté par le vérificateur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "strict-mode"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Qu’affiche ce code ?\n\n```\nclass C {\n  static value = 10;\n  static {\n    C.value = C.value + 1;\n  }\n}\nconsole.log(C.value);\n```",
    "options": [
      "10",
      "NaN",
      "undefined",
      "11"
    ],
    "correctIndex": 3,
    "explanation": "Les initialiseurs de champs statiques s’exécutent dans l’ordre, puis le bloc statique incrémente la valeur déjà initialisée. Le résultat affiché est donc 11.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Que se passe-t-il à la dernière ligne ?\n\n```\nfunction f(x: string): string;\nfunction f(x: string, y: number): string;\nfunction f(x: string, y?: number) {\n  return x;\n}\nf(\"a\", 1, 2);\n```",
    "options": [
      "Il compile à travers la signature d’implémentation",
      "Il lève une erreur à l’exécution pour trop d’arguments",
      "C’est une erreur de compilation parce qu’aucune surcharge n’accepte trois arguments",
      "Il compile et ignore l’argument supplémentaire"
    ],
    "correctIndex": 2,
    "explanation": "Les appelants sont vérifiés contre les signatures de surcharge seulement, dont aucune n’accepte trois arguments. La signature d’implémentation est invisible aux sites d’appel, donc l’appel est une erreur.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Quel est le type de P ?\n\n```\nconst cfg = { port: 80 } satisfies { port: number };\ntype P = (typeof cfg)[\"port\"];\n```",
    "options": [
      "number",
      "80 | number",
      "never",
      "80"
    ],
    "correctIndex": 3,
    "explanation": "satisfies préserve le type littéral inféré de l’objet, donc port conserve le type littéral 80. Indexer typeof cfg par \"port\" donne donc 80, et non le number élargi.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "typeof"
    ]
  }
];

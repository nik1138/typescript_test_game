// TypeScript questions (fr), from the standalone question bank.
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
    "question": "Qu’est-ce qu’un paramètre de reste collecte ?",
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
    "question": "Quel est le type inféré de x dans ce code ?\nconst x = 42;",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\nlet y = \"hello\";\ny = 5;",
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
    "question": "Quel est le type de retour inféré de add ?\nfunction add(a: number, b: number) {\n  return a + b;\n}",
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
    "question": "Ce code compile-t-il ?\ninterface Person {\n  name: string;\n  age?: number;\n}\nconst p: Person = { name: \"Ada\" };",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\ntype ID = string | number;\nconst id: ID = true;",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\nconst t: [string, number] = [\"a\", 1];\nt[0] = 2;",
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
    "question": "Quelle est la valeur runtime de c ?\nenum Color { Red, Green }\nconst c: Color = Color.Green;",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\nlet value: unknown = \"text\";\nvalue.toUpperCase();",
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
    "question": "Quel est le type de retour inféré de fail ?\nfunction fail(): never {\n  throw new Error(\"stop\");\n}",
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
    "question": "Quel type est inféré pour f ?\nconst f: (n: number) => string = (n) => n.toFixed(1);",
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
    "question": "Quel est le type de title à l’intérieur de greet ?\nfunction greet(name: string, title?: string) {\n  return title + \" \" + name;\n}",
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
    "question": "Quelle valeur sum retourne-t-elle ?\nfunction sum(...nums: number[]) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nsum(1, 2, 3);",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nfunction pick(x: string): string;\nfunction pick(x: number): number;\nfunction pick(x: any) { return x; }\npick(true);",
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
    "question": "Quel est le type inféré de n ?\nfunction identity<T>(value: T): T {\n  return value;\n}\nconst n = identity(5);",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\nfunction len<T extends { length: number }>(x: T) {\n  return x.length;\n}\nlen(3);",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\ntype A = { id: number };\ntype B = A & { name: string };\nconst b: B = { id: 1 };",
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
    "question": "Quel est le type inféré de K ?\nconst obj = { kind: \"circle\" as const, r: 2 };\ntype K = typeof obj.kind;",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\ntype Keys = keyof { a: number; b: string };\nconst k: Keys = \"c\";",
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
    "question": "Quel est le type inféré de config ?\nconst config = { url: \"/\" } satisfies { url: string };",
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
    "question": "Quel est le type de x à l’intérieur de la branche if ?\nfunction isString(x: unknown): x is string {\n  return typeof x === \"string\";\n}\nif (isString(value)) { value.toUpperCase(); }",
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
    "question": "Quelle propriété permet le rétrécissement dans ce code ?\ntype Shape =\n  { kind: \"circle\"; r: number } |\n  { kind: \"square\"; s: number };\nfunction area(sh: Shape) {\n  if (sh.kind === \"circle\") return sh.r;\n  return sh.s;\n}",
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
    "question": "Quel est le type de x après la vérification typeof ?\ntype NumOrStr = number | string;\nfunction f(x: NumOrStr) {\n  if (typeof x === \"number\") return x.toFixed(1);\n  return x;\n}",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\ntype Read = Readonly<{ a: number }>;\nconst r: Read = { a: 1 };\nr.a = 2;",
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
    "question": "Que se passe-t-il avec strictNullChecks activé ?\ntype Maybe = string | undefined;\nfunction f(x: Maybe) {\n  return x.length;\n}",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\ntype Pair<T> = { first: T; second: T };\nconst p: Pair<string> = { first: \"a\", second: 1 };",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\ntype Flags = \"on\" | \"off\";\nfunction set(f: Flags) {}\nset(\"maybe\");",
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
    "question": "Quelle est la valeur de scores.b ?\nconst scores: { [key: string]: number } = { a: 1 };\nscores.b = 2;",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nclass C {\n  private x = 1;\n}\nnew C().x;",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nabstract class Shape {\n  abstract area(): number;\n}\nnew Shape();",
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
    "question": "Quel est le type inféré de R ?\ntype Result<T> = T extends string ? \"text\" : \"other\";\ntype R = Result<number>;",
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
    "question": "Quelle valeur f retourne-t-elle ?\nfunction f(x: number = 0) {\n  return x;\n}\nf();",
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
    "question": "Quel est le type inféré de T ?\nconst arr = [1, \"two\"] as const;\ntype T = (typeof arr)[1];",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\ninterface Box<T> { value: T }\nconst b: Box<number> = { value: \"x\" };",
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
    "question": "Que signale le compilateur pour ce code ?\nlet a: any = 5;\na.foo.bar;",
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
    "question": "Quelle valeur f(1, 2, 3) retourne-t-elle ?\ntype Fn = (...args: number[]) => number;\nconst f: Fn = (...args) => args.length;\nf(1, 2, 3);",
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
    "question": "Quel est le type inféré de r ?\nfunction f(x: string): number;\nfunction f(x: number): string;\nfunction f(x: any) { return x; }\nconst r = f(1);",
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
    "question": "Quelle est la valeur de s.size ?\nconst s = new Set([1, 2, 2]);\ns.size;",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\nenum E { A = \"a\", B = \"b\" }\nconst v: E = \"a\";",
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
    "question": "Quel est le type inféré de m.x ?\ntype M = { [K in \"x\" | \"y\"]?: number };\nconst m: M = {};",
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
    "question": "Quel énoncé sur ce code est vrai ?\nfunction assertString(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new Error(\"bad\");\n}\nlet v: unknown = \"ok\";\nassertString(v);\nv.toUpperCase();",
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
    "question": "Cette déclaration compile-t-elle ?\ntype Json = string | number | { [key: string]: Json };\nconst j: Json = { a: 1 };",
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
    "question": "Quel est le type inféré de v ?\nfunction g<T>(arr: T[]): T {\n  return arr[0];\n}\nconst v = g([1, 2]);",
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
    "question": "Quel est le type inféré de V ?\nconst o = { a: 1, b: \"x\" };\ntype V = (typeof o)[keyof typeof o];",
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
    "question": "Quel est le type inféré de m ?\nlet n: number | null = null;\nn = 1;\nconst m = n!;",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\ninterface A { x: number }\ninterface B { y: string }\nconst c: A & B = { x: 1 };",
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
    "question": "Quelle valeur cbf retourne-t-il ?\nfunction cbf(cb: (n: number) => number) {\n  return cb(2);\n}\ncbf((n) => n * 3);",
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
    "question": "Que se passe-t-il à l’exécution ?\nconst obj: Record<string, number> = { a: 1 };\nobj.b.toFixed(1);",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\nlet x = \"a\" as const;\nx = \"b\";",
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
    "question": "Que retourne o.f() ?\nfunction f(this: { n: number }) {\n  return this.n;\n}\nconst o = { n: 3, f };\no.f();",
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
    "question": "Quel est le type inféré de S ?\ntype S = Exclude<\"a\" | \"b\" | \"c\", \"b\">;",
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
    "question": "Qu’est-ce qu’un callback passé à Array.map reçoit pour chaque élément ?",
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
    "question": "Quel est le type inféré de v ?\nfunction first<T extends { length: number }>(x: T) {\n  return x.length;\n}\nconst v = first([1, 2]);",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nfunction f(this: { n: number }) {\n  return this.n;\n}\nf();",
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
    "question": "Quelle est la valeur de result ?\nconst nums = [1, 2, 3];\nconst result = nums.filter((n) => n > 1).length;",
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
    "question": "Quel est le type inféré de y ?\ntype Point = { x: number; y?: number };\nconst p: Point = { x: 1 };\nconst y = p.y?.toFixed(1);",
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
    "question": "Quel est le type inféré de value ?\nconst dict: { [key: string]: number | undefined } = {};\nconst value = dict.missing;",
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
    "question": "Quels membres ro a-t-il ?\ntype M<T> = { readonly [K in keyof T]?: T[K] };\ntype ro = M<{ a: number }>;",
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
    "question": "Quel est le type de P ?\ntype Base = { a: number; b?: string };\ntype P = Required<Base>;",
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
    "question": "Quel est le type inféré de T ?\ntype E<T> = T extends string | number ? T : never;\ntype T = E<boolean>;",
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
    "question": "Quel est le type inféré de U ?\ntype U = Uppercase<\"on\" | \"off\">;",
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
    "question": "Quel est le type inféré de K ?\ntype K = keyof { [key: string]: number };",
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
    "question": "Quel est le type inféré de T ?\nconst cfg = { retries: 3, mode: \"fast\" as const };\ntype T = typeof cfg;",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nconst c = { port: 80, host: \"localhost\" } satisfies { port: number };\nc.port = \"80\";",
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
    "question": "Quel est le type de x dans le retour final ?\nfunction f(x: string | number | boolean) {\n  if (typeof x === \"string\" || typeof x === \"number\") return x;\n  return x;\n}",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\nfunction isArr(x: unknown): x is number[] {\n  return Array.isArray(x) && x.every((n) => typeof n === \"number\");\n}\nlet v: unknown = [\"a\"];\nif (isArr(v)) v[0].toFixed(1);",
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
    "question": "Quel est le type de sh dans la branche par défaut ?\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number };\nfunction f(sh: Shape) {\n  switch (sh.kind) {\n    case \"circle\": return sh.r;\n    case \"square\": return sh.s;\n    default: return sh;\n  }\n}",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nclass A {\n  protected x = 1;\n}\nconst a = new A();\na.x;",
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
    "question": "Que se passe-t-il lorsque run est appelé ?\nabstract class Base {\n  abstract run(): void;\n  log() { console.log(\"ok\"); }\n}\nclass Impl extends Base {\n  run() { this.log(); }\n}\nnew Impl().run();",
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
    "question": "Qu’est-ce qui est exporté depuis ce module ?\nexport const a = 1;\nconst b = 2;\nexport default a;",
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
    "question": "Qu’autorise cette déclaration ?\ndeclare module \"legacy-lib\" {\n  export function run(): void;\n}",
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
    "question": "Que vaut o.value ?\nnamespace Utils {\n  export const value = 2;\n}\nconst o = { value: Utils.value };",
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
    "question": "Que se passe-t-il avec cette configuration ?\nconst x: number = 1;\n{\n  \"compilerOptions\": { \"strict\": true },\n  \"include\": [\"app.ts\"]\n}",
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
    "question": "Que se passe-t-il lorsque strict vaut true ?\nclass C {\n  x: number;\n}",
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
    "question": "Que signale noUnusedLocals ici ?\nconst used = 1;\nconst unused = 2;\nconsole.log(used);",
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
    "question": "Qu’est-ce qui est émis pour ce fichier lorsque emitDeclarationOnly vaut true ?\nexport const n = 1;",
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
    "question": "Quel réglage de projet est requis pour les builds référencés ?\nexport const build = true;\n{\n  \"compilerOptions\": { \"composite\": true }\n}",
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
    "question": "Quelle commande construit cette configuration de manière incrémentale ?\nexport const ready = true;\n{\n  \"files\": [],\n  \"references\": [{ \"path\": \"./app\" }]\n}",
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
    "question": "Quel est le type inféré de n ?\nfunction assertString(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new Error(\"bad\");\n}\nlet v: unknown = \"ok\";\nassertString(v);\nconst n = v.length;",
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
    "question": "Quel est le type inféré de node ?\ntype Node = { value: number; next?: Node };\nconst node: Node = { value: 1, next: { value: 2 } };",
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
    "question": "Qu’est-ce qui est inféré pour pair ?\nfunction makePair<T>(a: T, b: T): [T, T] {\n  return [a, b];\n}\nconst pair = makePair(1, 2);",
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
    "question": "Quel est le type contextuel de n ?\nfunction run(cb: (n: number) => string) {}\nrun((n) => n.toFixed(1));",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\ntype A = { kind: \"a\"; x: number };\ntype B = { kind: \"b\"; y: number };\nconst c: A & B = { kind: \"a\", x: 1, y: 2 };",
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
    "question": "Quel est le type inféré de v ?\nlet v = { status: \"ok\" };\nv.status = \"error\";",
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
    "question": "Quelle est la valeur de x ?\nenum E { A = 1, B = A + 2 }\nconst x: E = E.B;",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\nfunction exhaustive(x: \"a\" | \"b\"): never {\n  if (x === \"a\") throw new Error(\"a\");\n  if (x === \"b\") throw new Error(\"b\");\n}\nexhaustive(\"a\");",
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
    "question": "Quel est le type inféré de handler ?\ntype Handler = { (n: number): string };\nconst handler: Handler = (n) => n.toFixed(0);",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\nfunction f(a?: number, b: number) {\n  return a + b;\n}",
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
    "question": "Quel est le type inféré de r ?\nfunction f(...rest: [string, number]) {\n  return rest;\n}\nconst r = f(\"a\", 1);",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nfunction f(x: string): number;\nfunction f(x: number): string;\nfunction f(x: string | number): string | number {\n  return typeof x === \"string\" ? x.length : String(x);\n}\nconst r = f(true);",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\ntype P = { x: number };\nconst p: P = { x: 1, y: 2 };",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\nconst d: { [key: string]: number } = { a: 1 };\nd.b = \"2\";",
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
    "question": "Quel est le type inféré de R ?\ntype R = Readonly<Pick<{ a: number; b: string }, \"a\">>;",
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
    "question": "Quel est le type inféré de M ?\ntype M = { [K in \"a\" | \"b\"]: K };",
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
    "question": "Quel est le type inféré de U ?\ntype Unwrap<T> = T extends Array<infer E> ? E : T;\ntype U = Unwrap<string[]>;",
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
    "question": "Quel est le type inféré de P ?\ntype P = Capitalize<\"click\" | \"hover\">;",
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
    "question": "Quel est le type inféré de c ?\nconst c = { a: 1, b: \"x\" } satisfies Record<string, number | string>;",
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
    "question": "Quel est le type de x après la vérification ?\nfunction f(x: string | null) {\n  if (!x) return;\n  return x.length;\n}",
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
    "question": "Que se passe-t-il lorsque ce code est compilé ?\nfunction isDate(x: unknown): x is Date {\n  return x instanceof Date;\n}\nlet v: unknown = new Date();\nif (isDate(v)) v.toISOString();",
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
    "question": "Quel est le type inféré de r ?\ntype Msg = { type: \"text\"; body: string } | { type: \"image\"; url: string };\nfunction f(m: Msg) {\n  if (m.type === \"image\") return m.url;\n  return m.body;\n}\nconst r = f({ type: \"text\", body: \"hi\" });",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nconst obj = {\n  n: 1,\n  get(this: { n: number }) { return this.n; }\n};\nconst get = obj.get;\nget();",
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
    "question": "Quelle est la valeur de total ?\nfunction apply(cb: (n: number) => number) {\n  return cb(3);\n}\nconst total = apply((n) => n * n) + apply((n) => n + 1);",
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
    "question": "Qu’est-ce qu’un décorateur dans TypeScript ?",
    "options": [
      "Un alias de type uniquement pour une interface",
      "Un drapeau du compilateur qui désactive la vérification",
      "Une bibliothèque d’assertions runtime",
      "Une fonction appliquée à une classe ou un membre pour l’observer, le modifier ou le remplacer"
    ],
    "correctIndex": 3,
    "explanation": "Les décorateurs sont des expressions invoquées pour les classes, méthodes, accesseurs, champs ou paramètres. Ils s’exécutent lorsque la déclaration est évaluée, pas lorsqu’une instance est créée.",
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
    "question": "Comment fonctionne le typage contextuel ?",
    "options": [
      "Inférer un type de paramètre à partir du type de fonction attendu au site d’appel",
      "Inférer un type de variable uniquement à partir de son propre initialisateur",
      "Convertir chaque littéral en son primitif le plus large",
      "Décider la résolution de modules à partir des noms de fichiers"
    ],
    "correctIndex": 0,
    "explanation": "Lorsqu’une expression de fonction est assignée à une cible typée, ses paramètres prennent leurs types depuis cette cible. C’est pourquoi les paramètres de callbacks n’ont souvent pas besoin d’annotation.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "function-types"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Quel est le type inféré de p.name ?\nclass P {\n  constructor(public name: string) {}\n}\nconst p = new P(\"Ada\");\np.name;",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nclass C {\n  readonly id = 1;\n}\nconst c = new C();\nc.id = 2;",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nclass A {\n  private secret = 1;\n}\nconst a = new A();\na.secret;",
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
    "question": "Que retourne log() ?\nclass A {\n  protected value = 7;\n}\nclass B extends A {\n  log() { return this.value; }\n}\nconsole.log(new B().log());",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nclass A {\n  #count = 3;\n  get() { return this.#count; }\n}\nnew A().get();",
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
    "question": "Que se passe-t-il lorsque ce fichier est compilé ?\nabstract class Shape {\n  abstract area(): number;\n}\nconst s = new Shape();",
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
    "question": "Qu’affiche ce code ?\nabstract class Base {\n  abstract run(): number;\n  log() { return this.run(); }\n}\nclass Impl extends Base {\n  run() { return 5; }\n}\nconsole.log(new Impl().log());",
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
    "question": "Que journalise ce code ?\nfunction mark(target: Function) { console.log(\"decorated\"); }\n@mark\nclass A {}\nnew A();",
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
    "question": "Quel changement tsconfig permet à cet extrait de compiler ?\nfunction sealed(target: Function) { return target; }\n@sealed\nclass A {}",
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
    "question": "Quelle est la valeur de n à l’exécution ?\n// a.ts\nexport const n = 2;\n// b.ts\nimport { n } from \"./a\";\nconsole.log(n);",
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
    "question": "Quelle est la valeur de answer ?\n// a.ts\nexport default 42;\n// b.ts\nimport result from \"./a\";\nconst answer = result;",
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
    "question": "Que se passe-t-il dans b.ts ?\n// a.ts\nexport const one = 1;\n// b.ts\nimport { two } from \"./a\";\nconsole.log(two);",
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
    "question": "Quel est le type inféré de value ?\ndeclare module \"legacy\" {\n  export function run(): number;\n}\nimport { run } from \"legacy\";\nconst value = run();",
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
    "question": "Qu’autorise cette déclaration ?\ndeclare const VERSION: string;\nconsole.log(VERSION.toUpperCase());",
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
    "question": "Qu’affiche ceci ?\nnamespace Utils {\n  export const double = (n: number) => n * 2;\n}\nconsole.log(Utils.double(3));",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nnamespace Utils {\n  const secret = 1;\n  export const get = () => secret;\n}\nUtils.secret;",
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
    "question": "Avec compilerOptions.strict défini à true, que se passe-t-il ici ?\nlet count: number = null;\nconsole.log(count);",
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
    "question": "Une configuration enfant étend une base avec strict défini à true. Que se passe-t-il ici ?\nfunction identity(x) {\n  return x;\n}\nidentity(1);",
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
    "question": "Avec noImplicitAny activé, quelle ligne est une erreur ?\nfunction first(x) {\n  return x[0];\n}\nfirst([1]);",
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
    "question": "Avec target défini à ES5, quel est le JavaScript émis pour cette ligne ?\nconst answer: number = 42;",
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
    "question": "Avec noEmit défini à true, que se passe-t-il lors de la compilation de ce fichier ?\nexport const port = 8080;",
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
    "question": "Avec lib défini uniquement à ES2020, que se passe-t-il ici ?\nconst el = document.querySelector(\"p\");",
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
    "question": "Avec declaration défini à true, quel corps .d.ts est émis ?\nexport function greet(name: string): string {\n  return \"hi \" + name;\n}",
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
    "question": "Avec emitDeclarationOnly et declaration tous deux à true, qu’est-ce qui est produit ?\nexport const n: number = 1;",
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
    "question": "Avec composite défini à true, quelle erreur peut survenir si ce fichier n’est pas couvert par include ?\nexport const value = 1;",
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
    "question": "Le tsconfig racine référence un projet composite dans ./core. Que fait tsc --build ?\nimport { helper } from \"./core\";\nhelper();",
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
    "question": "Avec incremental défini à true, quel artefact supplémentaire apparaît après un build ?\nexport const ready = true;",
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
    "question": "Que fait l’exécution de tsc --watch avec ce fichier ?\nexport const value = 1;",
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
    "question": "Quel est le type de x à la dernière ligne ?\nfunction assertString(v: unknown): asserts v is string {\n  if (typeof v !== \"string\") throw new Error(\"bad\");\n}\nlet x: unknown = \"ok\";\nassertString(x);\nx.toUpperCase();",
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
    "question": "Quelle erreur est signalée à la dernière ligne ?\nfunction assertString(v: unknown): asserts v is string {\n  if (typeof v !== \"string\") throw new Error(\"bad\");\n}\nconst check = assertString;\nlet value: unknown = \"ok\";\ncheck(value);",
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
    "question": "Quel est le type inféré de first.value ?\ntype Node = { value: number; next: Node | null };\nconst first: Node = { value: 1, next: { value: 2, next: null } };\nfirst.value;",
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
    "question": "Quelle valeur satisfait Json ?\ntype Json = string | number | boolean | null | Json[] | { [key: string]: Json };",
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
    "question": "Quel est le type inféré de tuple ?\nconst tuple = [1, \"a\"];",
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
    "question": "Quel est le type de x à la dernière ligne ?\nfunction f(x: string | number) {\n  if (typeof x === \"string\") return x.length;\n  return x;\n}",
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
    "question": "Quel est le type de K ?\nconst config = { host: \"localhost\", port: 80 };\ntype K = keyof typeof config;",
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
    "question": "Quel est le type inféré de copy ?\nconst original = { id: 1 };\nconst copy: typeof original = { id: 2 };",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nconst settings = { port: 80, host: \"localhost\" } satisfies { port: number };\nsettings.port = \"80\";",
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
    "question": "Quel est le type de Result ?\ntype E<T> = T extends string ? \"yes\" : \"no\";\ntype Result = E<\"a\" | 1>;",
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
    "question": "Quel est le type de Optional ?\ntype Optional<T> = { [K in keyof T]?: T[K] };\ntype Optional = Optional<{ a: number; b: string }>;",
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
    "question": "Quel est le type de Picked ?\ntype Picked = Pick<{ a: number; b: string; c: boolean }, \"a\" | \"c\">;",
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
    "question": "Quel est le type inféré de result ?\nfunction identity<T>(value: T): T {\n  return value;\n}\nconst result = identity(\"hi\");",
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
    "question": "Que se passe-t-il à la dernière ligne ?\nfunction f(x: string): string;\nfunction f(x: number): number;\nfunction f(x: string | number) { return x; }\nf(true);",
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
    "question": "Quel est le type inféré de y ?\nfunction f(x: number, y?: number) {\n  return y;\n}\nconst y = f(1);",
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
    "question": "Quel est le type inféré de total ?\nfunction sum(...nums: number[]) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconst total = sum(1, 2, 3);",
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
    "question": "Qu’affiche ce code ?\nenum Color { Red, Green }\nconsole.log(Color.Green);",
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
    "question": "Quel est le type de dir ?\nconst dir = \"left\" as const;",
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
    "question": "Qu’est-ce qui est vrai concernant x à la dernière ligne ?\nfunction fail(): never {\n  throw new Error(\"stop\");\n}\nconst x = fail();",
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
    "question": "Quel est le type inféré de l’expression retournée ?\nfunction f(value: unknown) {\n  if (typeof value === \"number\") {\n    return value.toFixed(2);\n  }\n}",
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
    "question": "Quel est le type de shape à la dernière ligne ?\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number };\nfunction f(shape: Shape) {\n  if (shape.kind === \"circle\") return shape.r;\n  return shape;\n}",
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
    "question": "Que se passe-t-il à la dernière ligne ?\ninterface Config {\n  readonly port: number;\n}\nconst c: Config = { port: 80 };\nc.port = 90;",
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
  }
];

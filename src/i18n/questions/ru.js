// Translated from i18n/en.js (standalone TypeScript question bank).
// type, topics and docUrl metadata are identical across locales; the official
// TypeScript handbook is English-only, so docUrl is not localized.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Что такое аннотация типа в TypeScript?",
    "options": [
      "Проверка во время выполнения, генерируемая в скомпилированном JavaScript",
      "Специальное ключевое слово, которое переименовывает переменную",
      "Комментарий, игнорируемый TypeScript при проверке",
      "Явно указанный тип, записываемый после двоеточия в объявлении"
    ],
    "correctIndex": 3,
    "explanation": "Аннотация типа записывается с двоеточием, например let count: number, и сообщает проверяющему предполагаемый тип объявления. Аннотации стираются из скомпилированного JavaScript.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "types"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Какой примитивный тип представляет текстовые значения, такие как \"hello\"?",
    "options": [
      "boolean",
      "string",
      "symbol",
      "number"
    ],
    "correctIndex": 1,
    "explanation": "Примитивный тип string охватывает текстовые значения — и записанные в кавычках, и полученные из шаблонных выражений.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Что означает вывод типов (type inference) в TypeScript?",
    "options": [
      "Типы проверяются только во время выполнения программы",
      "Каждое объявление должно включать аннотацию типа",
      "Компилятор выводит тип без явной аннотации",
      "Компилятор преобразует все значения в any"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript выводит типы из инициализаторов, значений по умолчанию и контекста, когда аннотация отсутствует. Явные аннотации по-прежнему полезны для ясности и контрактов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Какое ключевое слово объявляет повторно используемый псевдоним (alias) для типа?",
    "options": [
      "type",
      "declare",
      "interface",
      "enum"
    ],
    "correctIndex": 0,
    "explanation": "Ключевое слово type создаёт имя для любого выражения типа, включая примитивы, объединения, кортежи и формы объектов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Что в основном описывает интерфейс?",
    "options": [
      "Форму объекта, включая его члены",
      "Порядок выполнения кода",
      "Содержимое скомпилированного файла JavaScript",
      "Адрес объекта в памяти"
    ],
    "correctIndex": 0,
    "explanation": "Интерфейс объявляет члены и сигнатуры методов, которые должно иметь значение. TypeScript использует структурную типизацию, чтобы решить, удовлетворяет ли значение интерфейсу.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Что такое объединённый тип (union type)?",
    "options": [
      "Тип, который всегда выводится как any",
      "Тип, который требует одновременно все перечисленные типы",
      "Тип, значение которого может быть одним из нескольких перечисленных типов",
      "Тип, который может хранить только значения объектов"
    ],
    "correctIndex": 2,
    "explanation": "Объединение, записанное с вертикальной чертой, позволяет значению принадлежать к любому из перечисленных типов. Обычно требуется сужение (narrowing), прежде чем использовать члены, специфичные для одной ветви.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Что такое пересечение типов (intersection type)?",
    "options": [
      "Тип, который выбирает один из нескольких типов",
      "Тип, который удаляет все свойства из объекта",
      "Тип, которому никогда нельзя присвоить значение",
      "Тип, объединяющий члены нескольких типов"
    ],
    "correctIndex": 3,
    "explanation": "Пересечение, записанное с амперсандом, требует, чтобы значение удовлетворяло каждому составляющему типу одновременно, фактически объединяя их члены.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Что такое литеральный тип?",
    "options": [
      "Тип, создаваемый движком JavaScript во время выполнения",
      "Тип, принимающий любое числовое значение",
      "Тип, применимый только к свойствам объектов",
      "Тип, представляющий одно точное значение, а не широкую категорию"
    ],
    "correctIndex": 3,
    "explanation": "Литеральные типы, такие как 10, \"red\" или true, представляют ровно это значение. Их часто объединяют в объединения, чтобы моделировать фиксированный набор допустимых значений.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Чем const enum отличается от обычного enum?",
    "options": [
      "const enum всегда объявляется внутри класса",
      "const enum может содержать только строковые члены",
      "const enum нельзя использовать как тип",
      "У const enum нет скомпилированного объекта времени выполнения, а значения вставляются напрямую (inlined)"
    ],
    "correctIndex": 3,
    "explanation": "Обычные enum создают объект во время выполнения, а const enum стираются, и значения их членов вставляются при компиляции, когда preserveConstEnums выключен.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Почему unknown считается более безопасным, чем any, для значений из внешних источников?",
    "options": [
      "Он разрешает произвольный доступ к свойствам без проверок",
      "Он требует сужения или утверждения типа, прежде чем значение можно будет использовать",
      "Он принимает только экземпляры классов",
      "Он автоматически преобразует значения в строки"
    ],
    "correctIndex": 1,
    "explanation": "unknown — это типобезопасный аналог any: он принимает любое значение, но разрешает почти никакие операции, пока проверка или утверждение не установят более конкретный тип.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Что представляет тип never?",
    "options": [
      "Значение, которое ещё не инициализировано",
      "Отсутствие любого возможного значения, часто возвращаемый тип функции, которая всегда выбрасывает исключение",
      "Любое значение, которое не является числом",
      "Тот же тип, что и undefined"
    ],
    "correctIndex": 1,
    "explanation": "never — это нижний тип: никакое значение не может ему принадлежать. Функции, которые всегда выбрасывают исключение или никогда не возвращаются, выводятся как возвращающие never, и он полезен для исчерпывающих проверок.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Что описывает тип функции (x: number) => string?",
    "options": [
      "Функцию, принимающую число и возвращающую строку",
      "Строковую переменную, хранящую число",
      "Класс с методом с именем x",
      "Функцию, возвращающую число из строкового аргумента"
    ],
    "correctIndex": 0,
    "explanation": "Тип функции перечисляет типы параметров слева от стрелки и возвращаемый тип справа, поэтому эта сигнатура принимает число и возвращает строку.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Как записывается необязательный параметр в сигнатуре функции?",
    "options": [
      "Ключевым словом optional перед параметром",
      "Вопросительным знаком после имени параметра",
      "Знаком равенства перед именем параметра",
      "Звёздочкой перед именем параметра"
    ],
    "correctIndex": 1,
    "explanation": "Вопросительный знак после имени, как в title?: string, делает параметр необязательным. Внутри функции его тип включает undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Что собирает rest-параметр?",
    "options": [
      "Возвращаемое значение функции",
      "Свойства объекта this",
      "Только первый аргумент, переданный функции",
      "Все оставшиеся аргументы в массив"
    ],
    "correctIndex": 3,
    "explanation": "Параметр, записанный с тремя точками, например ...nums: number[], собирает любое количество последующих аргументов в массив.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Что такое сигнатуры перегрузок (overloads) в TypeScript?",
    "options": [
      "Несколько объявлений одной переменной",
      "Несколько сигнатур вызовов с последующей одной сигнатурой реализации",
      "Функции, которые всегда возвращают разные значения",
      "Типы, которые можно использовать только внутри классов"
    ],
    "correctIndex": 1,
    "explanation": "Перегрузки дают функции несколько допустимых форм вызова при одной реализации. Сигнатура реализации не видна вызывающему коду.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Что такое обобщённый параметр типа (generic type parameter)?",
    "options": [
      "Специальная аннотация для глобальных переменных",
      "Фиксированный тип, выбираемый компилятором во время выполнения",
      "Заменяющий тип (placeholder), позже поставляемый вызывающим кодом",
      "Параметр, который может хранить только объекты"
    ],
    "correctIndex": 2,
    "explanation": "Параметр типа, такой как T в identity<T>(value: T), подставляет конкретный тип, выбираемый при вызове функции, сохраняя связи между входами и выходами.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Что делает ограничение обобщения (generic constraint)?",
    "options": [
      "Делает параметр типа необязательным",
      "Запрещает использование обобщения с интерфейсами",
      "Ограничивает типы, которые можно поставлять для параметра типа",
      "Преобразует параметр типа в any"
    ],
    "correctIndex": 2,
    "explanation": "Ограничение, записанное с extends, например T extends { length: number }, требует, чтобы аргументы типов имели определённые члены, сохраняя при этом вывод типов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Для чего нужен параметр this в сигнатуре функции?",
    "options": [
      "Он объявляет ожидаемый тип получателя (receiver), не влияя на аргументы во время выполнения",
      "Он привязывает функцию к глобальному объекту",
      "Он меняет возвращаемый тип на void",
      "Он делает функцию конструктором класса"
    ],
    "correctIndex": 0,
    "explanation": "Начальный параметр this документирует тип объекта, на котором может вызываться функция. Он удаляется из скомпилированного JavaScript и не является фактическим аргументом.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Какое утверждение лучше всего описывает callback?",
    "options": [
      "Специальный вид интерфейса, объявленного в классе",
      "Функцию, передаваемую другой функции для последующего вызова",
      "Тип, который не может хранить функции",
      "Метод, который всегда выполняется перед конструированием"
    ],
    "correctIndex": 1,
    "explanation": "Callback — это функции, передаваемые в качестве аргументов, чтобы принимающий код мог уведомить вызывающий код или настроить поведение, как в методах массивов, например map.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Что делает проверка избыточных свойств (excess property checking)?",
    "options": [
      "Удаляет лишние свойства из каждого объекта во время выполнения",
      "Сообщает о свойствах в объекте-литерале, не объявленных в целевом типе",
      "Разрешает присваивать любой объект любому интерфейсу",
      "Добавляет отсутствующие свойства со значениями null"
    ],
    "correctIndex": 1,
    "explanation": "Когда новый объект-литерал присваивается типизированному целевому объекту, TypeScript сообщает о неизвестных свойствах. Эта проверка ловит опечатки, которые одна структурная типизация позволила бы.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Что такое индексная сигнатура (index signature)?",
    "options": [
      "Объявление вида [key: string]: number, описывающее динамические имена свойств",
      "Объявление, применимое только к длинам массивов",
      "Ключевое слово, делающее каждое свойство приватным",
      "Сигнатура, перечисляющая параметры функции по позиции"
    ],
    "correctIndex": 0,
    "explanation": "Индексная сигнатура указывает тип, общий для всех свойств с ключами заданного вида, что полезно для словарей, ключи которых неизвестны заранее.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Что делает сопоставленный тип (mapped type)?",
    "options": [
      "Создаёт новый тип путём преобразования свойств существующего типа",
      "Сопоставляет значения с адресами в памяти",
      "Преобразует класс в функцию",
      "Сортирует свойства объекта во время выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Сопоставленные типы перебирают объединение ключей, обычно полученное с помощью keyof, чтобы создать новый объектный тип с изменённой необязательностью, изменяемостью или типами значений.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Что создаёт служебный тип Partial<T>?",
    "options": [
      "Тип, в котором каждое свойство T необязательно",
      "Тип, содержащий только readonly-свойства T",
      "Тип, удаляющий все свойства T",
      "Тип, в котором каждое свойство T обязательно"
    ],
    "correctIndex": 0,
    "explanation": "Partial<T> делает все свойства T необязательными, что полезно для полезных нагрузок обновлений, когда поставляется только часть полей.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Как условный тип выбирает свой результат?",
    "options": [
      "Подсчётом свойств объекта во время выполнения",
      "Проверкой длины строкового литерала во время выполнения",
      "Сравнением имён переменных по алфавиту",
      "Проверкой отношения присваиваемости в форме a extends b"
    ],
    "correctIndex": 3,
    "explanation": "Условный тип следует форме T extends U ? X : Y и выбирает ветвь в зависимости от того, присваиваем ли проверяемый тип к типу после extends.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Что такое тип шаблонного литерала (template literal type)?",
    "options": [
      "Тип, который можно использовать только внутри шаблонов классов",
      "Шаблон строкового типа, построенный из литеральных частей и заполнителей типа",
      "Тип, который всегда вычисляется в boolean",
      "Конфигурация движка шаблонов времени выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Типы шаблонных литералов строят объединения строковых литералов из текста и вставленных типов, например превращая объединения имён в строки имён событий.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Что создаёт keyof при применении к объектному типу?",
    "options": [
      "Массив значений объекта",
      "Объединение его ключей свойств",
      "Число свойств в виде числового литерала",
      "Тип, содержащий только имена методов"
    ],
    "correctIndex": 1,
    "explanation": "keyof даёт объединение имён свойств типа, которое часто используется с индексированными типами доступа и сопоставленными типами.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Что делает typeof в позиции типа?",
    "options": [
      "Преобразует тип в его эквивалент в JavaScript",
      "Проверяет тип значения во время выполнения и возвращает строку",
      "Создаёт тип значения или объявления, на которые есть ссылка",
      "Создаёт новый объект во время компиляции"
    ],
    "correctIndex": 2,
    "explanation": "В аннотации типа typeof ссылается на тип существующего значения, что позволяет повторно использовать выведенные типы без ручного написания.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Что даёт оператор satisfies?",
    "options": [
      "Он подавляет все ошибки типов в файле",
      "Он объявляет переменную без значения",
      "Он изменяет значение во время выполнения, чтобы оно соответствовало типу",
      "Он проверяет выражение на соответствие типу, сохраняя точный выведенный тип"
    ],
    "correctIndex": 3,
    "explanation": "satisfies проверяет, что выражение подходит целевому типу, не расширяя тип выражения, поэтому точная информация о литералах остаётся доступной.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Что такое сужение (narrowing) в TypeScript?",
    "options": [
      "Удаление неиспользуемых свойств из типа",
      "Преобразование всех типов в объединённые типы",
      "Увеличение числа допустимых значений переменной",
      "Сведение широкого типа к более конкретному типу за счёт анализа потока управления"
    ],
    "correctIndex": 3,
    "explanation": "Анализ потока управления сужает переменную после проверок, таких как typeof, проверки истинности или сравнения дискриминанта, что позволяет выполнять операции, специфичные для типа.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Что такое защитная проверка типа (type guard)?",
    "options": [
      "Аннотация, отключающая проверку на одной строке",
      "Выражение или функция, проверка в которых сужает значение к более конкретному типу",
      "Флаг компилятора, удаляющий все объединения",
      "Декоратор, применяемый к параметру функции"
    ],
    "correctIndex": 1,
    "explanation": "Защитные проверки типа включают проверки typeof и определяемые пользователем предикаты, в возвращаемом типе которых используется x is T — это сообщает компилятору, какая ветвь объединения активна.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Что делает объединение дискриминированным (discriminated union)?",
    "options": [
      "Каждый член объявлен в отдельном модуле",
      "У каждого члена ровно одни и те же свойства",
      "Члены имеют общее литеральное свойство, используемое для их различения",
      "Объединение содержит только примитивные типы"
    ],
    "correctIndex": 2,
    "explanation": "Общий дискриминант, такой как kind, с литеральными значениями позволяет потоку управления безопасно сужать объединение путём сравнения этого свойства.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Что разрешает модификатор доступа private?",
    "options": [
      "Доступ из любого кода в том же файле",
      "Доступ только изнутри объявляющего класса",
      "Доступ только из подклассов",
      "Доступ только после заморозки объекта"
    ],
    "correctIndex": 1,
    "explanation": "Член private можно использовать только внутри его объявляющего класса. TypeScript сообщает об ошибке, когда внешний код пытается его прочитать или записать.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Какое утверждение об абстрактных классах верно?",
    "options": [
      "Их можно создавать напрямую (instantiated)",
      "Они не могут иметь конструкторов",
      "Они могут объявлять абстрактные члены, которые должны реализовать производные классы",
      "Они могут содержать только статические члены"
    ],
    "correctIndex": 2,
    "explanation": "Абстрактный класс нельзя создать напрямую, и он может объявлять абстрактные методы или свойства, которые конкретные подклассы обязаны реализовать.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Что такое модуль TypeScript?",
    "options": [
      "Пространство имён, которое нельзя импортировать",
      "Папка с результатом компиляции",
      "Блок кода, разделяющий глобальные переменные со всей страницей",
      "Файл с собственной областью видимости, который может импортировать и экспортировать значения и типы"
    ],
    "correctIndex": 3,
    "explanation": "Модуль имеет собственную область видимости и объявляет зависимости с помощью import и export. Модули не добавляют имена в глобальную область видимости.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Что такое файл объявлений (declaration file)?",
    "options": [
      "Файл с расширением .d.ts, описывающий типы без кода времени выполнения",
      "Файл, содержащий только скомпилированный JavaScript",
      "Файл, перечисляющий ошибки компилятора",
      "Файл, определяющий классы CSS для страницы"
    ],
    "correctIndex": 0,
    "explanation": "Файлы объявлений описывают форму существующих библиотек или модулей JavaScript, чтобы TypeScript мог проверять их использование без генерации кода времени выполнения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Что такое пространство имён (namespace) в TypeScript?",
    "options": [
      "Папка, содержащая только тесты",
      "Именованная область видимости, группирующая связанные объявления и допускающая слияние",
      "Альтернативное имя обобщённого параметра",
      "Ключевое слово, отключающее проверку типов"
    ],
    "correctIndex": 1,
    "explanation": "Пространства имён помещают объявления внутрь именованного контейнера и могут разделяться между файлами и сливаться, хотя для большинства современного кода предпочтительны модули.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Что даёт включение строгого режима (strict mode)?",
    "options": [
      "Отключает генерацию объявлений (declaration emit)",
      "Автоматически превращает весь код в JavaScript",
      "Включает семейство более строгих проверок, включая noImplicitAny и strictNullChecks",
      "Удаляет все аннотации типов из проекта"
    ],
    "correctIndex": 2,
    "explanation": "Флаг strict включает группу связанных проверок компилятора, ловящих больше ошибок, при этом отдельные параметры всё ещё можно переопределить.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Какова роль tsconfig.json?",
    "options": [
      "Он настраивает параметры компилятора, включаемые файлы и ссылки на проекты",
      "Он перечисляет все установленные пакеты",
      "Он определяет подсветку синтаксиса TypeScript",
      "Он хранит результат компиляции во время выполнения"
    ],
    "correctIndex": 0,
    "explanation": "tsconfig.json отмечает корень проекта и сообщает компилятору, какие файлы включать и какие параметры применять.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Что создаёт генерация объявлений (declaration emit)?",
    "options": [
      "Исходные карты (source maps) для отладки",
      "Файлы .d.ts, описывающие публичные типы проекта",
      "Список неиспользуемых переменных",
      "Только минифицированный JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "При включённом declaration компилятор генерирует файлы .d.ts рядом с JavaScript, чтобы потребители могли проверять типы по библиотеке, не читая её исходный код.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Для чего нужны ссылки на проекты (project references)?",
    "options": [
      "Они позволяют проектам зависеть друг от друга с инкрементными сборками и чистыми границами",
      "Они отключают проверку типов между проектами",
      "Они автоматически публикуют пакеты",
      "Они сливают все проекты в один выходной файл"
    ],
    "correctIndex": 0,
    "explanation": "Ссылки на проекты выражают зависимости сборки, чтобы компилятор строил только изменившееся и использовал сгенерированные объявления ссылаемых проектов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "О чём сообщает параметр noImplicitAny?",
    "options": [
      "Об объявлениях, тип которых компилятор не может вывести и которые стали бы any",
      "О всех неиспользуемых импортах",
      "О всех функциях без оператора return",
      "О каждой явной аннотации any"
    ],
    "correctIndex": 0,
    "explanation": "noImplicitAny выдаёт ошибку, когда переменная или параметр молча получили бы тип any, потому что информация о типе отсутствует.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Что такое декоратор в TypeScript?",
    "options": [
      "Флаг компилятора, переименовывающий файлы",
      "Комментарий, распознаваемый компилятором",
      "Специальная функция, применяемая к классу или члену, чтобы наблюдать или изменять его",
      "Тип, принимающий только значения классов"
    ],
    "correctIndex": 2,
    "explanation": "Декораторы применяются с помощью выражения @ к классам и их членам и могут прикреплять метаданные или заменять объявления в соответствии с настроенным стандартом декораторов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Какой тип выводится для let x = 0 и почему?",
    "options": [
      "any, потому что аннотация отсутствует",
      "undefined, потому что нет возвращаемого значения",
      "0, потому что let сохраняет литеральные типы",
      "number, потому что привязки let с изменяемыми значениями расширяются до примитивного типа"
    ],
    "correctIndex": 3,
    "explanation": "Изменяемая привязка let, инициализированная значением 0, расширяется до number, тогда как привязка const сохранила бы литеральный тип 0.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "types"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Что делает модификатор readonly на свойстве?",
    "options": [
      "Разрешает только строковые значения",
      "Делает свойство невидимым для других модулей",
      "Запрещает присваивание свойству после инициализации",
      "Удаляет свойство в скомпилированном JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "readonly разрешает задавать свойство при инициализации, но сообщает о последующих присваиваниях, обеспечивая неглубокую неизменяемость этого свойства.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Что должно произойти, прежде чем значение типа unknown можно будет использовать как строку?",
    "options": [
      "Значение должно быть помещено в класс",
      "Должен быть включён параметр компилятора allowUnknown",
      "Ничего, так как unknown присваиваем к string",
      "Значение должно быть сужено проверкой или утверждено как string"
    ],
    "correctIndex": 3,
    "explanation": "Проверка typeof или утверждение типа устанавливает строковый тип, после чего разрешаются строковые операции. Прямое использование членов unknown — ошибка.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "narrowing"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Какое утверждение описывает кортежный тип (tuple)?",
    "options": [
      "Массив с фиксированными длиной и типами элементов на каждой позиции",
      "Объект только с числовыми ключами",
      "Тип, способный хранить любое количество значений любого типа",
      "Функция без параметров"
    ],
    "correctIndex": 0,
    "explanation": "Кортеж, такой как [string, number], описывает массив с известной длиной и типами элементов, зависящими от позиции.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Какие значения принимает Array<string>?",
    "options": [
      "Любой объект со свойством length",
      "Только массивы, объявленные с ключевым словом const",
      "Только одну строку",
      "Массив, элементы которого являются строками"
    ],
    "correctIndex": 3,
    "explanation": "Array<string> — это обобщённая форма string[] и описывает массив, все элементы которого имеют тип string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Как TypeScript определяет возвращаемый тип функции без аннотации возвращаемого типа?",
    "options": [
      "Он выводит тип из значений, возвращаемых телом функции",
      "Он использует тип первого параметра",
      "Он всегда использует void",
      "Он всегда использует any"
    ],
    "correctIndex": 0,
    "explanation": "Вывод возвращаемого типа объединяет типы всех выражений return, поэтому функция, возвращающая числа, выводится как возвращающая number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Что делает as const при применении к значению?",
    "options": [
      "Преобразует значение в строку во время выполнения",
      "Делает выражение глубоко readonly и сохраняет литеральные типы",
      "Отключает все проверки для этого выражения",
      "Помечает значение как необязательное"
    ],
    "correctIndex": 1,
    "explanation": "Утверждение const сужает выведенные литеральные типы и делает массивы и объекты readonly, что полезно для фиксированных значений конфигурации.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Что означает структурная типизация в TypeScript?",
    "options": [
      "Типы совместимы, когда совпадают их члены, независимо от того, как они были объявлены",
      "Только классы можно присваивать интерфейсам",
      "Компилятор сравнивает имена переменных раньше типов",
      "Типы совместимы только при общем объявленном имени"
    ],
    "correctIndex": 0,
    "explanation": "TypeScript сравнивает форму типов, а не их имена, поэтому объект-литерал с требуемыми членами удовлетворяет интерфейсу без его явной реализации.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "types"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Какой выведенный тип у x в этом коде?\n\n```\nconst x = 42;\n```",
    "options": [
      "unknown",
      "number",
      "42",
      "any"
    ],
    "correctIndex": 2,
    "explanation": "Привязка const, инициализированная числовым литералом, сохраняет литеральный тип 42 вместо расширения до number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "literals"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nlet y = \"hello\";\ny = 5;\n```",
    "options": [
      "Компилируется, поскольку y выводится как any",
      "Компилируется, поскольку y расширяется до unknown",
      "Ошибка, поскольку number не присваиваем к выведенному типу string",
      "Ошибка, поскольку переменные let нельзя переназначать"
    ],
    "correctIndex": 2,
    "explanation": "Инициализатор выводит для y тип string, поэтому присвоение числа 5 отклоняется даже без явной аннотации.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types",
      "type-annotations"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Какой выведенный возвращаемый тип у add?\n\n```\nfunction add(a: number, b: number) {\n  return a + b;\n}\n```",
    "options": [
      "string",
      "number",
      "void",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "Тело возвращает сумму двух чисел, поэтому компилятор выводит возвращаемый тип number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "function-types"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Компилируется ли этот код?\n\n```\ninterface Person {\n  name: string;\n  age?: number;\n}\nconst p: Person = { name: \"Ada\" };\n```",
    "options": [
      "Нет, поскольку age обязателен",
      "Да, поскольку age необязателен и может отсутствовать",
      "Нет, поскольку интерфейсы требуют readonly-полей",
      "Да, но только вне строгого режима"
    ],
    "correctIndex": 1,
    "explanation": "Необязательное свойство может отсутствовать, поэтому объект, содержащий только name, удовлетворяет Person.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "optional-parameters"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\ntype ID = string | number;\nconst id: ID = true;\n```",
    "options": [
      "Ошибка, поскольку boolean не входит в объединение ID",
      "Ошибка, поскольку псевдонимы типов не могут описывать объединения",
      "Компилируется, поскольку boolean присваиваем к number",
      "Компилируется, поскольку объединения принимают любой примитив"
    ],
    "correctIndex": 0,
    "explanation": "ID допускает только значения string и number, поэтому присвоение логического true — ошибка типа.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "unions"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nconst t: [string, number] = [\"a\", 1];\nt[0] = 2;\n```",
    "options": [
      "Ошибка, поскольку индекс 0 должен быть строкой",
      "Ошибка, поскольку кортежи по умолчанию readonly",
      "Компилируется, поскольку все элементы кортежа — any",
      "Компилируется только при выключенном строгом режиме"
    ],
    "correctIndex": 0,
    "explanation": "Первая позиция кортежа объявлена как string, поэтому присвоение там числа отклоняется. Кортежи изменяемы, если не объявлены readonly.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Каково значение c во время выполнения?\n\n```\nenum Color { Red, Green }\nconst c: Color = Color.Green;\n```",
    "options": [
      "0",
      "1",
      "\"Green\"",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Числовые enum по умолчанию начинаются с 0, поэтому во время выполнения Red равен 0, а Green равен 1.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nlet value: unknown = \"text\";\nvalue.toUpperCase();\n```",
    "options": [
      "Ошибка, поскольку значение должно быть сужено перед вызовом метода",
      "Ошибка, поскольку unknown не может хранить строку",
      "Компилируется, поскольку unknown разрешает любую операцию",
      "Компилируется и печатает TEXT"
    ],
    "correctIndex": 0,
    "explanation": "Значения типа unknown нельзя использовать напрямую; перед вызовом строковых методов требуется проверка typeof или утверждение.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Какой выведенный возвращаемый тип у fail?\n\n```\nfunction fail(): never {\n  throw new Error(\"stop\");\n}\n```",
    "options": [
      "Error",
      "any",
      "void",
      "never"
    ],
    "correctIndex": 3,
    "explanation": "Функция, которая всегда выбрасывает исключение, не имеет достижимого возврата, что представлено типом never.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "function-types"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Какой тип выводится для f?\n\n```\nconst f: (n: number) => string = (n) => n.toFixed(1);\n```",
    "options": [
      "(n: number) => number",
      "(n: number) => string",
      "(n: string) => string",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "Аннотация даёт f тип функции, принимающей число и возвращающей string, а toFixed(1) возвращает строку.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Какой тип у title внутри greet?\n\n```\nfunction greet(name: string, title?: string) {\n  return title + \" \" + name;\n}\n```",
    "options": [
      "string",
      "string | undefined",
      "undefined",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "Необязательный параметр имеет тип string | undefined внутри тела, поскольку вызывающий код может его опустить.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Какое значение возвращает sum?\n\n```\nfunction sum(...nums: number[]) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nsum(1, 2, 3);\n```",
    "options": [
      "6",
      "NaN",
      "1",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "Rest-параметр собирает аргументы в [1, 2, 3], а reduce с начальным значением 0 даёт сумму 6.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nfunction pick(x: string): string;\nfunction pick(x: number): number;\nfunction pick(x: any) { return x; }\npick(true);\n```",
    "options": [
      "Ошибка, поскольку ни одна перегрузка не принимает boolean",
      "Возвращается undefined",
      "Ошибка, поскольку реализации перегрузок запрещены",
      "Возвращается true, поскольку реализация принимает any"
    ],
    "correctIndex": 0,
    "explanation": "Вызывающий код видит только две сигнатуры перегрузок, и ни одна из них не принимает boolean, поэтому вызов отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Какой выведенный тип у n?\n\n```\nfunction identity<T>(value: T): T {\n  return value;\n}\nconst n = identity(5);\n```",
    "options": [
      "unknown",
      "T",
      "any",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "Аргумент типа T выводится как number из аргумента, и identity возвращает тот же тип.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nfunction len<T extends { length: number }>(x: T) {\n  return x.length;\n}\nlen(3);\n```",
    "options": [
      "Ошибка, поскольку ограничения обобщений требуют классов",
      "Компилируется и возвращает 0",
      "Ошибка, поскольку number не удовлетворяет ограничению",
      "Компилируется, поскольку T выводится как any"
    ],
    "correctIndex": 2,
    "explanation": "Ограничение требует свойство length, которого нет у числа, поэтому вызов не проходит проверку типов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\ntype A = { id: number };\ntype B = A & { name: string };\nconst b: B = { id: 1 };\n```",
    "options": [
      "Компилируется, поскольку пересечения делают свойства необязательными",
      "Компилируется, поскольку name наследуется от A",
      "Ошибка, поскольку отсутствует свойство name",
      "Ошибка, поскольку псевдонимы типов не могут использовать пересечения"
    ],
    "correctIndex": 2,
    "explanation": "Пересечение требует все члены обоих типов, поэтому B нужны и id, и name.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "type-aliases"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Какой выведенный тип у K?\n\n```\nconst obj = { kind: \"circle\" as const, r: 2 };\ntype K = typeof obj.kind;\n```",
    "options": [
      "number",
      "unknown",
      "string",
      "\"circle\""
    ],
    "correctIndex": 3,
    "explanation": "Утверждение const сохраняет литеральный тип свойства, поэтому typeof obj.kind — это литеральный тип \"circle\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "literals"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\ntype Keys = keyof { a: number; b: string };\nconst k: Keys = \"c\";\n```",
    "options": [
      "Компилируется только при выключенном строгом режиме",
      "Ошибка, поскольку Keys равен \"a\" | \"b\"",
      "Ошибка, поскольку keyof требует интерфейс",
      "Компилируется, поскольку ключи — строки"
    ],
    "correctIndex": 1,
    "explanation": "keyof даёт объединение \"a\" | \"b\", поэтому строка \"c\" не присваивается к Keys.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Какой выведенный тип у config?\n\n```\nconst config = { url: \"/\" } satisfies { url: string };\n```",
    "options": [
      "{ url: string }",
      "unknown",
      "any",
      "{ url: \"/\" }"
    ],
    "correctIndex": 3,
    "explanation": "satisfies проверяет ограничение, но сохраняет точный выведенный тип, который здесь имеет литеральный тип свойства \"/\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Какой тип у x внутри ветви if?\n\n```\nfunction isString(x: unknown): x is string {\n  return typeof x === \"string\";\n}\nif (isString(value)) { value.toUpperCase(); }\n```",
    "options": [
      "string",
      "any",
      "never",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "Предикат x is string сообщает компилятору, что защищаемое значение внутри истинной ветви имеет тип string, поэтому строковые методы разрешены.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Какое свойство позволяет выполнять сужение в этом коде?\n\n```\ntype Shape =\n  { kind: \"circle\"; r: number } |\n  { kind: \"square\"; s: number };\nfunction area(sh: Shape) {\n  if (sh.kind === \"circle\") return sh.r;\n  return sh.s;\n}\n```",
    "options": [
      "r",
      "s",
      "kind",
      "area"
    ],
    "correctIndex": 2,
    "explanation": "kind — это дискриминант: его литеральные значения различают члены объединения, поэтому его проверка сужает sh в каждой ветви.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Какой тип у x после проверки typeof?\n\n```\ntype NumOrStr = number | string;\nfunction f(x: NumOrStr) {\n  if (typeof x === \"number\") return x.toFixed(1);\n  return x;\n}\n```",
    "options": [
      "string",
      "unknown",
      "NumOrStr",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "Внутри истинной ветви защита typeof сужает x из number | string до number, разрешая toFixed.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "narrowing"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\ntype Read = Readonly<{ a: number }>;\nconst r: Read = { a: 1 };\nr.a = 2;\n```",
    "options": [
      "Компилируется только в строгом режиме",
      "Ошибка, поскольку a является readonly",
      "Ошибка, поскольку Readonly удаляет свойства",
      "Компилируется, и r.a становится равным 2"
    ],
    "correctIndex": 1,
    "explanation": "Readonly помечает каждое свойство как readonly, поэтому присвоение r.a после инициализации отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Что происходит при включённом strictNullChecks?\n\n```\ntype Maybe = string | undefined;\nfunction f(x: Maybe) {\n  return x.length;\n}\n```",
    "options": [
      "Ошибка, поскольку x может быть undefined",
      "Компилируется, поскольку undefined игнорируется",
      "Ошибка, поскольку объединения не могут содержать undefined",
      "Компилируется и возвращает длину"
    ],
    "correctIndex": 0,
    "explanation": "При включённом strictNullChecks значение undefined остаётся в объединении, и его нужно исключить перед обращением к length.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "unions"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\ntype Pair<T> = { first: T; second: T };\nconst p: Pair<string> = { first: \"a\", second: 1 };\n```",
    "options": [
      "Компилируется, поскольку 1 присваивается к string",
      "Ошибка, поскольку second должен быть строкой",
      "Ошибка, поскольку обобщённые псевдонимы типов требуют два параметра",
      "Компилируется, поскольку T может различаться для каждого свойства"
    ],
    "correctIndex": 1,
    "explanation": "Оба свойства Pair<string> используют один и тот же аргумент типа, поэтому числовое значение для second недопустимо.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "type-aliases"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\ntype Flags = \"on\" | \"off\";\nfunction set(f: Flags) {}\nset(\"maybe\");\n```",
    "options": [
      "Компилируется, поскольку все строки допустимы",
      "Ошибка, поскольку \"maybe\" не является одним из литеральных членов",
      "Компилируется, поскольку Flags — это строковый псевдоним",
      "Ошибка, поскольку функции не могут иметь параметры-объединения"
    ],
    "correctIndex": 1,
    "explanation": "Параметр принимает только литеральные типы \"on\" и \"off\", поэтому произвольная строка отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "unions"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Каково значение scores.b?\n\n```\nconst scores: { [key: string]: number } = { a: 1 };\nscores.b = 2;\n```",
    "options": [
      "undefined",
      "0",
      "2",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "Индексная сигнатура разрешает присвоить число 2 под ключом b, поэтому чтение scores.b даёт 2.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nclass C {\n  private x = 1;\n}\nnew C().x;\n```",
    "options": [
      "Возвращается 1",
      "Возвращается undefined",
      "Ошибка, поскольку x является private",
      "Ошибка, поскольку полям нужны аннотации"
    ],
    "correctIndex": 2,
    "explanation": "Член private доступен только внутри объявляющего класса, поэтому чтение его из экземпляра снаружи — ошибка.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nabstract class Shape {\n  abstract area(): number;\n}\nnew Shape();\n```",
    "options": [
      "Ошибка, поскольку абстрактные классы нельзя создавать напрямую",
      "Ошибка, поскольку у area нет тела и возвращаемого типа",
      "Создаётся экземпляр Shape",
      "Возвращается 0"
    ],
    "correctIndex": 0,
    "explanation": "Абстрактные классы предназначены для расширения, а прямое конструирование является ошибкой компиляции.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Какой выведенный тип у R?\n\n```\ntype Result<T> = T extends string ? \"text\" : \"other\";\ntype R = Result<number>;\n```",
    "options": [
      "string",
      "boolean",
      "\"text\"",
      "\"other\""
    ],
    "correctIndex": 3,
    "explanation": "number не присваивается к string, поэтому условный тип выбирает ложную ветвь \"other\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Какое значение возвращает f?\n\n```\nfunction f(x: number = 0) {\n  return x;\n}\nf();\n```",
    "options": [
      "0",
      "NaN",
      "null",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Значение параметра по умолчанию даёт 0, когда аргумент опущен, поэтому функция возвращает 0.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Какой выведенный тип у T?\n\n```\nconst arr = [1, \"two\"] as const;\ntype T = (typeof arr)[1];\n```",
    "options": [
      "number",
      "1 | \"two\"",
      "string",
      "\"two\""
    ],
    "correctIndex": 3,
    "explanation": "Утверждение const делает типы элементов кортежа литеральными, а индексированный доступ по позиции 1 даёт \"two\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "literals",
      "typeof"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\ninterface Box<T> { value: T }\nconst b: Box<number> = { value: \"x\" };\n```",
    "options": [
      "Компилируется, поскольку T необязателен",
      "Ошибка, поскольку value должен быть числом",
      "Ошибка, поскольку интерфейсы не могут быть обобщёнными",
      "Компилируется, поскольку интерфейсы принимают любое значение"
    ],
    "correctIndex": 1,
    "explanation": "Аргумент типа number делает value числом, поэтому строковый литерал недопустим.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "generics"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Что сообщает компилятор для этого кода?\n\n```\nlet a: any = 5;\na.foo.bar;\n```",
    "options": [
      "Ошибка, поскольку переменные с any должны инициализироваться объектами",
      "Ошибка, поскольку у number нет свойства foo",
      "Ошибка, поскольку any нельзя разыменовывать",
      "Нет ошибки компиляции, но код может завершиться ошибкой во время выполнения"
    ],
    "correctIndex": 3,
    "explanation": "Тип any подавляет проверку доступа к свойствам, поэтому компилятор принимает выражение, хотя оно может выбросить исключение во время выполнения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Какое значение возвращает f(1, 2, 3)?\n\n```\ntype Fn = (...args: number[]) => number;\nconst f: Fn = (...args) => args.length;\nf(1, 2, 3);\n```",
    "options": [
      "3",
      "6",
      "1",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "Rest-параметр собирает три аргумента, и функция возвращает длину массива — 3.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Какой выведенный тип у r?\n\n```\nfunction f(x: string): number;\nfunction f(x: number): string;\nfunction f(x: any) { return x; }\nconst r = f(1);\n```",
    "options": [
      "unknown",
      "number",
      "string",
      "any"
    ],
    "correctIndex": 2,
    "explanation": "Числовой аргумент выбирает вторую сигнатуру перегрузки, чей объявленный возвращаемый тип — string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Каково значение s.size?\n\n```\nconst s = new Set([1, 2, 2]);\ns.size;\n```",
    "options": [
      "3",
      "undefined",
      "1",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Set хранит уникальные значения, поэтому дубликат 2 хранится один раз, а size равен 2.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nenum E { A = \"a\", B = \"b\" }\nconst v: E = \"a\";\n```",
    "options": [
      "Компилируется только при выключенном строгом режиме",
      "Компилируется, поскольку \"a\" — это значение члена",
      "Ошибка, поскольку строковый литерал не присваивается к типу enum",
      "Ошибка, поскольку строковые enum не могут существовать"
    ],
    "correctIndex": 2,
    "explanation": "Строковые типы enum требуют члена, такого как E.A; сырой строковый литерал не присваивается к E.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Какой выведенный тип у m.x?\n\n```\ntype M = { [K in \"x\" | \"y\"]?: number };\nconst m: M = {};\n```",
    "options": [
      "any",
      "never",
      "number",
      "number | undefined"
    ],
    "correctIndex": 3,
    "explanation": "Сопоставленный тип делает оба свойства необязательными, поэтому чтение m.x имеет тип number | undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Какое утверждение об этом коде верно?\n\n```\nfunction assertString(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new Error(\"bad\");\n}\nlet v: unknown = \"ok\";\nassertString(v);\nv.toUpperCase();\n```",
    "options": [
      "v остаётся unknown после вызова",
      "Вызов toUpperCase — ошибка типа",
      "v сужается до string после вызова утверждения",
      "Функция утверждения возвращает boolean"
    ],
    "correctIndex": 2,
    "explanation": "Функция утверждения с asserts x is string сужает аргумент в вызывающей области после завершения вызова.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Компилируется ли это объявление?\n\n```\ntype Json = string | number | { [key: string]: Json };\nconst j: Json = { a: 1 };\n```",
    "options": [
      "Нет, поскольку псевдонимы не могут ссылаться на себя",
      "Нет, поскольку индексные сигнатуры не могут хранить псевдонимы",
      "Да, поскольку рекурсивные псевдонимы типов разрешены",
      "Да, но только внутри интерфейса"
    ],
    "correctIndex": 2,
    "explanation": "Псевдоним типа может ссылаться на сам себя, что позволяет использовать рекурсивные формы, такие как деревья JSON.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Какой выведенный тип у v?\n\n```\nfunction g<T>(arr: T[]): T {\n  return arr[0];\n}\nconst v = g([1, 2]);\n```",
    "options": [
      "number",
      "number[]",
      "unknown",
      "any"
    ],
    "correctIndex": 0,
    "explanation": "Аргумент выводит T как number из типа элемента массива, а объявленный возвращаемый тип — T.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Какой выведенный тип у V?\n\n```\nconst o = { a: 1, b: \"x\" };\ntype V = (typeof o)[keyof typeof o];\n```",
    "options": [
      "number",
      "string",
      "number | string",
      "\"a\" | \"b\""
    ],
    "correctIndex": 2,
    "explanation": "keyof typeof o даёт ключи, а индексирование по этим ключам даёт объединение типов свойств — number | string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "typeof"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Какой выведенный тип у m?\n\n```\nlet n: number | null = null;\nn = 1;\nconst m = n!;\n```",
    "options": [
      "number | null",
      "null",
      "any",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "Утверждение не-null удаляет null и undefined из типа, поэтому m имеет тип number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\ninterface A { x: number }\ninterface B { y: string }\nconst c: A & B = { x: 1 };\n```",
    "options": [
      "Компилируется, поскольку B не используется",
      "Ошибка, поскольку интерфейсы нельзя пересекать",
      "Компилируется, поскольку пересечения необязательны",
      "Ошибка, поскольку отсутствует свойство y"
    ],
    "correctIndex": 3,
    "explanation": "Пересечение A & B требует и x, и y, а y отсутствует в объекте-литерале.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "interfaces"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Какое значение возвращает cbf?\n\n```\nfunction cbf(cb: (n: number) => number) {\n  return cb(2);\n}\ncbf((n) => n * 3);\n```",
    "options": [
      "3",
      "6",
      "undefined",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "Callback получает 2 и возвращает 2 * 3, поэтому cbf возвращает 6.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Что происходит во время выполнения?\n\n```\nconst obj: Record<string, number> = { a: 1 };\nobj.b.toFixed(1);\n```",
    "options": [
      "Печатается \"undefined\"",
      "Возвращается 0",
      "Выбрасывается TypeError, поскольку obj.b равен undefined",
      "Выбрасывается ошибка компиляции, поскольку b не объявлен"
    ],
    "correctIndex": 2,
    "explanation": "Record разрешает любой строковый ключ, поэтому компилятор принимает obj.b, но отсутствующее свойство во время выполнения равно undefined и не имеет метода toFixed.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "index-signatures"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nlet x = \"a\" as const;\nx = \"b\";\n```",
    "options": [
      "Компилируется только в строгом режиме",
      "Ошибка, поскольку as const недопустим для переменных",
      "Компилируется, поскольку x расширяется до string",
      "Ошибка, поскольку x имеет литеральный тип \"a\""
    ],
    "correctIndex": 3,
    "explanation": "Утверждение const даёт x литеральный тип \"a\", поэтому присвоение другого строкового литерала отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Что возвращает o.f()?\n\n```\nfunction f(this: { n: number }) {\n  return this.n;\n}\nconst o = { n: 3, f };\no.f();\n```",
    "options": [
      "undefined",
      "0",
      "3",
      "Ошибка, поскольку this не является аргументом"
    ],
    "correctIndex": 2,
    "explanation": "Параметр this описывает тип получателя и стирается во время выполнения, поэтому вызов o.f возвращает this.n, то есть 3.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Какой выведенный тип у S?\n\n```\ntype S = Exclude<\"a\" | \"b\" | \"c\", \"b\">;\n```",
    "options": [
      "string",
      "never",
      "\"a\" | \"c\"",
      "\"b\""
    ],
    "correctIndex": 2,
    "explanation": "Exclude удаляет члены объединения, присваиваемые ко второму аргументу типа, оставляя \"a\" | \"c\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Что ограничение вида K extends keyof T требует от K?",
    "options": [
      "K должен быть числом",
      "K должен быть супертипом T",
      "K должен быть одним из ключей свойств T",
      "K должен быть значением, хранящимся в T"
    ],
    "correctIndex": 2,
    "explanation": "Оператор keyof создаёт объединение ключей свойств T, а extends ограничивает K этим объединением. Это обычно используется, чтобы сделать индексированный доступ типобезопасным.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "keyof"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Какой параметр функции не передаётся при её вызове?",
    "options": [
      "Первый обычный параметр",
      "Параметр, объявленный с именем this",
      "Rest-параметр",
      "Параметр со значением по умолчанию"
    ],
    "correctIndex": 1,
    "explanation": "Параметр this описывает требуемого получателя и проверяется компилятором особым образом. Вызывающий код не передаёт его как аргумент.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Что callback, переданный в Array.map, получает для каждого элемента?",
    "options": [
      "Только итоговую длину массива",
      "Сам массив, но без элемента",
      "Фиксированный логический флаг",
      "Элемент, его индекс и исходный массив"
    ],
    "correctIndex": 3,
    "explanation": "Callback метода map вызывается с текущим элементом, его индексом и исходным массивом. Его возвращаемое значение становится соответствующим элементом нового массива.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Что разрешает необязательное свойство в объектном типе?",
    "options": [
      "Свойство может отсутствовать, а чтения включают undefined",
      "Свойство должно быть удалено после использования",
      "Свойство можно прочитать только один раз",
      "Свойство всегда хранит функцию"
    ],
    "correctIndex": 0,
    "explanation": "Вопросительный знак после имени свойства делает этот член необязательным. При strictNullChecks чтение даёт объявленный тип, объединённый с undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Что описывает числовая индексная сигнатура, такая как [key: number]: string?",
    "options": [
      "Только свойства, чьи ключи записаны числами в литералах",
      "Метод, преобразующий ключи в числа",
      "Значения, доступные по числовым ключам, должны быть строками",
      "Каждый строковый ключ должен сопоставляться с числом"
    ],
    "correctIndex": 2,
    "explanation": "Числовая индексная сигнатура ограничивает тип значения для числовых ключей. Строковые ключи, похожие на числа, также охватываются, поскольку доступ к свойствам JavaScript преобразует их в строки.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Какой модификатор снимает необязательность со всех свойств в сопоставленном типе?",
    "options": [
      "+?",
      "-?",
      "readonly",
      "?"
    ],
    "correctIndex": 1,
    "explanation": "Модификатор минус-вопросительный знак снимает маркер необязательности с каждого сопоставленного свойства. Модификатор плюс-вопросительный знак делает противоположное и делает свойства необязательными.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Что создаёт Required<T>?",
    "options": [
      "Тип, в котором каждое свойство необязательно",
      "Тип только с readonly-свойствами",
      "Тип со всеми удалёнными свойствами",
      "Тип, в котором каждое свойство обязательно"
    ],
    "correctIndex": 3,
    "explanation": "Required<T> — это сопоставленный тип, снимающий модификаторы необязательности со всех свойств T. Он не меняет модификаторы readonly.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Когда условный тип распределяется (distributes) по объединению?",
    "options": [
      "Когда проверяемый тип — это голый (naked) параметр типа",
      "Когда объединение встречается только в ложной ветви",
      "Когда обе ветви — объектные типы",
      "Никогда; условные типы всегда вычисляются целиком"
    ],
    "correctIndex": 0,
    "explanation": "Распределение происходит, когда проверяемый тип — это голый параметр типа, а не обёрнутое выражение типа. Тогда каждый член объединения вычисляется отдельно, а результаты объединяются.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Сколько литеральных членов получается, когда тип шаблонного литерала вставляет объединение из двух членов в одну фиксированную текстовую позицию?",
    "options": [
      "Один",
      "Два",
      "Три",
      "Четыре"
    ],
    "correctIndex": 1,
    "explanation": "Каждый член объединения даёт один литеральный тип в этой позиции, поэтому два члена дают два результата. Несколько позиций объединений дают декартово произведение их комбинаций.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Что такое keyof типа, имеющего только строковую индексную сигнатуру?",
    "options": [
      "never",
      "Только string",
      "Только number",
      "string | number"
    ],
    "correctIndex": 3,
    "explanation": "Строковая индексная сигнатура разрешает строковые ключи, а также ключи, похожие на числа. Поэтому TypeScript сообщает string | number как набор ключей.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "index-signatures"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Что захватывает typeof в позиции типа?",
    "options": [
      "Тег типа переменной во время выполнения",
      "Возвращаемый тип охватывающей функции",
      "Выведенный тип значения",
      "Набор ключей объекта"
    ],
    "correctIndex": 2,
    "explanation": "В позиции типа typeof ссылается на тип существующего значения или свойства. Его часто сочетают с keyof, чтобы выводить объединения ключей из значения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "inference"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Что добавляет satisfies выражению?",
    "options": [
      "Проверку, что выражение подходит типу, с сохранением его выведенного типа",
      "Утверждение во время выполнения, выбрасывающее ошибку при несоответствии",
      "Преобразование каждого свойства в readonly",
      "Новое имя для типа выражения"
    ],
    "correctIndex": 0,
    "explanation": "Оператор satisfies проверяет присваиваемость целевому типу без расширения выражения до этого типа. Выведенный тип значения остаётся максимально точным.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Какая конструкция не сужает объединённый тип в ветви потока управления?",
    "options": [
      "Проверка if по дискриминанту",
      "Чтение переменной без какой-либо проверки",
      "switch по литеральному дискриминанту",
      "Проверка typeof на примитивном объединении"
    ],
    "correctIndex": 1,
    "explanation": "Сужение требует проверки, исключающей члены объединения, такой как сравнение дискриминанта или тест typeof. Простое чтение переменной не даёт новой информации о типе.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "unions"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Что требуется в возвращаемом типе определяемого пользователем предиката типа?",
    "options": [
      "Только литеральный true типа boolean",
      "Ключевое слово asserts с последующим любым типом",
      "Имя функции",
      "Имя параметра с последующим is и целевым типом"
    ],
    "correctIndex": 3,
    "explanation": "Возвращаемый тип предиката, записанный как param is Target, сообщает компилятору, что означает логический результат. Когда функция возвращает true, вызывающий код сужает param до Target.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Почему дискриминированному объединению нужен дискриминант с литеральным типом?",
    "options": [
      "Проверки равенства по нему могут выбрать ровно один член объединения",
      "Он делает все остальные свойства необязательными",
      "Он позволяет присваивать объединение любому объекту",
      "Он превращает объединение в пересечение"
    ],
    "correctIndex": 0,
    "explanation": "Общее свойство с различными литеральными значениями действует как тег для каждого члена. Сравнение этого тега с литералом позволяет анализу потока управления выбрать совпадающий член и сузить его.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Чем protected отличается от private?",
    "options": [
      "protected доступен только в том же файле",
      "private разрешает доступ из подклассов",
      "protected разрешает доступ в подклассах, а private — нет",
      "protected делает свойство статическим"
    ],
    "correctIndex": 2,
    "explanation": "private ограничивает доступ только объявляющим классом. protected также разрешает доступ из производных классов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Может ли абстрактный класс содержать полностью реализованный метод?",
    "options": [
      "Нет, каждый член должен быть абстрактным",
      "Да, абстрактные классы могут смешивать абстрактные и конкретные члены",
      "Только если у класса нет конструктора",
      "Только когда метод является private"
    ],
    "correctIndex": 1,
    "explanation": "Абстрактные классы могут предоставлять конкретные реализации наряду с абстрактными членами. Абстрактные члены должны быть реализованы конкретными производными классами.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Что делает export default в модуле?",
    "options": [
      "Автоматически экспортирует каждое объявление",
      "Создаёт глобальную переменную",
      "Запрещает любой другой экспорт в файле",
      "Предоставляет экспорт по умолчанию, импортируемый без фигурных скобок"
    ],
    "correctIndex": 3,
    "explanation": "Экспорт по умолчанию импортируется под локально выбранным именем и без фигурных скобок. Модуль также может иметь именованные экспорты наряду с экспортом по умолчанию.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Что даёт declare module в файле объявлений?",
    "options": [
      "Объявление внешнего (ambient) модуля, описывающее внешний модуль",
      "Обёртку времени выполнения вокруг модуля",
      "Новую реализацию модуля",
      "Сценарий сборки для модуля"
    ],
    "correctIndex": 0,
    "explanation": "Объявление ambient-модуля сообщает компилятору форму модуля без предоставления его реализации. Оно полезно для нетипизированных библиотек и файлов объявлений.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Что происходит, когда два пространства имён имеют одно имя в одной программе?",
    "options": [
      "Второе игнорируется",
      "Всегда сообщается ошибка дублированного идентификатора",
      "Их экспортируемые члены сливаются в одно пространство имён",
      "Все члены становятся private"
    ],
    "correctIndex": 2,
    "explanation": "Объявления пространств имён с одинаковым именем сливаются. Экспортируемые члены из каждого объявления становятся частью единого слитого пространства имён.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Какое поле tsconfig явно перечисляет файлы для включения без glob-шаблонов?",
    "options": [
      "exclude",
      "files",
      "include",
      "extends"
    ],
    "correctIndex": 1,
    "explanation": "Поле files принимает явный список путей к файлам. Поле include вместо этого поддерживает glob-шаблоны и обычно сочетается с exclude.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "При включённом strict какая связанная проверка включается?",
    "options": [
      "allowJs",
      "noEmit",
      "skipLibCheck",
      "strictNullChecks"
    ],
    "correctIndex": 3,
    "explanation": "Главный переключатель strict включает семейство проверок, включая strictNullChecks, noImplicitAny и strictFunctionTypes. Отдельные проверки по-прежнему можно явно выключить.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "tsconfig"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "О чём сообщает noUnusedLocals?",
    "options": [
      "О локальных переменных, объявленных, но никогда не читаемых",
      "Об отсутствующих аннотациях возвращаемых типов",
      "О всех неявных параметрах any",
      "О файлах вне списка include"
    ],
    "correctIndex": 0,
    "explanation": "noUnusedLocals сообщает о локальных объявлениях, которые никогда не читаются. Он помогает удалять мёртвый код, но не требует явных аннотаций возвращаемых типов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Что создаёт emitDeclarationOnly?",
    "options": [
      "Только файлы JavaScript",
      "Исходные карты, но без объявлений",
      "Только файлы объявлений",
      "Только реестр скомпилированных модулей"
    ],
    "correctIndex": 2,
    "explanation": "При emitDeclarationOnly TypeScript записывает файлы .d.ts и пропускает вывод JavaScript. Этот параметр требует включённых declaration или composite.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Что composite включает для проекта, используемого ссылками на проекты?",
    "options": [
      "Отключение проверки типов",
      "Вывод объявлений и инкрементные сборки",
      "Автоматическую публикацию в npm",
      "Слияние глобальных пространств имён"
    ],
    "correctIndex": 1,
    "explanation": "Установка composite принудительно включает вывод объявлений и инкрементную компиляцию. Это требования для проекта, на который могут ссылаться другие проекты.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Какова основная цель tsc --build?",
    "options": [
      "Форматирование исходных файлов",
      "Запуск тестового набора",
      "Генерация только объявлений для одного файла",
      "Инкрементная сборка проектов и их ссылок"
    ],
    "correctIndex": 3,
    "explanation": "Режим сборки читает ссылки на проекты, проверяет актуальность результатов и пересобирает только изменившееся. Это предполагаемый драйвер для много-проектных решений.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "project-references"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Что происходит после вызова функции утверждения (assertion function)?",
    "options": [
      "Вызывающий код продолжает работу с утверждённым типом",
      "Функция возвращает boolean, который нужно проверить",
      "Аргумент расширяется до unknown",
      "Компилятор генерирует объект утверждения во время выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Функция утверждения имеет возвращаемый тип, такой как asserts x is string. После вызова анализ потока управления трактует x как суженный на обычном пути выполнения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Что изменилось в TypeScript 3.7 для рекурсивных псевдонимов типов?",
    "options": [
      "Они были полностью запрещены",
      "Они стали ограничены только интерфейсами",
      "Они стали вычисляться лениво, поэтому самоссылающиеся псевдонимы разрешены",
      "Они требуют тип any"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript 3.7 отложил разрешение псевдонимов типов, чтобы псевдонимы могли ссылаться на себя напрямую. Это упростило выражение рекурсивных форм, таких как деревья JSON.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Что такое параметр типа по умолчанию (default type parameter)?",
    "options": [
      "Параметр, который всегда выводит any",
      "Параметр типа с запасным вариантом на случай, если вывод не может его предоставить",
      "Параметр, чьё значение необязательно во время выполнения",
      "Параметр, объявленный после rest-параметра"
    ],
    "correctIndex": 1,
    "explanation": "Параметр типа может иметь значение по умолчанию, записанное со знаком равенства. Когда ни один кандидат не выведен, компилятор использует этот тип по умолчанию.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Что такое контекстная типизация (contextual typing)?",
    "options": [
      "Добавление аннотаций после компиляции",
      "Вывод типа из имени переменной",
      "Преобразование объединения в пересечение",
      "Вывод типов параметров из ожидаемого типа в месте вызова"
    ],
    "correctIndex": 3,
    "explanation": "Когда выражение функции используется там, где ожидается тип функции, типы параметров поступают извне из ожидаемого типа. Это позволяет callback во многих случаях опускать аннотации.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "callbacks"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Чему должно удовлетворять значение, чтобы присваиваться пересечению двух объектных типов?",
    "options": [
      "Всем членам обоих объектных типов",
      "Любому из двух объектных типов",
      "Только первому объектному типу",
      "Только свойствам с совпадающими именами"
    ],
    "correctIndex": 0,
    "explanation": "Пересечение требует, чтобы значение одновременно удовлетворяло каждому составляющему типу. Для объектных типов это означает предоставление членов, требуемых обоими.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "object-types"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Что означает расширение (widening) литерального типа?",
    "options": [
      "Замена литерала его объединением",
      "Преобразование литерала в строку во время выполнения",
      "Расширение узкого литерального типа до более широкого, такого как string",
      "Удаление литерала из исходного кода"
    ],
    "correctIndex": 2,
    "explanation": "Изменяемые места часто расширяют литеральный тип до его примитивного базового типа. Например, строковый литерал в изменяемом свойстве объекта обычно становится string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "inference"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Что такое гетерогенный enum (heterogeneous enum)?",
    "options": [
      "Enum только с вычисляемыми членами",
      "Enum, содержащий члены разных типов значений",
      "Enum, объявленный внутри функции",
      "Enum без членов"
    ],
    "correctIndex": 1,
    "explanation": "Гетерогенный enum смешивает виды значений членов, такие как строковые и числовые члены. TypeScript разрешает это, хотя однородные enum встречаются чаще.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Каков возвращаемый тип функции, чей switch исчерпывает объединение и выбрасывает исключение в ветви default?",
    "options": [
      "void",
      "undefined",
      "unknown",
      "never"
    ],
    "correctIndex": 3,
    "explanation": "Исчерпывающий switch обрабатывает каждый член объединения, а ветвь default выбрасывает исключение, поэтому обычный возврат невозможен. TypeScript трактует возвращаемый тип функции как never.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "narrowing"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Что описывает сигнатура вызова (call signature) в интерфейсе?",
    "options": [
      "Экземпляры можно вызывать как функции",
      "Интерфейс расширяет класс",
      "Свойство является private",
      "Интерфейс имеет только статические члены"
    ],
    "correctIndex": 0,
    "explanation": "Сигнатура вызова, такая как (n: number): string, делает значения типа интерфейса вызываемыми с заданными формой параметра и возврата. Она полезна для объектов, также несущих свойства.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "interfaces"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Может ли обязательный параметр следовать за необязательным в сигнатуре функции?",
    "options": [
      "Да, если у него есть значение по умолчанию",
      "Да, всегда",
      "Нет, обязательные параметры должны идти перед необязательными",
      "Только в сигнатурах перегрузок"
    ],
    "correctIndex": 2,
    "explanation": "Необязательные параметры и параметры с инициализацией по умолчанию должны идти после всех обязательных параметров. Иначе вызов не мог бы предоставить обязательный аргумент, не предоставив и необязательный.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Что выражает rest-параметр кортежа, такой как ...args: [string, number]?",
    "options": [
      "Любое количество строк",
      "Ровно строку, за которой следует число",
      "Массив строк с необязательными числами",
      "Проверяются только первые два аргумента"
    ],
    "correctIndex": 1,
    "explanation": "Rest-параметр может использовать кортежный тип, чтобы требовать фиксированную последовательность последующих аргументов. Вызовы должны предоставлять эти позиции с совпадающими типами.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Почему сигнатура реализации перегрузки должна быть совместима с каждой перегрузкой?",
    "options": [
      "Поскольку перегрузки генерируются как отдельные функции",
      "Поскольку она становится дополнительной публичной перегрузкой",
      "Поскольку она скрывает имена параметров",
      "Поскольку реализация должна обрабатывать все вызовы, разрешённые перегрузками"
    ],
    "correctIndex": 3,
    "explanation": "Тело реализации — это единственная функция времени выполнения за всеми перегрузками. Типы её параметров и возврата должны быть достаточно широкими, чтобы принимать каждую объявленную форму вызова.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "В чём ключевое различие между индексной сигнатурой и сопоставленным типом?",
    "options": [
      "Индексная сигнатура ограничивает множество возможных ключей, а сопоставленный тип создаёт свойства из набора ключей",
      "Сопоставленный тип работает только во время выполнения",
      "Индексная сигнатура может использовать только строковые ключи",
      "Это идентичный синтаксис с разными именами"
    ],
    "correctIndex": 0,
    "explanation": "Индексная сигнатура даёт один тип значения всему семейству ключей. Сопоставленный тип перебирает конкретное объединение ключей, чтобы создать определённый набор свойств.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "mapped-types"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "При наличии строковой индексной сигнатуры что должны делать явные свойства?",
    "options": [
      "Использовать только числовые имена",
      "Быть объявлены методами",
      "Иметь типы, присваиваемые к типу значения индексной сигнатуры",
      "Отсутствовать в типе"
    ],
    "correctIndex": 2,
    "explanation": "Каждое объявленное свойство также должно соответствовать типу значения индексной сигнатуры. Иначе явное свойство противоречило бы правилу для всех строковых ключей.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Какое ограничение Pick<T, K> накладывает на K?",
    "options": [
      "K должен быть примитивом",
      "K должен расширять keyof T",
      "K должен быть типом функции",
      "K должен быть readonly-ключом"
    ],
    "correctIndex": 1,
    "explanation": "Pick объявлен с K extends keyof T. Любой ключ вне T отклоняется во время компиляции.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "keyof"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Какая форма сопоставленного типа делает каждое свойство readonly?",
    "options": [
      "{ [K in keyof T]: T[K] }",
      "{ [K in keyof T]?: T[K] }",
      "{ [K: keyof T]: T[K] }",
      "{ readonly [K in keyof T]: T[K] }"
    ],
    "correctIndex": 3,
    "explanation": "Модификатор readonly, помещённый перед предложением сопоставленного свойства, делает каждое созданное свойство readonly. Индексированный доступ с T[K] сохраняет исходные типы свойств.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Что делает infer внутри условного типа?",
    "options": [
      "Вводит переменную типа, выводимую из проверяемого типа",
      "Выполняет приведение во время выполнения",
      "Сужает значение в ветви",
      "Помечает тип как необязательный"
    ],
    "correctIndex": 0,
    "explanation": "Ключевое слово infer объявляет переменную типа, значение которой выводится при вычислении условного типа. Оно допустимо только в предложении extends условного типа.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "inference"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Какие встроенные типы работают со строковыми литеральными типами в позициях типов шаблонных литералов?",
    "options": [
      "Array, Promise и Record",
      "Partial, Required и Pick",
      "Uppercase, Lowercase, Capitalize и Uncapitalize",
      "keyof, typeof и satisfies"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript предоставляет четыре встроенных типа манипуляции строками для преобразования типов строковых литералов. Они вычисляются компилятором и не нуждаются во вспомогательных функциях времени выполнения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Расширяет ли satisfies выведенный тип значения?",
    "options": [
      "Да, оно всегда расширяется до проверяемого типа",
      "Нет, оно сохраняет точный выведенный тип при проверке присваиваемости",
      "Только для числовых литералов",
      "Только когда значение является массивом"
    ],
    "correctIndex": 1,
    "explanation": "В отличие от аннотации типа, satisfies не заменяет выведенный тип целевым типом. Оно только проверяет, что выражение подходит цели, сохраняя точность.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "До чего сужает объединение проверка истинности (truthiness check)?",
    "options": [
      "Только до членов объединения с литеральными типами",
      "Всегда до пустого множества",
      "До полного неизменённого объединения",
      "До членов, которые могут быть истинными в истинной ветви"
    ],
    "correctIndex": 3,
    "explanation": "В истинной ветви оператора if TypeScript удаляет члены объединения, которые не могут быть истинными. Это обычно исключает null, undefined, ноль и пустую строку.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "any-unknown-never"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Что сужает оператор in в защитной проверке типа?",
    "options": [
      "Объединение до членов, объявляющих проверяемое свойство",
      "Строку до числа",
      "Объект до примитива",
      "Readonly-свойство до изменяемого"
    ],
    "correctIndex": 0,
    "explanation": "Проверка, что имя свойства находится в объекте, сужает объектный тип до членов объединения, имеющих это свойство. Противоположная ветвь сужает до членов, заведомо не имеющих его.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "В полностью исчерпанном дискриминированном объединении какой тип имеет значение в ветви default?",
    "options": [
      "unknown",
      "any",
      "never",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "После обработки каждого дискриминанта не остаётся ни одного возможного члена объединения. TypeScript сужает значение до never, что обеспечивает исчерпывающие проверки.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Почему явный параметр this не полезен в стрелочной функции?",
    "options": [
      "Стрелочные функции не могут иметь параметров",
      "Стрелочные функции захватывают this из охватывающей области видимости",
      "Стрелочные функции нельзя присваивать переменным",
      "Стрелочные функции всегда async"
    ],
    "correctIndex": 1,
    "explanation": "У стрелочных функций нет собственной привязки this. Они захватывают this лексически, поэтому параметр this не может описывать для них динамического получателя.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "В чём преимущество типизации возвращаемого значения callback как void?",
    "options": [
      "Это заставляет callback возвращать только undefined",
      "Это делает callback асинхронным",
      "Это запрещает передавать именованные функции",
      "Это разрешает передавать функции, возвращающие любое значение"
    ],
    "correctIndex": 3,
    "explanation": "Тип callback с возвращаемым void означает, что вызывающий код игнорирует результат. Функции, возвращающие значения, по-прежнему присваиваемы этому типу callback.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Чему равен выводимый тип v?\n\n```\nfunction first<T extends { length: number }>(x: T) {\n  return x.length;\n}\nconst v = first([1, 2]);\n```",
    "options": [
      "T[]",
      "number",
      "string",
      "Ошибка компиляции: у number нет length"
    ],
    "correctIndex": 1,
    "explanation": "Массив удовлетворяет ограничению по length, поэтому для T выводится number[]. Свойство x.length имеет тип number, значит v тоже имеет тип number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "inference"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nfunction f(this: { n: number }) {\n  return this.n;\n}\nf();\n```",
    "options": [
      "Возвращается undefined",
      "Возвращается 0",
      "Ошибка возникает только во время выполнения",
      "Ошибка компиляции: контекст this несовместим"
    ],
    "correctIndex": 3,
    "explanation": "Параметр this требует получателя со свойством n числового типа. Голый вызов предоставляет получателя типа void, который не удовлетворяет этому требованию.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Чему равно значение result?\n\n```\nconst nums = [1, 2, 3];\nconst result = nums.filter((n) => n > 1).length;\n```",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "Функция обратного вызова сохраняет 2 и 3, потому что оба значения больше 1. Длина отфильтрованного массива равна 2.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "inference"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Чему равен выводимый тип y?\n\n```\ntype Point = { x: number; y?: number };\nconst p: Point = { x: 1 };\nconst y = p.y?.toFixed(1);\n```",
    "options": [
      "number",
      "string",
      "string | undefined",
      "Ошибка компиляции: y может отсутствовать"
    ],
    "correctIndex": 2,
    "explanation": "Необязательная цепочка (optional chaining) сокращается до undefined, когда y отсутствует. В противном случае toFixed возвращает строку, поэтому результат имеет тип string | undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "inference"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Чему равен выводимый тип value?\n\n```\nconst dict: { [key: string]: number | undefined } = {};\nconst value = dict.missing;\n```",
    "options": [
      "number",
      "number | undefined",
      "undefined",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "Чтение через строковую индексную сигнатуру имеет объявленный тип значения. Поскольку в него включён undefined, результатом будет number | undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "inference"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Какие члены имеет ro?\n\n```\ntype M<T> = { readonly [K in keyof T]?: T[K] };\ntype ro = M<{ a: number }>;\n```",
    "options": [
      "Обязательный изменяемый член a типа number",
      "Нет членов, потому что набор ключей пуст",
      "Индексная сигнатура для всех ключей",
      "Необязательный член a типа number только для чтения"
    ],
    "correctIndex": 3,
    "explanation": "Отображение по keyof даёт свойство a, после чего применяются модификаторы readonly и вопросительный знак. Чтения этого свойства при включённом strictNullChecks включают undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Чему равен тип P?\n\n```\ntype Base = { a: number; b?: string };\ntype P = Required<Base>;\n```",
    "options": [
      "{ a: number; b: string }",
      "{ a?: number; b?: string }",
      "{ readonly a: number; readonly b: string }",
      "{ a: number }"
    ],
    "correctIndex": 0,
    "explanation": "Required убирает необязательный модификатор у каждого свойства. Свойство b остаётся в типе, но теперь становится обязательным.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Чему равен выводимый тип T?\n\n```\ntype E<T> = T extends string | number ? T : never;\ntype T = E<boolean>;\n```",
    "options": [
      "boolean",
      "string | number",
      "never",
      "unknown"
    ],
    "correctIndex": 2,
    "explanation": "Тип boolean не расширяет string и не расширяет number. Поэтому условный тип выбирает свою ложную ветвь, которой является never.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Чему равен выводимый тип U?\n\n```\ntype U = Uppercase<\"on\" | \"off\">;\n```",
    "options": [
      "\"on\" | \"off\"",
      "\"ON\" | \"OFF\"",
      "string",
      "\"On\" | \"Off\""
    ],
    "correctIndex": 1,
    "explanation": "Встроенный тип Uppercase применяется к каждому члену объединения. Результатом является объединение двух литералов в верхнем регистре.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Чему равен выводимый тип K?\n\n```\ntype K = keyof { [key: string]: number };\n```",
    "options": [
      "never",
      "\"key\"",
      "number",
      "string | number"
    ],
    "correctIndex": 3,
    "explanation": "Строковая индексная сигнатура допускает строковые ключи и ключи, похожие на числа. TypeScript сообщает о типе string | number для её keyof.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "index-signatures"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Чему равен выводимый тип T?\n\n```\nconst cfg = { retries: 3, mode: \"fast\" as const };\ntype T = typeof cfg;\n```",
    "options": [
      "{ retries: number; mode: \"fast\" }",
      "{ retries: 3; mode: \"fast\" }",
      "{ retries: number; mode: string }",
      "{ retries: 3; mode: string }"
    ],
    "correctIndex": 0,
    "explanation": "Изменяемое свойство объекта retries расширяется до number. Утверждение as const для mode сохраняет это свойство как литеральный тип fast.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "inference"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nconst c = { port: 80, host: \"localhost\" } satisfies { port: number };\nc.port = \"80\";\n```",
    "options": [
      "Компилируется, потому что satisfies устанавливает для port тип string",
      "Во время выполнения возвращается 80",
      "Ошибка компиляции: string не присваивается number",
      "Ошибка компиляции: в проверяемом типе отсутствует host"
    ],
    "correctIndex": 2,
    "explanation": "Выражение satisfies проверяет объект, но сохраняет выводимый тип number для port. Лишнее свойство host разрешено, поскольку проверяемый тип его не запрещает.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "object-types"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Чему равен тип x в финальном return?\n\n```\nfunction f(x: string | number | boolean) {\n  if (typeof x === \"string\" || typeof x === \"number\") return x;\n  return x;\n}\n```",
    "options": [
      "string | number",
      "boolean",
      "string | number | boolean",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "Ранний return исключает string и number из объединения. В финальной ветви остаётся только boolean.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nfunction isArr(x: unknown): x is number[] {\n  return Array.isArray(x) && x.every((n) => typeof n === \"number\");\n}\nlet v: unknown = [\"a\"];\nif (isArr(v)) v[0].toFixed(1);\n```",
    "options": [
      "Ошибка компиляции: Array.isArray возвращает только boolean",
      "Ошибка компиляции: предикат не может использовать Array.isArray",
      "Ошибка возникает во время компиляции, потому что v имеет тип unknown",
      "Компилируется, и внутри if для v тип сужается до number[]"
    ],
    "correctIndex": 3,
    "explanation": "Определённый пользователем предикат сужает тип v внутри охраняемой ветви. Во время выполнения значение содержит строку, поэтому эта ветвь здесь не выполнилась бы.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Чему равен тип sh в ветви default?\n\n```\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number };\nfunction f(sh: Shape) {\n  switch (sh.kind) {\n    case \"circle\": return sh.r;\n    case \"square\": return sh.s;\n    default: return sh;\n  }\n}\n```",
    "options": [
      "never",
      "Shape",
      "unknown",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Оба возможных значения дискриминанта обработаны до ветви default. Ни одного члена объединения не остаётся, поэтому тип sh сужается до never.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nclass A {\n  protected x = 1;\n}\nconst a = new A();\na.x;\n```",
    "options": [
      "Возвращается 1",
      "Возвращается undefined",
      "Ошибка компиляции: защищённые члены здесь недоступны",
      "Выводится имя свойства"
    ],
    "correctIndex": 2,
    "explanation": "Защищённый член доступен только внутри объявившего его класса и производных классов. Обычная переменная вне иерархии классов не может его прочитать.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Что происходит при вызове run?\n\n```\nabstract class Base {\n  abstract run(): void;\n  log() { console.log(\"ok\"); }\n}\nclass Impl extends Base {\n  run() { this.log(); }\n}\nnew Impl().run();\n```",
    "options": [
      "Ошибка компиляции: абстрактные классы не могут определять конкретные методы",
      "Выводится ok",
      "Ошибка компиляции: Impl должен реализовать log",
      "Возникает исключение, потому что run является абстрактным"
    ],
    "correctIndex": 1,
    "explanation": "Абстрактный класс может предоставлять конкретные методы наряду с абстрактными. Impl реализует run, и вызов доходит до унаследованного метода log.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Что экспортируется из этого модуля?\n\n```\nexport const a = 1;\nconst b = 2;\nexport default a;\n```",
    "options": [
      "Только b",
      "И a, и b как именованные экспорты",
      "Ничего, потому что default скрывает именованные экспорты",
      "Именованный экспорт a и экспорт по умолчанию со значением 1"
    ],
    "correctIndex": 3,
    "explanation": "Ключевое слово export у a делает его именованным экспортом. Конструкция export default также делает значение a доступным как экспорт по умолчанию.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Что позволяет это объявление?\n\n```\ndeclare module \"legacy-lib\" {\n  export function run(): void;\n}\n```",
    "options": [
      "Типизированные импорты run из legacy-lib без реализации",
      "Реализация run во время выполнения",
      "Класс с именем module",
      "Автоматическое включение исходного кода библиотеки"
    ],
    "correctIndex": 0,
    "explanation": "Объявление окружающего (ambient) модуля предоставляет информацию о типах для существующего модуля. Оно не создаёт реализацию во время выполнения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Чему равно o.value?\n\n```\nnamespace Utils {\n  export const value = 2;\n}\nconst o = { value: Utils.value };\n```",
    "options": [
      "0",
      "1",
      "2",
      "Ошибка компиляции: пространства имён не могут иметь членов const"
    ],
    "correctIndex": 2,
    "explanation": "Экспортированная константа внутри пространства имён хранит значение 2. Чтение Utils.value даёт это значение для свойства объекта.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Что происходит с этой конфигурацией?\n\n```\nconst x: number = 1;\n{\n  \"compilerOptions\": { \"strict\": true },\n  \"include\": [\"app.ts\"]\n}\n```",
    "options": [
      "app.ts пропускается, потому что включён strict",
      "app.ts проверяется с включённым строгим режимом",
      "Выдаются только файлы объявлений",
      "const x выдаётся, но не проверяется на типы"
    ],
    "correctIndex": 1,
    "explanation": "Поле include выбирает app.ts как входной файл. Параметр компилятора strict включает семейство строгих проверок для этого файла.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "strict-mode"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Что происходит, когда strict равен true?\n\n```\nclass C {\n  x: number;\n}\n```",
    "options": [
      "Для x выводится тип any",
      "x инициализируется значением 0",
      "Класс становится абстрактным",
      "Ошибка компиляции: свойство x не имеет инициализатора и не является определённо присвоенным"
    ],
    "correctIndex": 3,
    "explanation": "Строгий режим включает strictPropertyInitialization. Свойство, объявленное как number, должно быть инициализировано при объявлении или в конструкторе.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "classes"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "О чём здесь сообщает noUnusedLocals?\n\n```\nconst used = 1;\nconst unused = 2;\nconsole.log(used);\n```",
    "options": [
      "unused объявлена, но никогда не читается",
      "used объявлена, но никогда не читается",
      "Отсутствует аннотация типа у used",
      "Объект console имеет тип unknown"
    ],
    "correctIndex": 0,
    "explanation": "Переменная used читается вызовом console.log. У переменной unused нет чтений, поэтому noUnusedLocals помечает её.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Что выдаётся для этого файла, когда emitDeclarationOnly равен true?\n\n```\nexport const n = 1;\n```",
    "options": [
      "Только n.js",
      "И n.js, и n.d.ts",
      "Только файл объявлений с экспортируемой n",
      "Вообще никакого вывода"
    ],
    "correctIndex": 2,
    "explanation": "Режим выдачи только объявлений записывает файлы объявлений и пропускает вывод JavaScript. Экспортированная константа описана в сгенерированном файле объявлений.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Какая настройка проекта обязательна для сборок со ссылками?\n\n```\nexport const build = true;\n{\n  \"compilerOptions\": { \"composite\": true }\n}\n```",
    "options": [
      "allowJs",
      "composite",
      "noEmitHelpers",
      "preserveConstEnums"
    ],
    "correctIndex": 1,
    "explanation": "Ссылаемый проект должен иметь для composite значение true. Эта настройка заставляет выдавать объявления и информацию для инкрементной сборки в режиме build.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Какая команда собирает эту настройку инкрементно?\n\n```\nexport const ready = true;\n{\n  \"files\": [],\n  \"references\": [{ \"path\": \"./app\" }]\n}\n```",
    "options": [
      "tsc --noEmit",
      "tsc --init",
      "Только tsc --watch",
      "tsc --build"
    ],
    "correctIndex": 3,
    "explanation": "Режим сборки следует ссылкам на проекты и проверяет, какие выводы нужно перестроить. Стандартной точкой входа является команда tsc --build.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "project-references"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Чему равен выводимый тип n?\n\n```\nfunction assertString(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new Error(\"bad\");\n}\nlet v: unknown = \"ok\";\nassertString(v);\nconst n = v.length;\n```",
    "options": [
      "number",
      "string",
      "unknown",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "Функция-утверждение сужает тип v до string после вызова. Свойство length у строки имеет тип number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Чему равен выводимый тип node?\n\n```\ntype Node = { value: number; next?: Node };\nconst node: Node = { value: 1, next: { value: 2 } };\n```",
    "options": [
      "{ value: number }",
      "any",
      "Node",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "Аннотация присваивает node рекурсивный тип Node. Вложенный объект проверяется по тому же типу для необязательного свойства next.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Что выводится для pair?\n\n```\nfunction makePair<T>(a: T, b: T): [T, T] {\n  return [a, b];\n}\nconst pair = makePair(1, 2);\n```",
    "options": [
      "number[]",
      "[number, number]",
      "[1, 2]",
      "[unknown, unknown]"
    ],
    "correctIndex": 1,
    "explanation": "Оба аргумента выводят T как number. Объявленный возвращаемый кортеж затем имеет две позиции типа number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Чему равен контекстный тип n?\n\n```\nfunction run(cb: (n: number) => string) {}\nrun((n) => n.toFixed(1));\n```",
    "options": [
      "any",
      "string",
      "number | string",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "Ожидаемая сигнатура обратного вызова присваивает n тип number. Тело обратного вызова возвращает строку, что соответствует ожидаемому типу результата.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "callbacks"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\ntype A = { kind: \"a\"; x: number };\ntype B = { kind: \"b\"; y: number };\nconst c: A & B = { kind: \"a\", x: 1, y: 2 };\n```",
    "options": [
      "Ошибка компиляции: kind должен одновременно удовлетворять \"a\" и \"b\"",
      "Компилируется, потому что y лишний",
      "Компилируется, и kind становится типом string",
      "Ошибка компиляции: пересечения не могут содержать литералы"
    ],
    "correctIndex": 0,
    "explanation": "Пересечение требует, чтобы kind одновременно был литералом a и литералом b. Такая комбинация является never, поэтому объектный литерал отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "literals"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Чему равен выводимый тип v?\n\n```\nlet v = { status: \"ok\" };\nv.status = \"error\";\n```",
    "options": [
      "{ status: \"ok\" }",
      "{ status: \"error\" }",
      "{ status: string }",
      "Ошибка компиляции: status доступен только для чтения"
    ],
    "correctIndex": 2,
    "explanation": "Изменяемое свойство объекта расширяет свой строковый литеральный инициализатор до string. Поэтому присваивание другой строки разрешено.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "inference"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Чему равно значение x?\n\n```\nenum E { A = 1, B = A + 2 }\nconst x: E = E.B;\n```",
    "options": [
      "1",
      "3",
      "2",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Член B вычисляется как предыдущий член A плюс 2. Его значение равно 3.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nfunction exhaustive(x: \"a\" | \"b\"): never {\n  if (x === \"a\") throw new Error(\"a\");\n  if (x === \"b\") throw new Error(\"b\");\n}\nexhaustive(\"a\");\n```",
    "options": [
      "Ошибка компиляции: не все пути кода возвращают значение",
      "Ошибка компиляции: never не может быть возвращаемым типом",
      "Во время выполнения возвращается undefined",
      "Компилируется, потому что каждый путь завершается исключением"
    ],
    "correctIndex": 3,
    "explanation": "Оба члена объединения ведут к выбросу исключения, поэтому функция никогда не возвращается обычным образом. Это удовлетворяет явной аннотации возвращаемого типа never.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "narrowing"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Чему равен выводимый тип handler?\n\n```\ntype Handler = { (n: number): string };\nconst handler: Handler = (n) => n.toFixed(0);\n```",
    "options": [
      "(n: number) => string",
      "(n: number) => number",
      "(n: string) => string",
      "any"
    ],
    "correctIndex": 0,
    "explanation": "Сигнатура вызова задаёт тип параметра number, а toFixed возвращает строку. Поэтому аннотированная переменная имеет этот тип функции.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "inference"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nfunction f(a?: number, b: number) {\n  return a + b;\n}\n```",
    "options": [
      "Компилируется, и для b по умолчанию устанавливается 0",
      "Компилируется, потому что необязательные параметры можно пропускать в любом месте",
      "Ошибка компиляции: обязательный параметр не может следовать за необязательным параметром",
      "Ошибка компиляции: a должен быть инициализирован"
    ],
    "correctIndex": 2,
    "explanation": "Необязательный параметр должен идти после всех обязательных параметров. Здесь обязательный b следует за необязательным a, что недопустимо.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Чему равен выводимый тип r?\n\n```\nfunction f(...rest: [string, number]) {\n  return rest;\n}\nconst r = f(\"a\", 1);\n```",
    "options": [
      "(string | number)[]",
      "[string, number]",
      "string[]",
      "[string, number?]"
    ],
    "correctIndex": 1,
    "explanation": "Параметр rest в виде кортежа сохраняет точную последовательность завершающих типов аргументов. Вызов передаёт строку и число, поэтому r является кортежем из двух элементов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "inference"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nfunction f(x: string): number;\nfunction f(x: number): string;\nfunction f(x: string | number): string | number {\n  return typeof x === \"string\" ? x.length : String(x);\n}\nconst r = f(true);\n```",
    "options": [
      "r имеет тип string",
      "r имеет тип number",
      "r имеет тип string | number",
      "Ошибка компиляции: ни одна перегрузка не соответствует boolean"
    ],
    "correctIndex": 3,
    "explanation": "Вызывающие видят только две сигнатуры перегрузок, и ни одна из них не принимает boolean. Сигнатура реализации не входит в публичный набор перегрузок.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\ntype P = { x: number };\nconst p: P = { x: 1, y: 2 };\n```",
    "options": [
      "Ошибка компиляции: объектный литерал может содержать только известные свойства",
      "Компилируется, и y игнорируется",
      "Компилируется, и y добавляется к P",
      "Ошибка компиляции: x должен быть строкой"
    ],
    "correctIndex": 0,
    "explanation": "Проверка избыточных свойств отклоняет неизвестные свойства в объектном литерале, присваиваемом типу без индексной сигнатуры. Свойство y не объявлено в P.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "index-signatures"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nconst d: { [key: string]: number } = { a: 1 };\nd.b = \"2\";\n```",
    "options": [
      "Компилируется, потому что b новое",
      "Во время выполнения возвращается 2",
      "Ошибка компиляции: string не присваивается number",
      "Ошибка компиляции: индексные сигнатуры доступны только для чтения"
    ],
    "correctIndex": 2,
    "explanation": "Каждая запись через строковую индексную сигнатуру должна использовать объявленный тип значения. Строку нельзя присвоить туда, где требуется number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Чему равен выводимый тип R?\n\n```\ntype R = Readonly<Pick<{ a: number; b: string }, \"a\">>;\n```",
    "options": [
      "{ a: number }",
      "{ readonly a: number }",
      "{ readonly a: number; readonly b: string }",
      "{ a?: number }"
    ],
    "correctIndex": 1,
    "explanation": "Сначала Pick выбирает свойство a. Затем Readonly помечает выбранное свойство как доступное только для чтения, сохраняя его тип number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Чему равен выводимый тип M?\n\n```\ntype M = { [K in \"a\" | \"b\"]: K };\n```",
    "options": [
      "{ a: string; b: string }",
      "{ a: \"b\"; b: \"a\" }",
      "string[]",
      "{ a: \"a\"; b: \"b\" }"
    ],
    "correctIndex": 3,
    "explanation": "Отображённый тип создаёт по одному свойству для каждого ключа в объединении. Тип значения — это сам ключ, поэтому каждое свойство содержит собственный литеральный ключ.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "literals"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Чему равен выводимый тип U?\n\n```\ntype Unwrap<T> = T extends Array<infer E> ? E : T;\ntype U = Unwrap<string[]>;\n```",
    "options": [
      "string",
      "string[]",
      "never",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "Проверяемый тип соответствует Array<infer E>, поэтому для E выводится string. Условный тип возвращает этот выведенный тип элемента.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "inference"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Чему равен выводимый тип P?\n\n```\ntype P = Capitalize<\"click\" | \"hover\">;\n```",
    "options": [
      "\"click\" | \"hover\"",
      "string",
      "\"Click\" | \"Hover\"",
      "\"CLICK\" | \"HOVER\""
    ],
    "correctIndex": 2,
    "explanation": "Встроенный тип Capitalize приводит первый символ каждого строкового литерального члена к верхнему регистру. Остальные символы он не меняет.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Чему равен выводимый тип c?\n\n```\nconst c = { a: 1, b: \"x\" } satisfies Record<string, number | string>;\n```",
    "options": [
      "Record<string, number | string>",
      "{ a: number; b: string }",
      "{ a: 1; b: \"x\" }",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "Конструкция satisfies проверяет объект по типу Record, но сохраняет его собственную выведенную форму. Изменяемые свойства объекта расширяют свои литеральные инициализаторы, что даёт number и string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "utility-types"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Чему равен тип x после проверки?\n\n```\nfunction f(x: string | null) {\n  if (!x) return;\n  return x.length;\n}\n```",
    "options": [
      "string | null",
      "null",
      "never",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "Return из ложной ветви удаляет null из объединения. В коде после проверки остаётся тип string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nfunction isDate(x: unknown): x is Date {\n  return x instanceof Date;\n}\nlet v: unknown = new Date();\nif (isDate(v)) v.toISOString();\n```",
    "options": [
      "Компилируется, и внутри if тип v сужается до Date",
      "Ошибка компиляции: instanceof запрещён в предикатах",
      "Ошибка компиляции: unknown не может хранить Date",
      "Тип v сужается только до object"
    ],
    "correctIndex": 0,
    "explanation": "Возвращаемый тип-предикат сужает v до Date, когда функция возвращает true. Вызов метода Date внутри ветви затем допустим.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Чему равен выводимый тип r?\n\n```\ntype Msg = { type: \"text\"; body: string } | { type: \"image\"; url: string };\nfunction f(m: Msg) {\n  if (m.type === \"image\") return m.url;\n  return m.body;\n}\nconst r = f({ type: \"text\", body: \"hi\" });\n```",
    "options": [
      "\"hi\"",
      "string | undefined",
      "string",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "Проверка дискриминанта сужает ветвь image до её свойства url, а оставшуюся ветвь — до body. Оба возвращаемых выражения являются строками, поэтому r имеет тип string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nconst obj = {\n  n: 1,\n  get(this: { n: number }) { return this.n; }\n};\nconst get = obj.get;\nget();\n```",
    "options": [
      "Возвращается 1",
      "Ошибка компиляции: у извлечённой функции несовместимый контекст this",
      "Возвращается undefined",
      "Выводится тело метода"
    ],
    "correctIndex": 1,
    "explanation": "Извлечение метода теряет его исходного получателя. Голый вызов имеет контекст this типа void, который не соответствует объявленному типу this.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Чему равно значение total?\n\n```\nfunction apply(cb: (n: number) => number) {\n  return cb(3);\n}\nconst total = apply((n) => n * n) + apply((n) => n + 1);\n```",
    "options": [
      "10",
      "12",
      "6",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "Первый обратный вызов получает 3 и возвращает 9. Второй возвращает 4, поэтому сумма, сохранённая в total, равна 13.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Что такое параметр-свойство (parameter property) в классе TypeScript?",
    "options": [
      "Свойство, объявленное только геттером",
      "Свойство, тип которого всегда unknown",
      "Свойство, тип которого выводится из декоратора",
      "Параметр конструктора, помеченный public, private, protected или readonly, который также создаёт свойство"
    ],
    "correctIndex": 3,
    "explanation": "Пометка параметра конструктора модификатором доступа или readonly одновременно объявляет и инициализирует свойство экземпляра из аргумента. Это избавляет от необходимости писать отдельное поле и присваивание.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Что запрещает модификатор readonly у свойства класса?",
    "options": [
      "Присваивание после создания экземпляра, за исключением конструктора",
      "Чтение свойства извне класса",
      "Наследование от содержащего класса",
      "Использование свойства как аргумента типа"
    ],
    "correctIndex": 0,
    "explanation": "Свойство readonly можно инициализировать при его объявлении или в конструкторе, но более поздние присваивания являются ошибками. Само по себе оно не меняет видимость.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Какой уровень доступа по умолчанию имеет член класса, если модификатор не указан?",
    "options": [
      "private",
      "protected",
      "public",
      "internal"
    ],
    "correctIndex": 2,
    "explanation": "Члены по умолчанию являются публичными, поэтому их можно читать и записывать везде, где виден класс. Явное ключевое слово public документирует то же поведение.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Какой модификатор разрешает доступ из объявившего класса и его подклассов, но не из несвязанного кода?",
    "options": [
      "readonly",
      "public",
      "private",
      "protected"
    ],
    "correctIndex": 3,
    "explanation": "Модификатор protected разрешает доступ через экземпляры объявившего класса или его подклассов. Несвязанный код не может читать или записывать защищённый член.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Чем поле # private отличается от члена, объявленного ключевым словом private?",
    "options": [
      "Поле # полностью стирается из сгенерированного JavaScript",
      "Ключевое слово private обеспечивает конфиденциальность во время выполнения, а # — нет",
      "Поле # использует синтаксис приватных полей JavaScript и недоступно извне тела класса, а private проверяется только проверяльщиком типов",
      "Ключевое слово private работает только на статических членах"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript private стирается и проверяется только во время проверки типов, поэтому доступ через скобки может обойти его во время выполнения. Поля JavaScript с # проверяются во время выполнения и не являются свойствами со строковыми ключами.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Что происходит при попытке создать экземпляр абстрактного класса через new?",
    "options": [
      "Создаётся экземпляр с абстрактными методами, установленными в undefined",
      "Компилируется только в строгом режиме",
      "Возвращается конструктор подкласса",
      "Возникает ошибка компиляции"
    ],
    "correctIndex": 3,
    "explanation": "Абстрактные классы предназначены только как базовые классы, поэтому new для такого класса является ошибкой компиляции. Вместо этого нужно создавать конкретный подкласс.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Что задаёт объявление абстрактного метода?",
    "options": [
      "Приватную реализацию, общую для подклассов",
      "Статический метод, который нельзя переопределить",
      "Сигнатуру, которую должен реализовать каждый конкретный подкласс",
      "Метод, тело которого генерируется во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Абстрактный метод объявляет только сигнатуру, без тела. Конкретные производные классы должны предоставить реализацию с совместимой сигнатурой.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "При включённом experimentalDecorators что TypeScript генерирует для применения классического декоратора метода?",
    "options": [
      "Вызов __metadata(...), заменяющий тело метода",
      "Вызов __decorate(...), передающий декоратор, цель, ключ свойства и дескриптор",
      "Аннотацию только на уровне типов, стираемую из сгенерированного JavaScript",
      "Сгенерированный подкласс, переопределяющий декорированный метод при каждом вызове"
    ],
    "correctIndex": 1,
    "explanation": "Генерация классических декораторов использует вспомогательную функцию __decorate (встроенную или импортируемую из tslib) с декораторами, целью, ключом свойства и дескриптором или конструктором. Эта функция применяет декораторы при вычислении объявления, а декоратор метода может вернуть замещающий дескриптор; __metadata — отдельная вспомогательная функция для метаданных времени проектирования.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Что такое фабрика декораторов?",
    "options": [
      "Декоратор, применяемый только к параметрам",
      "Функция, которая принимает аргументы и возвращает функцию декоратора для применения",
      "Встроенный декоратор, создающий класс",
      "Параметр компилятора, генерирующий декораторы"
    ],
    "correctIndex": 1,
    "explanation": "Запись @factory(options) сначала вызывает factory с этими опциями, затем применяет возвращённую функцию как декоратор. Этот шаблон позволяет настраивать декораторы.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Какая опция tsconfig включает устаревший синтаксис декораторов, поддерживаемый TypeScript?",
    "options": [
      "experimentalDecorators",
      "declaration",
      "emitDecoratorMetadata",
      "allowSyntheticDefaultImports"
    ],
    "correctIndex": 0,
    "explanation": "Опция experimentalDecorators включает классическую генерацию и проверку декораторов. emitDecoratorMetadata — это отдельная опция, добавляющая метаданные типов времени проектирования.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "tsconfig"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Чем становится в TypeScript файл с экспортом или импортом на верхнем уровне?",
    "options": [
      "Скриптом с общими глобальными переменными",
      "Файлом окружающих (ambient) объявлений",
      "Модулем с собственной областью видимости",
      "Пространством имён, автоматически объединённым с глобальной областью"
    ],
    "correctIndex": 2,
    "explanation": "Любой файл, содержащий импорт или экспорт на верхнем уровне, является модулем, поэтому его объявления не являются глобальными. Другие файлы должны импортировать то, что им нужно.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Что делает import type { T } из модуля?",
    "options": [
      "Импортирует T как значение времени выполнения и как тип",
      "Копирует реализацию T в текущий файл",
      "Переименовывает T в локальную переменную с именем type",
      "Импортирует T только для позиций типов, и он стирается из сгенерированного JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "Предложение import type можно использовать только в позициях типов, и оно удаляется при генерации. Это выражает то, что зависимость во время выполнения не нужна.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules",
      "type-annotations"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Как импортируется экспорт по умолчанию без именованной привязки?",
    "options": [
      "import { default as name } — единственная форма",
      "export name из модуля",
      "require name из модуля",
      "import name из модуля"
    ],
    "correctIndex": 3,
    "explanation": "Экспорт по умолчанию можно импортировать под любым локальным именем с помощью импорта по умолчанию. Его также можно импортировать явно как import { default as name }.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Каков эффект export * из другого модуля?",
    "options": [
      "Он повторно экспортирует все именованные экспорты этого модуля, но не его экспорт по умолчанию",
      "Он копирует текст исходного файла в текущий файл",
      "Он делает этот модуль глобальным скриптом",
      "Он повторно экспортирует только экспорт по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "Повторный экспорт через звёздочку пробрасывает каждый именованный экспорт целевого модуля. Экспорт по умолчанию намеренно исключён и должен повторно экспортироваться отдельно.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Какова основная цель файла объявлений .d.ts?",
    "options": [
      "Содержать исполняемый код приложения",
      "Описывать типы существующей библиотеки JavaScript без тел реализации",
      "Настраивать сборщик модулей",
      "Хранить скомпилированный вывод JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "Файлы объявлений объявляют форму значений, типов и модулей, не содержат реализации во время выполнения. Они позволяют TypeScript проверять код, использующий обычный JavaScript.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Что делает модификатор declare в файле объявлений?",
    "options": [
      "Он выдаёт заглушку во время выполнения для объявления",
      "Он помечает символ как устаревший",
      "Он вводит объявление, которое предполагается существующим где-то ещё, без генерируемого кода",
      "Он вынуждает символ быть приватным"
    ],
    "correctIndex": 2,
    "explanation": "Конструкция declare вводит окружающее (ambient) объявление и сообщает проверяльщику, что значение или модуль существует во время выполнения, без генерации кода для него.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Что предоставляет окружающее объявление модуля, такое как declare module для библиотеки?",
    "options": [
      "Описание экспортов модуля, для которого нет доступных типов",
      "Реализацию библиотеки, написанную на TypeScript",
      "Скрипт сборки для библиотеки",
      "Переименование библиотеки в другой пакет"
    ],
    "correctIndex": 0,
    "explanation": "Объявления окружающих модулей описывают форму внешнего модуля, чтобы импорты можно было типизировать, даже когда пакет не поставляется с файлом объявлений. Они не выдают JavaScript.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Для чего в первую очередь используется пространство имён TypeScript?",
    "options": [
      "Для объявления объединения объектных типов",
      "Для определения generic-ограничения",
      "Для замены ES-модулей во всём новом коде",
      "Для организации объявлений в именованную область видимости и группировки связанных экспортов"
    ],
    "correctIndex": 3,
    "explanation": "Пространства имён группируют связанные значения и типы под одним именем и могут разделяться между файлами. Для нового кода обычно предпочтительнее ES-модули.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Какие члены пространства имён видны извне его?",
    "options": [
      "Все члены по умолчанию",
      "Только статические члены",
      "Только члены, помеченные public",
      "Только члены, помеченные export"
    ],
    "correctIndex": 3,
    "explanation": "Внутри пространства имён члены должны быть экспортированы, чтобы быть доступными через имя пространства. Неэкспортированные члены остаются приватными для пространства имён.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Что делает директива ссылки с тройным слешем и атрибутом path?",
    "options": [
      "Импортирует экспорт по умолчанию во время выполнения",
      "Выдаёт оператор импорта JavaScript",
      "Добавляет другой файл к компиляции и делает его объявления видимыми",
      "Объявляет глобальную переменную"
    ],
    "correctIndex": 2,
    "explanation": "Ссылка с тройным слешем указывает компилятору включить другой файл, что полезно для упорядочивания файлов объявлений. Это отличается от импорта во время выполнения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "declaration-files"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Где параметры компилятора находятся в файле tsconfig.json?",
    "options": [
      "Только в массиве files",
      "Под объектом scripts",
      "Под объектом compilerOptions",
      "В отдельном поле typescript в package.json"
    ],
    "correctIndex": 2,
    "explanation": "Объект compilerOptions содержит такие настройки, как target, module и strict. Массивы include и exclude выбирают, какие файлы входят в программу.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Что управляет массив include в tsconfig.json?",
    "options": [
      "Какие пакеты устанавливаются",
      "Какие файлы входят в компиляцию",
      "Какие возможности JavaScript выдаются",
      "Какая тема редактора используется"
    ],
    "correctIndex": 1,
    "explanation": "Параметр include использует glob-шаблоны для выбора исходных файлов программы. Затем exclude может удалить файлы, соответствующие include.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Что делает расширение другого файла tsconfig?",
    "options": [
      "Запускает базовую конфигурацию как скрипт",
      "Объединяет исходные файлы в один файл",
      "Наследует базовые опции, которые дочерняя конфигурация может переопределить",
      "Отключает проверку типов в базовой конфигурации"
    ],
    "correctIndex": 2,
    "explanation": "Поле extends загружает другой файл конфигурации и объединяет его опции с текущими, при этом локальные настройки имеют приоритет.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Что делает флаг компилятора strict?",
    "options": [
      "Отключает все сообщения об ошибках",
      "Влияет только на форматирование сгенерированного JavaScript",
      "Включает декораторы",
      "Включает семейство опций строгой проверки типов"
    ],
    "correctIndex": 3,
    "explanation": "Параметр strict включает такие опции, как noImplicitAny, strictNullChecks, strictFunctionTypes и strictPropertyInitialization. Отдельные опции по-прежнему можно отключить.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "tsconfig"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "При включённом strictNullChecks каков тип значения необязательного свойства при его чтении?",
    "options": [
      "Объявленный тип, объединённый с undefined",
      "Всегда только объявленный тип без undefined",
      "unknown",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "Необязательное свойство может отсутствовать, поэтому его чтение даёт объявленный тип плюс undefined. Перед использованием нужен охранник или необязательная цепочка.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Какую ошибку сообщает noImplicitAny?",
    "options": [
      "Неиспользуемый импорт",
      "Переменную или параметр, тип которых можно вывести только как any",
      "Отсутствующий оператор return в функции void",
      "Член перечисления без значения"
    ],
    "correctIndex": 1,
    "explanation": "Параметр noImplicitAny сообщает об объявлениях, где TypeScript иначе тихо выбрал бы any. Добавление аннотации или улучшение вывода разрешает это.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Что strictFunctionTypes требует для позиций параметров функции?",
    "options": [
      "Параметры всегда бивариантны",
      "Возвращаемые типы игнорируются",
      "Функция, принимающая более широкий тип параметра, присваивается туда, где ожидается более узкий, но не наоборот",
      "Все параметры должны быть необязательными"
    ],
    "correctIndex": 2,
    "explanation": "Параметры функций проверяются контрвариантно: обработчик, принимающий больше, безопасен там, где ожидается обработчик, принимающий меньше. Методы освобождены от этой более строгой проверки.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "function-types"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Что управляет опция компилятора target?",
    "options": [
      "Каталог, куда записывается вывод",
      "Менеджер пакетов модулей",
      "Максимальное число сообщаемых ошибок",
      "Версию ECMAScript сгенерированного JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "Параметр target выбирает языковую версию JavaScript для вывода, поэтому новый синтаксис может быть понижен (downleveled). Он также влияет на библиотеку по умолчанию.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Что определяет опция компилятора module?",
    "options": [
      "Формат генерации кода модулей, например CommonJS или ES-модули",
      "Имена объявлений типов",
      "Кодировку исходного файла",
      "Порядок компиляции"
    ],
    "correctIndex": 0,
    "explanation": "Параметр module управляет тем, как выдаётся синтаксис import и export, например вызовы require для CommonJS или родной синтаксис ES-модулей. Он отличается от target.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "modules"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Что делает noEmit?",
    "options": [
      "Удаляет все сгенерированные файлы",
      "Пропускает проверку типов",
      "Запускает компилятор в режиме наблюдения",
      "Проверяет типы без записи выводных файлов"
    ],
    "correctIndex": 3,
    "explanation": "Параметр noEmit сохраняет проверку типов, но не записывает файлы JavaScript или объявлений. Он обычно используется, когда другой инструмент обрабатывает транспилирование.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Что задаёт опция компилятора lib?",
    "options": [
      "Сторонние пакеты для установки",
      "Имена выводных файлов",
      "Набор встроенных файлов объявлений библиотек, доступных программе",
      "Список декораторов для включения"
    ],
    "correctIndex": 2,
    "explanation": "Параметр lib выбирает встроенные объявления, такие как DOM или ES2020. При ограниченной lib такие глобальные объекты, как document, могут быть неизвестны.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Что производит опция компилятора declaration?",
    "options": [
      "Карту исходников для каждого файла",
      "Бандл JavaScript",
      "Список неиспользуемых объявлений",
      "Файл .d.ts, описывающий публичные типы скомпилированного исходника"
    ],
    "correctIndex": 3,
    "explanation": "Параметр declaration выдаёт файлы .d.ts наряду с выводом JavaScript, чтобы потребители получали информацию о типах без реализации.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "tsconfig"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Что требует и делает emitDeclarationOnly?",
    "options": [
      "Требует declaration и записывает только файлы .d.ts, не выдавая JavaScript",
      "Требует noEmit и записывает только карты исходников",
      "Работает без declaration и записывает только .js",
      "Выдаёт объявления в один общий файл-бандл"
    ],
    "correctIndex": 0,
    "explanation": "Параметр emitDeclarationOnly можно использовать только при включённом declaration, и он подавляет вывод JavaScript. Тогда другой инструмент отвечает за транспилирование.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Что добавляет declarationMap при включённой генерации объявлений?",
    "options": [
      "Индекс всех экспортируемых символов",
      "Отображение от сгенерированных объявлений обратно к исходному исходнику TypeScript",
      "Копию каждого файла .d.ts в форме JavaScript",
      "Встроенную копию реализации"
    ],
    "correctIndex": 1,
    "explanation": "Параметр declarationMap выдаёт файлы .d.ts.map, чтобы редакторы могли переходить от объявления к его исходному исходнику, а не к сгенерированному файлу.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "tsconfig"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Что требует установка composite в true?",
    "options": [
      "Проект должен иметь ровно один исходный файл",
      "Проект не может импортировать из других проектов",
      "Все файлы должны быть включены в проект и должна быть включена генерация объявлений",
      "Проект должен отключить инкрементные сборки"
    ],
    "correctIndex": 2,
    "explanation": "Composite-проектам нужен обнаруживаемый список файлов и вывод объявлений, чтобы другие проекты могли их использовать. TypeScript по умолчанию включает declaration для composite-проектов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Что перечисляет массив references в tsconfig.json?",
    "options": [
      "npm-пакеты для установки",
      "Файлы, исключаемые из сборки",
      "Глобальные объявления типов",
      "Другие проекты, от которых зависит этот проект"
    ],
    "correctIndex": 3,
    "explanation": "Каждая ссылка называет composite-проект, вывод которого этот проект может импортировать. Инструмент сборки использует эти связи для упорядочивания сборок.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Что делает tsc --build для решения с ссылками на проекты?",
    "options": [
      "Собирает проекты, которые устарели, в порядке зависимостей",
      "Компилирует каждый файл дважды",
      "Полностью игнорирует ссылки на проекты",
      "Только проверяет корневой проект на типы"
    ],
    "correctIndex": 0,
    "explanation": "Режим сборки проходит граф ссылок и перестраивает только проекты, чьи входные или выходные данные устарели. Он использует файлы информации о сборке для отслеживания актуальности.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Что добавляет опция компилятора incremental?",
    "options": [
      "Автоматическое форматирование кода",
      "Файл .tsbuildinfo, записывающий состояние программы между сборками",
      "Файл с объединённым выводом",
      "Потоки параллельной проверки типов"
    ],
    "correctIndex": 1,
    "explanation": "Параметр incremental записывает файл информации о сборке, позволяющий последующим сборкам повторно использовать информацию о неизменённых файлах. Composite-проекты включают его автоматически.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Что делает режим наблюдения TypeScript?",
    "options": [
      "Наблюдает реестр npm в поисках обновлений",
      "Переформатирует файлы при сохранении",
      "Перестраивает программу при изменении исходных файлов",
      "Запускает сгенерированный JavaScript после каждого сохранения"
    ],
    "correctIndex": 2,
    "explanation": "Флаг --watch оставляет компилятор работающим и перекомпилирует при изменении включённых файлов. Инкрементная информация ускоряет повторные сборки.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Что делает возвращаемый тип вида asserts parameterName is Type?",
    "options": [
      "Возвращает boolean, который можно сохранить",
      "Выбрасывает исключение только в строгом режиме",
      "Объявляет охранник типа, пригодный только в фильтрах",
      "Сужает утверждённое выражение у вызывающего после успешного вызова"
    ],
    "correctIndex": 3,
    "explanation": "Функция-утверждение возвращает void во время выполнения, но сообщает анализу потока управления, что утверждённое условие выполняется после вызова. Неудачное утверждение должно выбрасывать исключение.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Что требуется, чтобы TypeScript применял сигнатуру утверждения в месте вызова?",
    "options": [
      "Цель вызова должна иметь явную аннотацию типа",
      "Функция должна быть async",
      "Аргумент должен быть литералом",
      "Файл должен быть модулем"
    ],
    "correctIndex": 0,
    "explanation": "Вызовы утверждений требуют, чтобы каждое имя в цели вызова было объявлено с явной аннотацией типа, иначе TypeScript сообщает TS2775. Обычное объявление функции с возвращаемым типом asserts удовлетворяет этому.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Какой выпуск TypeScript позволил псевдонимам типов напрямую ссылаться на самих себя?",
    "options": [
      "TypeScript 2.0",
      "TypeScript 5.0",
      "TypeScript 3.0",
      "TypeScript 3.7"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript 3.7 разрешил рекурсивные псевдонимы типов, позволив таким типам, как JSON-деревья или связные списки, ссылаться на самих себя. Условные типы также могут быть рекурсивными.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Что описывает такой тип, как узел со значением и следующим узлом или null?",
    "options": [
      "Недопустимая циклическая ссылка, которую нельзя компилировать",
      "Массив фиксированной длины",
      "Рекурсивную структуру, где каждый узел может указывать на другой узел или null",
      "Только объединение number и null"
    ],
    "correctIndex": 2,
    "explanation": "Самоссылка допустима в псевдониме типа и описывает связанные данные произвольной глубины. Цепочку завершает null.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Что даёт выражение класса при присваивании переменной?",
    "options": [
      "Экземпляр-сиглтон",
      "Обычный объектный литерал",
      "Только псевдоним типа",
      "Значение функции-конструктора, которое можно вызывать с new"
    ],
    "correctIndex": 3,
    "explanation": "Выражение класса вычисляется в сам конструктор, поэтому присваивание даёт значение, пригодное для использования с new, а на его тип экземпляра можно сослаться через InstanceType.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Как геттеры и сеттеры выглядят в типе класса?",
    "options": [
      "Как методы с именами getX и setX",
      "Как одно свойство, тип которого равен возвращаемому типу геттера, записываемое только при наличии сеттера",
      "Как приватные поля",
      "Только как статические члены"
    ],
    "correctIndex": 1,
    "explanation": "Акцессоры моделируются как свойства в системе типов. Геттер без сеттера даёт свойство только для чтения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Может ли подкласс при переопределении расширить приватный член до публичного?",
    "options": [
      "Да, но только с ключевым словом override",
      "Да, модификаторы не влияют на присваиваемость",
      "Нет, производный класс вообще не может получить доступ к приватному члену или переопределить его",
      "Нет, но он может переименовать член"
    ],
    "correctIndex": 2,
    "explanation": "Приватные члены ограничены объявившим их классом, поэтому подкласс их не видит и не переопределяет. Защищённый член, напротив, в производном классе можно сделать публичным.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Что происходит, когда два интерфейса с одинаковым именем объявляются в одной области видимости?",
    "options": [
      "Второе объявление является ошибкой",
      "Первое объявление отбрасывается",
      "Они создают тип-объединение",
      "Они объединяются в один интерфейс, сочетающий их члены"
    ],
    "correctIndex": 3,
    "explanation": "Объявления интерфейсов объединяются, что полезно для добавления членов к существующим типам, таким как глобальные интерфейсы. Псевдонимы типов не могут объединяться таким же образом.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "В чём различие между псевдонимом типа формы объекта и интерфейсом?",
    "options": [
      "Интерфейсы не могут реализовываться классами",
      "Псевдонимы типов могут описывать объединения и примитивы, а интерфейсы описывают формы объектов и могут объединяться",
      "Псевдонимы типов нельзя экспортировать",
      "Интерфейсы не могут иметь необязательных членов"
    ],
    "correctIndex": 1,
    "explanation": "Псевдонимы типов называют любое выражение типа, включая объединения и кортежи; интерфейсы объявляют формы объектов и участвуют в объединении объявлений. Классы могут реализовывать и то и другое.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "interfaces"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Что позволяет generic-класс?",
    "options": [
      "Существование только одного экземпляра",
      "Методы, всегда возвращающие any",
      "Параметры типа, фиксируемые при создании экземпляра",
      "Наследование от нескольких классов"
    ],
    "correctIndex": 2,
    "explanation": "Класс может объявлять параметры типа, используемые в полях и сигнатурах методов. Каждое создание экземпляра предоставляет собственные аргументы типа.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "classes"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "В этом фрагменте что обеспечивает контекст, задающий тип event без аннотации параметра?\n\n```\nconst handler: (event: \"click\") => void = (event) => {};\n```",
    "options": [
      "Сам идентификатор event, поскольку имена предполагают литеральные типы",
      "Возвращаемый тип void, распространяющийся назад к параметрам",
      "Аннотированный тип handler, чей тип параметра является ожидаемым типом для стрелочной функции",
      "Резервный any по умолчанию, который позже сужается до \"click\" во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Аннотация handler — это ожидаемый (контекстный) тип. TypeScript сопоставляет стрелочную функцию с этим типом функции, поэтому event имеет тип \"click\", хотя у параметра нет собственной аннотации. Без этого ожидаемого типа у параметра не было бы контекстного типа.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "function-types"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Чему равен выводимый тип p.name?\n\n```\nclass P {\n  constructor(public name: string) {}\n}\nconst p = new P(\"Ada\");\np.name;\n```",
    "options": [
      "string",
      "unknown",
      "any",
      "P"
    ],
    "correctIndex": 0,
    "explanation": "Параметр конструктора, помеченный public, является параметром-свойством, поэтому он создаёт и инициализирует поле name. Его чтение даёт string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nclass C {\n  readonly id = 1;\n}\nconst c = new C();\nc.id = 2;\n```",
    "options": [
      "Компилируется и меняет id на 2",
      "Выводит предупреждение, но компилируется",
      "Это ошибка компиляции, потому что id доступен только для чтения",
      "Возникает ошибка TypeError во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Конструкция readonly разрешает инициализацию только при объявлении или в конструкторе. Присваивание через экземпляр является ошибкой компиляции.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nclass A {\n  private secret = 1;\n}\nconst a = new A();\na.secret;\n```",
    "options": [
      "Возвращается 1",
      "Возвращается undefined",
      "Это ошибка компиляции, потому что secret является приватным",
      "Возникает исключение во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Приватные члены TypeScript доступны только внутри объявившего их класса, поэтому доступ к свойству отклоняется при проверке.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Что возвращает log()?\n\n```\nclass A {\n  protected value = 7;\n}\nclass B extends A {\n  log() { return this.value; }\n}\nconsole.log(new B().log());\n```",
    "options": [
      "undefined",
      "0",
      "Ошибка компиляции, потому что value является защищённым",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Защищённые члены видимы внутри подклассов, поэтому B может читать value через this. Вызов log печатает 7.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nclass A {\n  #count = 3;\n  get() { return this.#count; }\n}\nnew A().get();\n```",
    "options": [
      "Возвращается 3",
      "Это ошибка компиляции, потому что #count нельзя прочитать внутри класса",
      "Возвращается undefined",
      "Возникает исключение, потому что приватным полям нужен конструктор"
    ],
    "correctIndex": 0,
    "explanation": "Поля JavaScript с # доступны в любом месте тела класса, включая методы. Геттер возвращает 3.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Что происходит при компиляции этого файла?\n\n```\nabstract class Shape {\n  abstract area(): number;\n}\nconst s = new Shape();\n```",
    "options": [
      "Компилируется, и s.area() возвращает undefined",
      "Это ошибка компиляции, потому что абстрактный класс нельзя создавать",
      "Компилируется, потому что у area нет тела",
      "Возникает исключение только во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Выражение new для абстрактного класса является ошибкой компиляции. Конкретный подкласс должен реализовать area, прежде чем его можно будет создать.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nabstract class Base {\n  abstract run(): number;\n  log() { return this.run(); }\n}\nclass Impl extends Base {\n  run() { return 5; }\n}\nconsole.log(new Impl().log());\n```",
    "options": [
      "0",
      "undefined",
      "Ошибка компиляции, потому что log не может вызывать абстрактный метод",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "Impl предоставляет требуемую реализацию run, поэтому конкретный подкласс можно создать. Метод log вызывает run и возвращает 5.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Что регистрирует этот код?\n\n```\nfunction mark(target: Function) { console.log(\"decorated\"); }\n@mark\nclass A {}\nnew A();\n```",
    "options": [
      "decorated дважды",
      "Ничего",
      "decorated один раз, при определении класса",
      "decorated один раз, при выполнении new A()"
    ],
    "correctIndex": 2,
    "explanation": "Декоратор класса применяется один раз при вычислении объявления класса, до создания любого экземпляра. Он не выполняется при каждом создании экземпляра.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Какое изменение tsconfig заставит этот фрагмент компилироваться?\n\n```\nfunction sealed(target: Function) { return target; }\n@sealed\nclass A {}\n```",
    "options": [
      "Установить declaration в true",
      "Установить experimentalDecorators в true",
      "Установить allowJs в true",
      "Установить noEmit в true"
    ],
    "correctIndex": 1,
    "explanation": "Устаревшему синтаксису декораторов требуется опция компилятора experimentalDecorators. Без неё TypeScript сообщает, что декораторы здесь недопустимы.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "tsconfig"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Чему равно n во время выполнения?\n\n```\n// a.ts\nexport const n = 2;\n// b.ts\nimport { n } from \"./a\";\nconsole.log(n);\n```",
    "options": [
      "undefined",
      "2",
      "Ошибка компиляции, потому что n не экспортируется",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Именованный импорт связывается с экспортированным значением из a.ts, поэтому журнал печатает 2.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Чему равно answer?\n\n```\n// a.ts\nexport default 42;\n// b.ts\nimport result from \"./a\";\nconst answer = result;\n```",
    "options": [
      "undefined",
      "42",
      "Ошибка компиляции, потому что экспорты по умолчанию требуют фигурных скобок",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "Импорт по умолчанию может использовать любое локальное имя, здесь result. Он связывается со значением 42, экспортируемым из a.ts.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Что происходит в b.ts?\n\n```\n// a.ts\nexport const one = 1;\n// b.ts\nimport { two } from \"./a\";\nconsole.log(two);\n```",
    "options": [
      "Печатается undefined",
      "Печатается 1",
      "Это ошибка компиляции, потому что two не экспортируется из ./a",
      "Компилируется только с allowJs"
    ],
    "correctIndex": 2,
    "explanation": "Именованные импорты должны соответствовать экспортированному имени. Поскольку a.ts экспортирует только one, импорт two является ошибкой компиляции.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Чему равен выводимый тип value?\n\n```\ndeclare module \"legacy\" {\n  export function run(): number;\n}\nimport { run } from \"legacy\";\nconst value = run();\n```",
    "options": [
      "any",
      "number",
      "unknown",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "Объявление окружающего модуля присваивает run возвращаемый тип number, поэтому выражение вызова выводится как number. Для объявления реализация не выдаётся.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Что позволяет это объявление?\n\n```\ndeclare const VERSION: string;\nconsole.log(VERSION.toUpperCase());\n```",
    "options": [
      "Оно объявляет глобальное строковое значение, предполагаемое существующим во время выполнения",
      "Оно создаёт строковую константу в сгенерированном JavaScript",
      "Это ошибка компиляции, потому что declare нельзя использовать в файле .ts",
      "Оно меняет VERSION на number"
    ],
    "correctIndex": 0,
    "explanation": "Конструкция declare вводит окружающее значение: TypeScript знает его тип, но не выдаёт код и предполагает, что среда выполнения его предоставляет.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nnamespace Utils {\n  export const double = (n: number) => n * 2;\n}\nconsole.log(Utils.double(3));\n```",
    "options": [
      "3",
      "undefined",
      "Ошибка компиляции, потому что double не экспортируется",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Значение double экспортируется из пространства имён и поэтому доступно как Utils.double. Умножение 3 на 2 печатает 6.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nnamespace Utils {\n  const secret = 1;\n  export const get = () => secret;\n}\nUtils.secret;\n```",
    "options": [
      "Возвращается 1",
      "Возвращается undefined",
      "Это ошибка компиляции, потому что secret не экспортируется из пространства имён",
      "Компилируется, потому что члены пространства имён по умолчанию публичны"
    ],
    "correctIndex": 2,
    "explanation": "Неэкспортированные члены пространства имён приватны для этого пространства. Извне видимо только get.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "При установленном compilerOptions.strict в true что здесь происходит?\n\n```\nlet count: number = null;\nconsole.log(count);\n```",
    "options": [
      "Компилируется, потому что null присваивается number",
      "Компилируется только в нестрогом режиме и является ошибкой при strictNullChecks",
      "Во время выполнения печатается null",
      "Для count выводится any"
    ],
    "correctIndex": 1,
    "explanation": "Параметр strict включает strictNullChecks, поэтому null не присваивается number. Объявлению требуется number | null или ненулевое значение.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "tsconfig"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Дочерняя конфигурация расширяет базовую с установленным strict в true. Что здесь происходит?\n\n```\nfunction identity(x) {\n  return x;\n}\nidentity(1);\n```",
    "options": [
      "Компилируется, потому что strict не влияет на параметры",
      "Сообщается об ошибке неявного any для x",
      "Для x выводится number",
      "Сообщается об ошибке неиспользуемой переменной"
    ],
    "correctIndex": 1,
    "explanation": "Унаследованный strict включает noImplicitAny, поэтому параметр без выводимого типа является ошибкой. Добавление аннотации типа исправляет это.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "strict-mode"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "При включённом noImplicitAny какая строка является ошибкой?\n\n```\nfunction first(x) {\n  return x[0];\n}\nfirst([1]);\n```",
    "options": [
      "Строка 1, потому что x неявно имеет тип any",
      "Строка 2, потому что индексация запрещена",
      "Строка 3, потому что аргумент является массивом",
      "Ни одна строка; вывод проходит успешно"
    ],
    "correctIndex": 0,
    "explanation": "Без аннотации или контекстного типа x был бы any, что запрещает noImplicitAny. Сама индексация массива допустима, когда тип x задан.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "strict-mode"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "При target, установленном в ES5, каким будет сгенерированный JavaScript для этой строки?\n\n```\nconst answer: number = 42;\n```",
    "options": [
      "const answer = 42;",
      "var answer = 42;",
      "let answer = 42;",
      "var answer: number = 42;"
    ],
    "correctIndex": 1,
    "explanation": "Вывод ES5 понижает объявления const до var. Аннотации типов стираются независимо от target.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "При установленном noEmit в true что происходит при компиляции этого файла?\n\n```\nexport const port = 8080;\n```",
    "options": [
      "Файл JavaScript не записывается, но типы проверяются",
      "Записывается файл JavaScript без проверки типов",
      "Файл удаляется",
      "Вместо этого всегда записывается файл объявлений"
    ],
    "correctIndex": 0,
    "explanation": "Параметр noEmit подавляет вывод, сохраняя включённой проверку типов. Другой инструмент должен обрабатывать транспилирование.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "При lib, установленном только в ES2020, что здесь происходит?\n\n```\nconst el = document.querySelector(\"p\");\n```",
    "options": [
      "Компилируется, потому что DOM встроен",
      "Это ошибка компиляции, потому что document не объявлен в выбранных библиотеках",
      "Возвращается any",
      "Выдаётся импорт document во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Опция lib выбирает, какие встроенные объявления доступны. Без DOM глобальный document неизвестен компилятору.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "При declaration, установленном в true, какое тело .d.ts выдаётся?\n\n```\nexport function greet(name: string): string {\n  return \"hi \" + name;\n}\n```",
    "options": [
      "export declare function greet(name: string): string;",
      "export function greet(name: string) { return string; }",
      "export const greet: (name: string) => void;",
      "declare const greet: any;"
    ],
    "correctIndex": 0,
    "explanation": "Генерация объявлений сохраняет экспортируемую сигнатуру и удаляет тело реализации. Аннотированный возвращаемый тип сохраняется.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "При emitDeclarationOnly и declaration, обоих установленных в true, что производится?\n\n```\nexport const n: number = 1;\n```",
    "options": [
      "Только файл .js",
      "И файл .js, и файл .d.ts",
      "Только файл .d.ts",
      "Только карта исходников"
    ],
    "correctIndex": 2,
    "explanation": "Параметр emitDeclarationOnly записывает файлы объявлений и подавляет вывод JavaScript. Он требует включённого declaration.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "При composite, установленном в true, какая ошибка может возникнуть, если этот файл не соответствует include?\n\n```\nexport const value = 1;\n```",
    "options": [
      "TS6307, файл не перечислен в списке файлов проекта",
      "TS2304, не найдено имя value",
      "TS2322, несоответствие типов",
      "Нет ошибки; composite игнорирует include"
    ],
    "correctIndex": 0,
    "explanation": "Composite-проекты требуют, чтобы каждый исходный файл был перечислен в списке файлов проекта. Несоответствующие файлы сообщаются с кодом TS6307.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Корневой tsconfig ссылается на composite-проект в ./core. Что делает tsc --build?\n\n```\nimport { helper } from \"./core\";\nhelper();\n```",
    "options": [
      "Он полностью пропускает ссылаемый проект",
      "Он сначала собирает ./core, если он устарел, затем корневой проект",
      "Он сначала собирает корневой проект и игнорирует core",
      "Он публикует вывод в npm"
    ],
    "correctIndex": 1,
    "explanation": "Режим сборки уважает граф ссылок и собирает зависимости перед зависимыми проектами. Перестройки ограничиваются устаревшими проектами.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "При incremental, установленном в true, какой дополнительный артефакт появляется после сборки?\n\n```\nexport const ready = true;\n```",
    "options": [
      "Файл .tsbuildinfo",
      "Файл .css",
      "Файл package-lock.json",
      "Файл .d.ts.map"
    ],
    "correctIndex": 0,
    "explanation": "Инкрементные сборки записывают файл .tsbuildinfo, фиксирующий состояние программы. Последующие сборки используют его, чтобы пропускать неизменённую работу.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Что делает запуск tsc --watch с этим файлом?\n\n```\nexport const value = 1;\n```",
    "options": [
      "Он компилируется один раз и завершается",
      "Он перекомпилируется при изменении value или других включённых файлов",
      "Он запускает веб-сервер",
      "Он только форматирует файл"
    ],
    "correctIndex": 1,
    "explanation": "Режим наблюдения оставляет компилятор работающим и перестраивает при изменениях включённых файлов. В сочетании с incremental повторные сборки проходят быстрее.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Чему равен тип x на последней строке?\n\n```\nfunction assertString(v: unknown): asserts v is string {\n  if (typeof v !== \"string\") throw new Error(\"bad\");\n}\nlet x: unknown = \"ok\";\nassertString(x);\nx.toUpperCase();\n```",
    "options": [
      "unknown",
      "never",
      "any",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "Сигнатура утверждения сужает x до string после вызова, потому что нестроковое значение вызвало бы исключение.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Какая ошибка сообщается на последней строке?\n\n```\nfunction assertString(v: unknown): asserts v is string {\n  if (typeof v !== \"string\") throw new Error(\"bad\");\n}\nconst check = assertString;\nlet value: unknown = \"ok\";\ncheck(value);\n```",
    "options": [
      "TS2775, цели вызова нужна явная аннотация типа",
      "TS2322, unknown не присваивается string",
      "TS2304, не найдено имя check",
      "Нет ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Вызов утверждения требует, чтобы у каждого имени в цели вызова была явная аннотация типа. У псевдонима check тип выводится, поэтому сообщается TS2775; аннотирование псевдонима исправляет это.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Чему равен выводимый тип first.value?\n\n```\ntype Node = { value: number; next: Node | null };\nconst first: Node = { value: 1, next: { value: 2, next: null } };\nfirst.value;\n```",
    "options": [
      "number",
      "Node",
      "unknown",
      "number | null"
    ],
    "correctIndex": 0,
    "explanation": "Node является допустимым рекурсивным псевдонимом, и value объявлено как number у каждого узла. Поэтому чтение first.value имеет тип number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Какое значение удовлетворяет Json?\n\n```\ntype Json = string | number | boolean | null | Json[] | { [key: string]: Json };\n```",
    "options": [
      "{ a: [1, { b: true }] }",
      "new Date()",
      "{ a: () => 1 }",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Рекурсивные псевдонимы допускают массивы и объекты, чьи члены сами являются значениями Json. Функции, undefined и экземпляры классов не входят в это объединение.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "unions"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Чему равен выводимый тип tuple?\n\n```\nconst tuple = [1, \"a\"];\n```",
    "options": [
      "number[]",
      "readonly [1, \"a\"]",
      "[number, string]",
      "(string | number)[]"
    ],
    "correctIndex": 3,
    "explanation": "Литерал массива без as const выводится как массив объединения типов его элементов, а не как кортеж. Для кортежа только для чтения с литеральными типами используйте as const.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "literals"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Чему равен тип x на последней строке?\n\n```\nfunction f(x: string | number) {\n  if (typeof x === \"string\") return x.length;\n  return x;\n}\n```",
    "options": [
      "string | number",
      "string",
      "number",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "После раннего return поток управления исключает string, оставляя number. Поэтому финальное выражение имеет тип number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Чему равен тип K?\n\n```\nconst config = { host: \"localhost\", port: 80 };\ntype K = keyof typeof config;\n```",
    "options": [
      "\"host\" | \"port\"",
      "string",
      "keyof any",
      "number"
    ],
    "correctIndex": 0,
    "explanation": "Выражение typeof config даёт объектный тип, а keyof даёт объединение литеральных имён его свойств.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "typeof"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Чему равен выводимый тип copy?\n\n```\nconst original = { id: 1 };\nconst copy: typeof original = { id: 2 };\n```",
    "options": [
      "any",
      "{ id: 1 }",
      "{ id: number }",
      "object"
    ],
    "correctIndex": 2,
    "explanation": "Свойство const-объекта выводится как number, а не как литеральный тип, поэтому typeof original равен { id: number }. Добавление as const к объекту сохранило бы литерал.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "inference"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nconst settings = { port: 80, host: \"localhost\" } satisfies { port: number };\nsettings.port = \"80\";\n```",
    "options": [
      "Компилируется, потому что port является строкой",
      "Это ошибка компиляции, потому что port выводится как number",
      "Меняется host на число",
      "Это ошибка компиляции, потому что satisfies запрещает лишние свойства"
    ],
    "correctIndex": 1,
    "explanation": "Конструкция satisfies проверяет объект по целевому типу, сохраняя его точные выводимые типы. Port остаётся number, поэтому присваивание строки является ошибкой; лишние свойства разрешены.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Чему равен тип Result?\n\n```\ntype E<T> = T extends string ? \"yes\" : \"no\";\ntype Result = E<\"a\" | 1>;\n```",
    "options": [
      "\"yes\"",
      "\"no\"",
      "\"yes\" | \"no\"",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "Проверяемый тип — это голый параметр типа, поэтому условный тип распределяется по объединению. Каждая ветвь оценивается отдельно, и результаты объединяются.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Чему равен тип Optional?\n\n```\ntype Optional<T> = { [K in keyof T]?: T[K] };\ntype Optional = Optional<{ a: number; b: string }>;\n```",
    "options": [
      "{ a: number; b: string }",
      "{ a?: number; b?: string }",
      "{ a?: unknown; b?: unknown }",
      "Partial<never>"
    ],
    "correctIndex": 1,
    "explanation": "Отображённый тип проходит по keyof T, а вопросительный знак помечает каждое отображённое свойство как необязательное. Типы свойств берутся из T[K].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "keyof"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Чему равен тип Picked?\n\n```\ntype Picked = Pick<{ a: number; b: string; c: boolean }, \"a\" | \"c\">;\n```",
    "options": [
      "{ a: number; c: boolean }",
      "{ a: number; b: string }",
      "{ b: string }",
      "{ a?: number; c?: boolean }"
    ],
    "correctIndex": 0,
    "explanation": "Конструкция Pick строит тип из названных ключей T. Выбранные свойства сохраняют свои исходные типы и необязательность.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "keyof"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Чему равен выводимый тип result?\n\n```\nfunction identity<T>(value: T): T {\n  return value;\n}\nconst result = identity(\"hi\");\n```",
    "options": [
      "string",
      "\"hi\"",
      "unknown",
      "T"
    ],
    "correctIndex": 0,
    "explanation": "Параметр T выводится из аргумента, а обычный строковый литеральный аргумент расширяется до string. Поэтому возвращаемое значение имеет тип string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nfunction f(x: string): string;\nfunction f(x: number): number;\nfunction f(x: string | number) { return x; }\nf(true);\n```",
    "options": [
      "Возвращается true",
      "Возвращается undefined",
      "Это ошибка компиляции, потому что ни одна перегрузка не принимает boolean",
      "Компилируется, потому что реализация принимает любое значение"
    ],
    "correctIndex": 2,
    "explanation": "Вызывающие видят только сигнатуры перегрузок, а не сигнатуру реализации. Значение boolean не соответствует ни одной перегрузке, поэтому вызов отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Чему равен выводимый тип y?\n\n```\nfunction f(x: number, y?: number) {\n  return y;\n}\nconst y = f(1);\n```",
    "options": [
      "number",
      "number | undefined",
      "undefined",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "Необязательный параметр внутри функции имеет тип number | undefined, и вызов может вернуть undefined, когда аргумент опущен.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Чему равен выводимый тип total?\n\n```\nfunction sum(...nums: number[]) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconst total = sum(1, 2, 3);\n```",
    "options": [
      "number",
      "number[]",
      "any",
      "void"
    ],
    "correctIndex": 0,
    "explanation": "Параметр rest внутри функции является массивом, а reduce с числовым начальным значением возвращает number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "inference"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nenum Color { Red, Green }\nconsole.log(Color.Green);\n```",
    "options": [
      "\"Green\"",
      "undefined",
      "0",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "Числовые перечисления автоматически увеличиваются на единицу, начиная с нуля, поэтому Red равен 0, а Green равен 1. Объект перечисления во время выполнения хранит числовые значения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Чему равен тип dir?\n\n```\nconst dir = \"left\" as const;\n```",
    "options": [
      "string",
      "\"left\"",
      "any",
      "String"
    ],
    "correctIndex": 1,
    "explanation": "Утверждение const сохраняет литеральный тип вместо расширения до string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "type-annotations"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Что верно о x на последней строке?\n\n```\nfunction fail(): never {\n  throw new Error(\"stop\");\n}\nconst x = fail();\n```",
    "options": [
      "x имеет тип any",
      "x имеет тип never, и следующий код недостижим",
      "x имеет тип void",
      "Это ошибка компиляции, потому что never нельзя возвращать"
    ],
    "correctIndex": 1,
    "explanation": "Функция, всегда выбрасывающая исключение, возвращает never. Её вызов никогда не даёт значения, поэтому код после неё считается недостижимым.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "inference"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Чему равен выводимый тип возвращаемого выражения?\n\n```\nfunction f(value: unknown) {\n  if (typeof value === \"number\") {\n    return value.toFixed(2);\n  }\n}\n```",
    "options": [
      "unknown",
      "number",
      "any",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "Охранник typeof сужает value до number внутри ветви, а toFixed возвращает строку. Неявный путь else возвращает undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Чему равен тип shape на последней строке?\n\n```\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number };\nfunction f(shape: Shape) {\n  if (shape.kind === \"circle\") return shape.r;\n  return shape;\n}\n```",
    "options": [
      "Shape",
      "{ kind: \"square\"; s: number }",
      "never",
      "{ kind: \"circle\"; r: number }"
    ],
    "correctIndex": 1,
    "explanation": "Сужение по дискриминанту удаляет вариант circle в ложной ветви, оставляя вариант square.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\ninterface Config {\n  readonly port: number;\n}\nconst c: Config = { port: 80 };\nc.port = 90;\n```",
    "options": [
      "Компилируется и меняет port на 90",
      "Возникает исключение во время выполнения",
      "Возвращается undefined",
      "Это ошибка компиляции, потому что port доступен только для чтения"
    ],
    "correctIndex": 3,
    "explanation": "Свойство интерфейса только для чтения можно установить при инициализации, но нельзя переназначить после. Присваивание является ошибкой компиляции.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "object-types"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Какие значения принимает тип пустого объекта {} при включённом strictNullChecks?",
    "options": [
      "Любое значение, кроме null и undefined, включая числа и строки",
      "Только обычные объекты, созданные литералами объектов",
      "Только значения, чей тип — ровно object",
      "Никакие значения"
    ],
    "correctIndex": 0,
    "explanation": "При включённом strictNullChecks тип {} исключает null и undefined, но по-прежнему принимает примитивы, такие как числа и строки. Редко именно этот тип имеется в виду под обычной формой объекта.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types",
      "any-unknown-never"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Какая пара называет два примитивных типа, не входящих в базовые типы значений JavaScript: string, number и boolean?",
    "options": [
      "symbol и object",
      "bigint и symbol",
      "undefined и null",
      "never и void"
    ],
    "correctIndex": 1,
    "explanation": "bigint и symbol — оба примитивные типы в TypeScript. object — непримитивный тип, а undefined, null, never и void — специальные конструкции уровня типов, а не обычные категории значений.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "В каком объявлении строковый литерал сохраняет свой литеральный тип вместо расширения?",
    "options": [
      "Переменная let, инициализированная строкой и позже переприсвоенная",
      "Элемент изменяемого массива, выведенный из смешанного литерала",
      "Объявление const или значение в контексте as const",
      "Параметр функции без аннотации"
    ],
    "correctIndex": 2,
    "explanation": "Расширение литералов превращает \"left\" в string для изменяемых привязок, но объявления const и контексты as const сохраняют литеральный тип. Именно это сохранение позволяет нижележащему коду различать точное значение.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "inference"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Чем сигнатуры методов отличаются от свойств с функциональными типами при strictFunctionTypes?",
    "options": [
      "Методы проверяются строго, а свойства-функции — бивариантно",
      "И те, и другие не проверяются на типы параметров",
      "Свойства-функции ковариантны по своим параметрам",
      "Параметры методов проверяются бивариантно, а свойства с функциональными типами — контравариантно"
    ],
    "correctIndex": 3,
    "explanation": "strictFunctionTypes делает автономные функциональные типы контравариантными по параметрам, но методы, объявленные в интерфейсах и классах, остаются бивариантными для совместимости. Поэтому свойство, хранящее функциональный тип, строже метода.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "strict-mode"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Если один параметр типа получает кандидаты на вывод из нескольких несвязанных позиций, как обычно объединяются кандидаты?",
    "options": [
      "TypeScript берёт того кандидата, который встретился первым",
      "TypeScript выводит наилучший общий супертип, часто объединение кандидатов",
      "TypeScript всегда сообщает ошибку вывода",
      "TypeScript молча откатывается к any"
    ],
    "correctIndex": 1,
    "explanation": "Несколько мест вывода вносят кандидаты, и TypeScript выбирает наилучший общий тип, часто образуя объединение, такое как string | number. Он не берёт просто первый кандидат и не откатывается к any по умолчанию.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "generics"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Что делает встроенная утилита NoInfer<T> в позиции вывода?",
    "options": [
      "Блокирует весь вывод для всей функции",
      "Делает аргумент ошибкой",
      "Запрещает вывод из этой позиции, поэтому T выводится вместо этого из других мест",
      "Расширяет T до unknown"
    ],
    "correctIndex": 2,
    "explanation": "NoInfer<T> помечает позицию как невыводимую, поэтому компилятор не использует этот аргумент для выбора T. Это полезно, когда значение известно только после того, как T зафиксирован другим аргументом.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Что такое keyof (A | B) для двух объектных типов A и B?",
    "options": [
      "Все ключи A плюс все ключи B",
      "Только ключи, являющиеся методами A или B",
      "Только строки \"a\" и \"b\"",
      "Пересечение keyof A и keyof B — ключи, общие для обоих"
    ],
    "correctIndex": 3,
    "explanation": "keyof распределяется по объединению путём пересечения множеств ключей, потому что значение объединения гарантированно имеет только ключи, присутствующие у каждого члена. Ключи, найденные только у одного члена, не гарантируются.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "unions"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Что контролирует предложение as внутри отображаемого типа?",
    "options": [
      "Оно переименовывает сам псевдоним отображаемого типа",
      "Оно меняет тип значения каждого свойства",
      "Оно удаляет все модификаторы из результата",
      "Оно переотображает каждый ключ в новый тип ключа до создания свойства"
    ],
    "correctIndex": 3,
    "explanation": "В отображаемом типе, таком как { [K in keyof T as `get${Capitalize<K & string>}`]: T[K] }, предложение as преобразует каждый ключ. Отображение значений справа остаётся отдельным от результирующего множества ключей.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "keyof"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Что делает модификатор -readonly в отображаемом типе?",
    "options": [
      "Удаляет readonly у каждого свойства в результате",
      "Добавляет модификатор readonly каждому свойству",
      "Делает каждое свойство необязательным",
      "Удаляет свойства, чьи значения доступны только для чтения"
    ],
    "correctIndex": 0,
    "explanation": "Префиксные модификаторы добавляют или удаляют черты: -readonly снимает readonly, -? убирает необязательность, а +? или +readonly добавляют их. Базовые типы значений при этом не меняются.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Как можно записать условный тип так, чтобы он не распределялся по объединению?",
    "options": [
      "Добавив extends never к проверке",
      "Обернув проверяемый тип в кортеж, как в [T] extends [string]",
      "Используя keyof для проверяемого типа",
      "Записав проверку с infer"
    ],
    "correctIndex": 1,
    "explanation": "Распределение происходит, когда проверяется голый параметр типа. Обёртывание его в кортеж, [T] extends [U], проверяет всё объединение целиком и останавливает распределение.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "В типе T = U extends Array<infer E> ? E : never что захватывает E при U = string[]?",
    "options": [
      "Весь тип массива string[]",
      "Индексный тип number",
      "Тип элемента string",
      "Тип длины"
    ],
    "correctIndex": 2,
    "explanation": "infer E в образце extends захватывает то, что заполняет этот слот при сопоставлении с типом массива. Для string[] слот элемента — string, поэтому результирующий тип — string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Что может захватить тип шаблонного литерала с infer из строкового типа?",
    "options": [
      "Только строки, начинающиеся с цифры",
      "Значения во время выполнения из шаблонного выражения",
      "Только сегменты в верхнем регистре",
      "Подстроки, соответствующие переменным частям, такие как числа в `${string}-${number}`"
    ],
    "correctIndex": 3,
    "explanation": "Условные типы шаблонных литералов могут выводить части строкового литерального типа, например разбивая \"route-42\" на префикс и числоподобный суффикс. Вывод целиком происходит на уровне типов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "conditional-types"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Какое утверждение об объединении строковых литералов, таком как \"on\" | \"off\", верно?",
    "options": [
      "Оно принимает ровно перечисленные строки и отклоняет другие строки",
      "Оно принимает любое строковое значение",
      "Оно принимает только пустую строку",
      "Оно идентично типу boolean"
    ],
    "correctIndex": 0,
    "explanation": "Объединение литералов — закрытое множество: разрешены \"on\" и \"off\", а \"maybe\" неприсвояемо, даже будучи строкой. Именно эта закрытость делает объединения литералов полезными для флагов и режимов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "unions"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Какое обратное отображение существует во время выполнения для строкового enum?",
    "options": [
      "Значение в имя, для каждого члена",
      "Имя в значение, для каждого члена",
      "Обратное отображение для членов строкового enum не генерируется",
      "Члены отображаются на номера их порядка объявления"
    ],
    "correctIndex": 2,
    "explanation": "Числовые enum генерируют обратное отображение из значения в имя, но строковые enum генерируют только направление имя-в-значение. Код не должен полагаться на поиск члена строкового enum по его значению.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Как ведёт себя член enum, используемый как тип, по сравнению с его базовым примитивным типом?",
    "options": [
      "Enum.Linear — это ровно тип number",
      "Любая строка присваивается строковому enum",
      "Конкретный член, такой как Direction.Up, действует как одноэлементный литералоподобный тип для этого члена",
      "Типы членов enum исчезают после слияния объявлений"
    ],
    "correctIndex": 2,
    "explanation": "У каждого члена enum есть отдельный литералоподобный тип, поэтому Direction.Up сужается сильнее обычного числового или строкового типа. Присвоить обычное число или строку типу enum обычно отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "При включённом strictNullChecks какое единственное значение имеет тип undefined как самостоятельная аннотация?",
    "options": [
      "Любое ложное (falsy) значение",
      "null, а также undefined",
      "Пустая строка",
      "Только значение undefined"
    ],
    "correctIndex": 3,
    "explanation": "При strictNullChecks термин undefined — это единичный тип, содержащий только undefined. Поэтому у необязательных параметров и свойств при чтении тип равен T | undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "types"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Что выражает запрос типа импорта, такой как type Cfg = import(\"./config\").Config?",
    "options": [
      "Импорт модуля config во время выполнения",
      "Ссылку только на уровне типов на экспортированный тип из другого модуля без генерации импорта",
      "Значение типа Config, созданное во время выполнения",
      "Файл объявлений на диске"
    ],
    "correctIndex": 1,
    "explanation": "Тип импорта в стиле typeof, здесь import(\"./config\").Config, называет экспортированный тип из другого модуля в позиции типа. Он не генерирует импорт во время выполнения и не требует оператора импорта верхнего уровня.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "typeof",
      "modules"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Какое ограничение действует, когда интерфейс расширяет объектный тип?",
    "options": [
      "Интерфейс может расширять только классы",
      "Интерфейс может свободно расширять любой функциональный тип",
      "Он может расширять объектные типы, чьи члены статически известны, а не произвольные индексные сигнатуры",
      "Он не может расширять ничего"
    ],
    "correctIndex": 2,
    "explanation": "Наследование интерфейсов требует статически известных членов, чтобы список наследования оставался явным. Расширение типа с вычисляемой или только индексной сигнатурой формой отклоняется с конкретной ошибкой.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "object-types"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Что описывает гибридный тип функции-объекта с сигнатурой вызова плюс свойствами?",
    "options": [
      "Только конструктор класса",
      "Кортеж с именованными индексами",
      "Enum с сигнатурами вызова",
      "Вызываемое значение, которое также несёт свойства, как функция с прикреплённым состоянием"
    ],
    "correctIndex": 3,
    "explanation": "Тип, объединяющий сигнатуру вызова с объявлениями свойств, описывает объект-функцию с дополнительными свойствами. Реальные функции, созданные и затем дополненные свойствами, подходят под эту форму.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "function-types"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "В методе класса что гарантирует возврат полиморфного типа this?",
    "options": [
      "Результат имеет тип фактического экземпляра подкласса, на котором был вызван метод",
      "Результат всегда имеет тип базового класса",
      "Результат — новый экземпляр базы",
      "Метод становится статическим"
    ],
    "correctIndex": 0,
    "explanation": "Полиморфный this отслеживает тип получателя, поэтому метод цепочки, объявленный как возвращающий this, сохраняет тип подкласса сквозь цепочку. Возврат имени класса расширил бы результат до базового типа.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "this-parameter"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Для чего используется абстрактная сигнатура конструирования?",
    "options": [
      "Чтобы вызывать абстрактный класс через new напрямую",
      "Чтобы объявить тело абстрактного метода",
      "Чтобы сделать конструктор вызываемым во время выполнения",
      "Чтобы ограничить generic так, чтобы подклассы должны были быть инстанцируемыми, а само ограничение нельзя было инстанцировать"
    ],
    "correctIndex": 3,
    "explanation": "Абстрактная сигнатура new описывает тип конструктора, который предоставляют реальные подклассы, но который абстрактная сторона не может вызвать сама. Generics используют её, чтобы требовать конструируемый класс, не нуждаясь в конкретном.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Что требует опция компилятора noImplicitOverride?",
    "options": [
      "Каждый метод должен быть помечен override, даже без базы",
      "Явно записанный модификатор override у членов, переопределяющих член базы",
      "Ни один подкласс не может ничего переопределять",
      "Конструкторы должны использовать super без аргументов"
    ],
    "correctIndex": 1,
    "explanation": "При noImplicitOverride молчаливое переопределение члена базы — ошибка, пока вы не напишете ключевое слово override. Это делает намеренные переопределения видимыми и ловит случайный дрейф сигнатур.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "classes",
      "compiler-options"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Почему два отдельно объявленных класса с приватными членами не совместимы структурно?",
    "options": [
      "Приватные члены стираются и игнорируются при совместимости",
      "Приватные члены должны иметь только одинаковые имена и типы",
      "Защищённые (protected) не важны, считаются только публичные члены",
      "Приватные и защищённые члены должны происходить из одного объявления, чтобы два типа были совместимы"
    ],
    "correctIndex": 3,
    "explanation": "Приватные и защищённые члены ведут себя номинально: совместимость требует, чтобы они происходили из одного объявления. Поэтому два похожих класса с собственными приватными полями неприсваиваемы друг другу.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Когда TypeScript сужает через алиасированное условие, сохранённое в const boolean?",
    "options": [
      "Для любого выражения доступа к изменяемому свойству",
      "Только когда алиасированная переменная хранит результат вызова функции",
      "Когда дискриминант — это readonly-свойство const-объекта или проверка идёт по readonly-дискриминанту, так что алиас остаётся валидным",
      "Никогда, алиасированные условия не поддерживаются"
    ],
    "correctIndex": 2,
    "explanation": "Сужение по алиасированному условию работает, когда проверяемый дискриминант не может измениться между присваиванием алиаса и ветвью, что проверяющий подтверждает для readonly-дискриминантов. Изменяемое свойство могло бы измениться, поэтому сужение не применяется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "discriminated-unions"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Типы каких свойств могут служить дискриминантом в дискриминированном объединении?",
    "options": [
      "Литеральные типы, такие как литералы string, number, boolean или enum, и типы уникальных символов",
      "Любой объектный тип",
      "Другое объединение объектных типов",
      "Тип any"
    ],
    "correctIndex": 0,
    "explanation": "Дискриминант должен быть литеральным свойством или свойством уникального символа, чьё значение однозначно идентифицирует вариант. Обычные свойства с типами string или объекта не могут зафиксировать один вариант.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "literals"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Что описывает вариативный тип кортежа, такой как [...string[], number]?",
    "options": [
      "Кортеж из ровно одной строки с последующим любым числом чисел",
      "Кортеж с любым числом строк с последующим одним завершающим числом",
      "Массив, который должен содержать как минимум одно число и ни одной строки",
      "Фиксированный кортеж из одной строки и одного числа"
    ],
    "correctIndex": 1,
    "explanation": "Распространение string[] внутри типа кортежа делает этот сегмент вариативным, а завершающее number остаётся единственным фиксированным последним элементом. Результат принимает [\"a\", \"b\", 3], но не [1, \"a\"].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "types"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Что меняется при включённом exactOptionalPropertyTypes для { name?: string }?",
    "options": [
      "Явное присвоение undefined разрешено и означает, что свойство присутствует",
      "Необязательные свойства всегда должны быть определены до использования",
      "Присвоение { name: undefined } — ошибка, если сам тип свойства не включает undefined",
      "Необязательные свойства становятся обязательными"
    ],
    "correctIndex": 2,
    "explanation": "exactOptionalPropertyTypes различает отсутствующее свойство и свойство, присутствующее со значением undefined. Без | undefined в объявленном типе явное присвоение undefined отклоняется, хотя свойство необязательно.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "optional-parameters"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Что добавляет noUncheckedIndexedAccess к типу индексного доступа, такого как dict[key] и arr[0]?",
    "options": [
      "Превращает результат в any",
      "Удаляет undefined из результата",
      "Добавляет undefined к типу результата, потому что ключ может не существовать",
      "Делает индексный доступ ошибкой везде"
    ],
    "correctIndex": 2,
    "explanation": "При noUncheckedIndexedAccess чтение dict[key] даёт тип значения, объединённый с undefined, точно как чтение необязательного свойства при strictNullChecks. Код должен сузить значение, прежде чем использовать его как гарантированно присутствующее.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "index-signatures"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Что производит Extract<T, U>?",
    "options": [
      "Члены T, которые присваиваемы U",
      "Каждый член T плюс каждый член U",
      "Только члены U, отсутствующие в T",
      "T с удалёнными null и undefined"
    ],
    "correctIndex": 0,
    "explanation": "Extract распределяется по T и сохраняет каждый член, присваиваемый U, отбрасывая остальные. Это дополнение к Exclude, который сохраняет члены, не присваиваемые.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Что удаляет NonNullable<T> из T?",
    "options": [
      "Все члены-строковые литералы",
      "Каждое необязательное свойство",
      "null и undefined из объединения",
      "Члены-функции T"
    ],
    "correctIndex": 2,
    "explanation": "NonNullable<T> определяется исключением null и undefined при сохранении остальных членов объединения. Параметр с типом string | null | undefined после применения становится просто string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "unions"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Чем Awaited<T> отличается от одного уровня развёртывания Promise?",
    "options": [
      "Он разворачивает Promise<Promise<number>> только один раз",
      "Он преобразует любой объект с методом then в unknown",
      "Он требует, чтобы T был функциональным типом",
      "Он рекурсивно разворачивает вложенные промисы, пока не останется непромисный тип"
    ],
    "correctIndex": 3,
    "explanation": "Awaited<T> продолжает развёртывание, пока результат сам является промисоподобным типом, поэтому Awaited<Promise<Promise<number>>> равен number. Ручной шаблон Promise<T> снял бы только один слой.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Какой тип производит Parameters<F> для функционального типа F?",
    "options": [
      "Тип кортежа типов параметров F по порядку",
      "Тип возвращаемого значения F",
      "Массив значений unknown",
      "Тип параметра this у F"
    ],
    "correctIndex": 0,
    "explanation": "Parameters<F> извлекает список параметров как кортеж, поэтому Parameters<(a: string, b: number) => void> равен [string, number]. Этот кортеж можно повторно использовать для типизации rest-параметров, переадресующих в F.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "function-types"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Для типа Greet = (name: string) => string чему равен ReturnType<Greet>?",
    "options": [
      "string",
      "void",
      "[string]",
      "(name: string) => string"
    ],
    "correctIndex": 0,
    "explanation": "ReturnType<F> читает аннотацию возвращаемого значения из функционального типа F. Здесь объявленный возврат — string, поэтому ReturnType<Greet> разрешается в string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "function-types"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Что должно выполняться относительно суженного типа в пользовательском предикате, таком как x is T?",
    "options": [
      "T должен быть подтипом, или связь супертипа свободна, подходит любой T",
      "T должен быть присваиваем типу параметра, чтобы предикат был принят",
      "Параметр должен иметь тип any, чтобы предикат работал",
      "T всегда должен быть литеральным типом"
    ],
    "correctIndex": 1,
    "explanation": "TypeScript проверяет, что тип предиката T присваиваем объявленному типу параметра, потому что охранник утверждает, что значение становится T. Утверждение несвязанного T — ошибка.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Почему интерфейс может ссылаться на самого себя в члене, как в interface Tree { children: Tree[] }, без достижения лимита рекурсии псевдонимов?",
    "options": [
      "Интерфейсы стираются, поэтому рекурсия игнорируется",
      "Самоссылки разрешены только в enum",
      "Члены интерфейсов и объектных типов вычисляются лениво, поэтому рекурсивная ссылка откладывается до использования",
      "Ссылка заменяется на any в местах использования"
    ],
    "correctIndex": 2,
    "explanation": "Члены объектных типов проверяются лениво, что как раз и позволяет напрямую рекурсивные интерфейсы и псевдонимы. Проверяющий следует по ссылке только тогда, когда конкретный член действительно нужен.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "recursive-types",
      "interfaces"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Что делает блок declare global внутри файла модуля?",
    "options": [
      "Делает весь файл скриптом без импортов",
      "Скрывает все экспорты файла",
      "Дополняет глобальные объявления и разрешён только в файле модуля",
      "Создаёт новое пространство имён для файла"
    ],
    "correctIndex": 2,
    "explanation": "Блок declare global в модуле добавляет или переопределяет глобальные объявления для всей программы. Помещение его в файл скрипта не модуля — ошибка, потому что нет области модуля, к которой привязать дополнение.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Какое ограничение действует на присвоение export = в модуле?",
    "options": [
      "Его можно свободно сочетать с именованными экспортами",
      "Его можно использовать только в файлах .d.ts для классов",
      "Экспортируемая сущность — единственное значение module.exports, и другие формы экспорта нельзя с ним смешивать",
      "Оно делает модуль пространством имён"
    ],
    "correctIndex": 2,
    "explanation": "export = моделирует CommonJS module.exports = ..., одно значение. Смешивание его с другими объявлениями экспорта — ошибка, а импорт его требует import = require(\"./x\") или esModuleInterop.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules",
      "declaration-files"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Что происходит, когда объявление функции и пространство имён с одним именем появляются в одной области?",
    "options": [
      "Пространство имён удаляется во время выполнения",
      "Ошибка дублирующего идентификатора во всех случаях",
      "Функция получает члены пространства имён как экспортированные свойства — форма слияния объявлений",
      "Функция становится абстрактной"
    ],
    "correctIndex": 2,
    "explanation": "Функции и пространства имён могут сливаться: экспортированные члены пространства имён висят на объекте функции. Это классический шаблон прикрепления помощников к вызываемому значению.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "declaration-files"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "На что влияют отображения paths в tsconfig.json?",
    "options": [
      "На раскладку выходной папки после компиляции",
      "Только на разрешение модулей спецификаторов импорта, а не на то, куда файлы выводятся",
      "На имена генерируемых файлов JavaScript",
      "На то, генерируются ли файлы объявлений"
    ],
    "correctIndex": 1,
    "explanation": "paths — это алиас на этапе разрешения: он говорит проверяющему, куда разрешается @app/util, но генерируемые спецификаторы импорта и места вывода не меняются. baseUrl задаёт начальную точку, от которой разрешаются эти шаблоны.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "modules"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Что делает skipLibCheck во время компиляции?",
    "options": [
      "Пропускает проверку всех библиотечных файлов .d.ts, обменивая их сообщения об ошибках на скорость",
      "Полностью пропускает генерацию объявлений",
      "Пропускает проверку только JavaScript в node_modules",
      "Пропускает финальный этап вывода"
    ],
    "correctIndex": 0,
    "explanation": "skipLibCheck останавливает проверяющего от проверки типов файлов объявлений, включая сторонние. Ошибки внутри ваших собственных файлов .ts по-прежнему сообщаются, но сломанные библиотечные типы останутся незамеченными.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "build-tools"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "При включённом strict какой тип по умолчанию получает переменная в предложении catch?",
    "options": [
      "any",
      "unknown",
      "never",
      "string"
    ],
    "correctIndex": 1,
    "explanation": "useUnknownInCatchVariables, часть strict, типизирует переменные catch как unknown вместо any. Код должен сужать через instanceof или typeof, прежде чем считать перехваченное значение имеющим конкретный тип.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "compiler-options"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Что делает tsc --build --force иначе, чем обычная инкрементная сборка?",
    "options": [
      "Удаляет файлы tsconfig.json",
      "Собирает без ссылок на проекты",
      "Принудительно полностью пересобирает ссылаемые проекты, игнорируя актуальное состояние",
      "Генерирует только файлы объявлений"
    ],
    "correctIndex": 2,
    "explanation": "Обычная сборка пропускает проекты, чьи входные данные не изменились. --force отбрасывает эту проверку актуальности и пересобирает каждый ссылаемый проект с нуля.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Что должно сопровождать allowImportingTsExtensions при импорте файла с его расширением .ts?",
    "options": [
      "experimentalDecorators должно быть true",
      "composite должно быть false",
      "moduleResolution должно быть classic",
      "Должно быть включено либо noEmit, либо emitDeclarationOnly, поскольку спецификатор нельзя переписать в генерируемом JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "allowImportingTsExtensions разрешает импорты вроде \"./util.ts\" только когда в выводе не ожидается ничего исполняемого, потому что расширение не может сохраниться в реальных импортах JavaScript. Сочетайте его с noEmit или emitDeclarationOnly.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Что говорит проверяющему утверждение определённого присвоения, записанное как let x!: string?",
    "options": [
      "Что x определённо присвоена до использования, подавляя ошибку определённого присвоения в стиле strictPropertyInitialization для этого объявления",
      "Что x никогда нельзя переприсваивать",
      "Что x имеет тип string | undefined",
      "Что x — глобальная переменная"
    ],
    "correctIndex": 0,
    "explanation": "Утверждение ! в позиции объявления утверждает, что переменная будет присвоена до любого чтения, видимого проверяющему. Оно заглушает жалобы на определённое присвоение для шаблонов, которым проверяющий не может проследить, например присвоение внутри колбэка.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "type-annotations",
      "strict-mode"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Что изменяет ключевое слово accessor у члена класса в генерируемой семантике?",
    "options": [
      "Делает член приватным во время выполнения",
      "Объявляет автоматический аксессор, чьё вспомогательное хранилище устанавливается семантикой defineProperty, а не обычным полем",
      "Запрещает наследование класса подклассами",
      "Превращает член в статический метод"
    ],
    "correctIndex": 1,
    "explanation": "Член accessor получает скрытое вспомогательное хранилище, устанавливаемое для каждого экземпляра с поведением, подобным Object.defineProperty, отличным и от обычных полей, и от вручную написанных геттеров и сеттеров.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "В устаревшей модели experimentalDecorators что может возвращать декоратор класса?",
    "options": [
      "Только строку с описанием класса",
      "Только undefined, всё остальное игнорируется",
      "Заменяющую функцию-конструктор, которая далее используется как значение класса",
      "Промис, разрешающийся в класс"
    ],
    "correctIndex": 2,
    "explanation": "Устаревший декоратор класса получает конструктор и может вернуть новый конструктор. Если он возвращает такой, замена — то, во что далее вычисляются ссылки на имя класса.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "classes"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Когда несколько сигнатур перегрузки могут соответствовать вызову, какую выбирает TypeScript?",
    "options": [
      "Последнюю подходящую сигнатуру",
      "Первую подходящую сигнатуру в порядке объявления",
      "Сигнатуру с наибольшим числом параметров",
      "Он всегда выбирает сигнатуру реализации"
    ],
    "correctIndex": 1,
    "explanation": "Разрешение перегрузок пробует сигнатуры в порядке их записи и использует первую, принимающую аргументы. Поэтому порядок перегрузок от наиболее конкретной к наиболее общей значим.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Что требует параметр this в типе колбэка, таком как (this: HTMLElement, e: Event) => void, в местах вызова?",
    "options": [
      "Колбэк должен быть стрелочной функцией",
      "Ничего, параметры this чисто документационны",
      "Вызывающие должны вызывать его с подходящим значением this, а передача обычной функции без этого контекста — ошибка",
      "Колбэк принимает HTMLElement как свой первый настоящий аргумент"
    ],
    "correctIndex": 2,
    "explanation": "Параметр this — подставной первый параметр: он не передаётся как аргумент, но проверяющий проверяет значение this при каждом вызове. Так API типизируют колбэки, вызываемые через .call(element).",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "this-parameter"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Что даёт пересечение двух функциональных типов, F & G, для вызываемости?",
    "options": [
      "Тип, вызываемый только через F",
      "Функцию, которую можно вызывать по любой сигнатуре и которая должна удовлетворять обеим",
      "Только сигнатуру реализации G",
      "Не вызываемый объект"
    ],
    "correctIndex": 1,
    "explanation": "Пересечение функциональных типов объединяет их сигнатуры вызова подобно набору перегрузок. Значение F & G можно вызывать любым способом, разрешённым любой сигнатурой, и оно должно быть присваиваемо обоим представлениям.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "function-types"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Если B — подтип A, к чему упрощается объединение A | (A & B) и почему?",
    "options": [
      "B",
      "never",
      "unknown",
      "A, потому что каждое значение A & B уже является A"
    ],
    "correctIndex": 3,
    "explanation": "Поскольку A & B — подтип A, добавление его к объединению с A ничего нового не вносит. TypeScript нормализует такие объединения и показывает результат как A.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "intersections"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Каков результирующий тип?\n\n```\ntype Renamed = {\n  [K in \"a\" | \"b\" as `x-${K}`]: number;\n};\n```",
    "options": [
      "{ \"x-a\": number; \"x-b\": number }",
      "{ a: number; b: number }",
      "{ \"x-a\" | \"x-b\": number }",
      "{ x: number }"
    ],
    "correctIndex": 0,
    "explanation": "Предложение as переотображает каждый ключ K в тип шаблонного литерала `x-${K}`, производя свойства \"x-a\" и \"x-b\". Тип значения остаётся number для обоих.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "template-literal-types"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Каков выводимый тип B?\n\n```\ntype A = [string, number];\ntype B = [boolean, ...A];\n```",
    "options": [
      "[boolean, string, number][]",
      "[boolean, string, number]",
      "[string, number, boolean]",
      "boolean[]"
    ],
    "correctIndex": 1,
    "explanation": "Распространение типа кортежа A внутри B вставляет его элементы на месте после элемента boolean. Результат — фиксированный кортеж [boolean, string, number].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "types"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Каков тип R?\n\n```\ntype Wrap<T> = [T] extends [string] ? \"text\" : \"other\";\ntype R = Wrap<string | number>;\n```",
    "options": [
      "\"text\"",
      "\"text\" | \"other\"",
      "string | number",
      "\"other\""
    ],
    "correctIndex": 3,
    "explanation": "Обёртывание T в кортеж останавливает распределение, поэтому всё объединение string | number проверяется сразу. Оно не расширяет [string], поэтому результат — \"other\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Каков выводимый тип R?\n\n```\ntype Ret<F> = F extends (...args: never[]) => infer R ? R : never;\ntype R = Ret<(a: number) => boolean>;\n```",
    "options": [
      "boolean",
      "number",
      "never",
      "(a: number) => boolean"
    ],
    "correctIndex": 0,
    "explanation": "Слот infer R соответствует типу возвращаемого значения проверяемого функционального типа. Для (a: number) => boolean этот слот — boolean.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Каков тип E?\n\n```\ntype E = Extract<\"a\" | 1 | \"b\", string>;\n```",
    "options": [
      "\"a\" | 1 | \"b\"",
      "\"a\" | \"b\"",
      "string",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "Extract сохраняет члены объединения, присваиваемые string, и отбрасывает остальные. И \"a\", и \"b\" сохраняются, а числовой член 1 удаляется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "unions"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Каков тип N?\n\n```\ntype N = NonNullable<string | null | undefined>;\n```",
    "options": [
      "string | null",
      "string | undefined",
      "unknown",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "NonNullable удаляет null и undefined из объединения, оставляя только string. Других членов объединения здесь уже не было.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "any-unknown-never"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Каков тип A?\n\n```\ntype A = Awaited<Promise<Promise<number>>>;\n```",
    "options": [
      "number",
      "Promise<number>",
      "Promise<Promise<number>>",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "Awaited рекурсивно разворачивает промисы, снимая оба слоя Promise, пока не останется непромисный тип. Этот финальный тип — number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Каков тип P?\n\n```\ntype P = Parameters<(name: string, age: number) => void>;\n```",
    "options": [
      "string",
      "[string, number]",
      "void",
      "number[]"
    ],
    "correctIndex": 1,
    "explanation": "Parameters<F> производит кортеж типов параметров по порядку. Для этого функционального типа кортеж — [string, number], а void вместо этого является его типом возвращаемого значения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "function-types"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Каков тип K?\n\n```\ntype K = keyof ({ a: number; b: string } | { a: number; c: boolean });\n```",
    "options": [
      "\"a\" | \"b\" | \"c\"",
      "\"b\" | \"c\"",
      "never",
      "\"a\""
    ],
    "correctIndex": 3,
    "explanation": "keyof по объединению пересекает множества ключей, сохраняя только ключи, гарантированные у каждого члена. У обоих членов есть \"a\", и ни \"b\", ни \"c\" не являются общими.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "unions"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Каков выводимый тип v?\n\n```\nfunction get<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconst v = get({ x: 1 }, \"x\");\n```",
    "options": [
      "number",
      "unknown",
      "{ x: number }",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "K выводится как литерал \"x\", поэтому индексный доступ T[K] разрешается в тип свойства x объекта, а это number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "generic-constraints"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "При включённом exactOptionalPropertyTypes что происходит на последней строке?\n\n```\ntype Opt = { name?: string };\nconst o: Opt = { name: undefined };\n```",
    "options": [
      "Компилируется, и name присутствует со значением undefined",
      "Это ошибка компиляции, потому что объявленный тип не включает undefined",
      "Компилируется, и name удаляется из объекта",
      "Выбрасывает ошибку во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "exactOptionalPropertyTypes считает присутствующее, но undefined-свойство отличным от отсутствующего. Объявленный тип string не включает undefined, поэтому присвоение отклоняется.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "optional-parameters"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "При включённом noUncheckedIndexedAccess каков выводимый тип v?\n\n```\nconst arr: number[] = [1];\nconst v = arr[0];\n```",
    "options": [
      "number",
      "number | null",
      "any",
      "number | undefined"
    ],
    "correctIndex": 3,
    "explanation": "noUncheckedIndexedAccess добавляет undefined к результатам индексного доступа, поскольку индекс может выйти за границы. Поэтому v равен number | undefined, хотя этот элемент существует.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "index-signatures"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nconst ro: readonly number[] = [1, 2];\nconst m: number[] = ro;\n```",
    "options": [
      "Это ошибка компиляции, потому что readonly-массив не присваиваем изменяемому типу массива",
      "Компилируется, и m разделяет массив",
      "Компилируется, но m становится readonly во время выполнения",
      "Выбрасывает TypeError во время выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Изменяемость однонаправлена: изменяемые массивы присваиваются readonly-массивам, но readonly-массивы нельзя присвоить туда, где ожидается мутация. Присвоение отклоняется во время компиляции.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "types"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nconst m: number[] = [1, 2];\nconst ro: readonly number[] = m;\nro.push(3);\n```",
    "options": [
      "Компилируется и добавляет 3",
      "Первые две строки компилируются, а ro.push(3) — ошибка компиляции, потому что push нет у readonly-массивов",
      "ro — копия, поэтому m не затронут",
      "Компилируется и выбрасывает во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Присвоение изменяемого массива типу readonly-массива разрешено и создаёт алиас на тот же массив. Но у readonly-массивов нет метода push, поэтому последняя строка — ошибка компиляции.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "utility-types"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Каков тип s внутри ветви if?\n\n```\nfunction f(s: string | number) {\n  const isStr = typeof s === \"string\";\n  if (isStr) {\n    return s.toUpperCase();\n  }\n}\n```",
    "options": [
      "string | number",
      "unknown",
      "never",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript сужает через алиасированные условия, хранимые в const-переменных, поэтому внутри ветви s — член string. Вызов toUpperCase поэтому разрешён.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Каков выводимый тип n?\n\n```\nlet x: string | number = \"a\";\nx = 42;\nconst n = x;\n```",
    "options": [
      "number",
      "string | number",
      "42",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "Анализ потока управления сужает x по его последнему присвоению, поэтому после x = 42 переменная имеет тип number. Объявленное объединение по-прежнему управляет будущими присвоениями.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "inference"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Каков тип pet внутри ветви if?\n\n```\nclass Animal { name = \"\"; }\nclass Dog extends Animal { bark() { return \"woof\"; } }\nfunction f(pet: Animal) {\n  if (pet instanceof Dog) {\n    return pet.bark();\n  }\n}\n```",
    "options": [
      "Animal",
      "Dog",
      "Animal | Dog",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "instanceof сужает объявленный параметр Animal до подкласса Dog внутри ветви, где доступен bark. Вне ветви тип остаётся Animal.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Каков тип v.x внутри ветви if?\n\n```\ntype A = { kind: \"a\"; x: number };\ntype B = { kind: \"b\" };\nfunction f(v: A | B) {\n  if (\"x\" in v) {\n    return v.x;\n  }\n}\n```",
    "options": [
      "number | undefined",
      "unknown",
      "never",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "Оператор in сужает объединение до членов, объявляющих x, оставляя только A в этой ветви. Поэтому чтение v.x имеет тип number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nenum Dir { Up = \"up\" }\nconst lookup = Dir as unknown as Record<string, string>;\nconsole.log(lookup[\"up\"]);\n```",
    "options": [
      "\"Up\"",
      "\"up\"",
      "undefined",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "Строковые enum генерируют только отображение имя-в-значение и без обратного отображения. Поиск значения \"up\" как ключа ничего не находит, поэтому результат — undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Каков выводимый тип d?\n\n```\nenum Direction { Up, Down }\nconst d = Direction.Up;\n```",
    "options": [
      "Direction",
      "Direction.Up",
      "number",
      "string"
    ],
    "correctIndex": 1,
    "explanation": "const, инициализированная конкретным членом enum, сохраняет этот тип члена, Direction.Up, вместо расширения до всего enum. Объявление let расширило бы до Direction.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "inference"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\nfunction create<T>(id: T, fallback: NoInfer<T>) {\n  return fallback;\n}\ncreate(1, \"x\");\n```",
    "options": [
      "Компилируется и возвращает \"x\"",
      "Компилируется, и T выводится как string | number",
      "Компилируется, и T выводится из второго аргумента",
      "Это ошибка компиляции, потому что fallback должен соответствовать T, выведенному из первого аргумента"
    ],
    "correctIndex": 3,
    "explanation": "NoInfer не даёт второму аргументу влиять на T, который зафиксирован как number первым аргументом. Строка \"x\" затем не проходит проверку типов против NoInfer<number>.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Каков тип P?\n\n```\ntype Parse<S> = S extends `${infer A}-${infer B}` ? [A, B] : never;\ntype P = Parse<\"a-1\">;\n```",
    "options": [
      "[\"a\", \"1\"]",
      "[string, string]",
      "[\"a-1\"]",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "Шаблон шаблонного литерала разбивает \"a-1\" по дефису, захватывая \"a\" в A и \"1\" в B. Оба захвата сохраняют свои литеральные типы из исходного строкового типа.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "conditional-types"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Каков тип V?\n\n```\ntype Props = { a: { b: number } };\ntype V = Props[\"a\"][\"b\"];\n```",
    "options": [
      "{ b: number }",
      "number",
      "\"b\"",
      "Props"
    ],
    "correctIndex": 1,
    "explanation": "Типы индексного доступа цепочкой: Props[\"a\"] равен { b: number }, а индексация этого по \"b\" даёт number. Так считываются типы вложенных свойств из объектного типа.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "object-types",
      "keyof"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "При включённом strictPropertyInitialization что происходит при компиляции этого класса?\n\n```\nclass C {\n  x!: string;\n  get() { return this.x.length; }\n}\n```",
    "options": [
      "Это по-прежнему ошибка, потому что строгий режим запрещает !",
      "Компилируется, но x — ошибка во время выполнения",
      "Вместо этого требуется параметр конструктора",
      "Компилируется, потому что утверждение определённого присвоения обещает, что x будет присвоена до использования"
    ],
    "correctIndex": 3,
    "explanation": "! в x!: string утверждает определённое присвоение, удовлетворяя strictPropertyInitialization для шаблонов, которые проверяющий не может отследить. Без него объявление было бы ошибкой.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "strict-mode"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nclass A {\n  #n = 1;\n}\nconst a = new A();\nconsole.log(a.#n);\n```",
    "options": [
      "Печатает 1",
      "Печатает undefined",
      "Это ошибка компиляции, потому что #n можно ссылаться только внутри тела класса",
      "Компилируется и обходит приватность как TypeScript private"
    ],
    "correctIndex": 2,
    "explanation": "Поля # в JavaScript ограничены телом класса синтаксически, в отличие от TypeScript private, который является только правилом проверяющего. Ссылка на a.#n вне класса даже не разбирается как доступ к полю.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Каков выводимый тип r?\n\n```\ntype F = ((a: string) => string) & ((a: number) => number);\ndeclare const f: F;\nconst r = f(1);\n```",
    "options": [
      "number",
      "string",
      "string | number",
      "void"
    ],
    "correctIndex": 0,
    "explanation": "Пересечение функциональных типов сливает их сигнатуры вызова в набор перегрузок. Вызов с числом выбирает числовую сигнатуру, поэтому r имеет тип number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "function-types"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Каков тип E?\n\n```\nconst arr = [1, 2] satisfies number[];\ntype E = (typeof arr)[number];\n```",
    "options": [
      "1 | 2",
      "number",
      "number[]",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "satisfies проверяет массив против number[], не меняя его выводимый тип, который расширился до number[]. Индексация его по number поэтому даёт number, а не литеральные типы элементов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Каков тип Full?\n\n```\ntype Full<T> = { [K in keyof T]-?: T[K] };\ntype Full = Full<{ a?: string; b?: number }>;\nconst v: Full = { a: \"x\" };\n```",
    "options": [
      "{ a?: string; b?: number }",
      "{ a: string }",
      "{ readonly a: string; readonly b: number }",
      "{ a: string; b: number }"
    ],
    "correctIndex": 3,
    "explanation": "Модификатор -? удаляет необязательность у каждого отображаемого свойства. Последняя строка затем в реальном коде станет ошибкой, потому что b обязательно, что как раз и является целью отображаемого типа.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\ntype Locked<T> = { readonly [K in keyof T]: T[K] };\ntype L = Locked<{ a: number }>;\nconst m: L = { a: 1 };\nm.a = 2;\n```",
    "options": [
      "Это ошибка компиляции, потому что a в L доступна только для чтения",
      "Компилируется и меняет a на 2",
      "Выбрасывает во время выполнения",
      "Компилируется, потому что readonly применим только к массивам"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор readonly в отображаемом типе делает каждое свойство результата доступным только для чтения. Переприсвоение m.a после инициализации поэтому является ошибкой компиляции.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Каков тип R?\n\n```\ntype ToArr<T> = T extends string ? T[] : never;\ntype R = ToArr<string | number>;\n```",
    "options": [
      "string[] | number[]",
      "string[]",
      "never",
      "(string | number)[]"
    ],
    "correctIndex": 1,
    "explanation": "Условный тип распределяется по объединению, потому что T голый: string даёт string[], а number даёт never, и объединение этих результатов отбрасывает never. Итог — string[].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Каков тип V?\n\n```\ntype Prop<T> = T extends { value: infer V } ? V : never;\ntype V = Prop<{ value: boolean }>;\n```",
    "options": [
      "{ value: boolean }",
      "never",
      "unknown",
      "boolean"
    ],
    "correctIndex": 3,
    "explanation": "Образец сопоставляет объекты со свойством value и выводит V как тип этого свойства. Для { value: boolean } захваченный тип — boolean.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Каков тип L?\n\n```\ntype L = Lowercase<\"ON\" | \"Off\">;\n```",
    "options": [
      "\"on\" | \"off\"",
      "\"ON\" | \"Off\"",
      "string",
      "\"on\""
    ],
    "correctIndex": 0,
    "explanation": "Lowercase — дистрибутивный встроенный тип манипуляции строками, применяемый к каждому члену объединения отдельно. Оба литерала приводятся к нижнему регистру, давая \"on\" | \"off\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "unions"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Каков тип B?\n\n```\ntype Box<T = number> = { v: T };\ntype B = Box;\n```",
    "options": [
      "{ v: unknown }",
      "{ v: number }",
      "{ v: string }",
      "Box<number> без аргументов — ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Когда generic-псевдоним типа используется без аргументов, незаполненные параметры откатываются к значениям по умолчанию. Поэтому Box означает Box<number>, объект с числовым свойством v.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "type-aliases"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Каков тип R?\n\n```\nfunction id(n: number) {\n  return n;\n}\ntype R = ReturnType<typeof id>;\n```",
    "options": [
      "typeof id",
      "(n: number) => number",
      "unknown",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "typeof id читает функциональный тип, ReturnType извлекает его аннотацию возврата, и выводимый здесь тип возврата — number. Тип параметра number не является частью результата.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "typeof"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Каков тип I?\n\n```\nclass Widget {\n  name = \"\";\n}\ntype I = InstanceType<typeof Widget>;\n```",
    "options": [
      "Widget",
      "typeof Widget",
      "never",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "InstanceType<F> берёт тип конструктора и производит тип его экземпляров. Применённый к typeof Widget, он разрешается в сам Widget.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "classes"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Каков выводимый тип made?\n\n```\nclass Animal { name = \"\"; }\nclass Dog extends Animal { bark() { return \"woof\"; } }\nfunction make<T extends abstract new () => Animal>(ctor: T): InstanceType<T> {\n  return new ctor();\n}\nconst made = make(Dog);\n```",
    "options": [
      "Animal",
      "Dog",
      "typeof Dog",
      "abstract new () => Animal"
    ],
    "correctIndex": 1,
    "explanation": "Абстрактная сигнатура конструирования требует конструктор, производящий Animal, а InstanceType<T> разрешается в тип экземпляра фактического аргумента. Передача Dog поэтому даёт Dog.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "utility-types"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nclass A { private x = 1; }\nclass B { private x = 1; }\nconst a: A = new B();\n```",
    "options": [
      "Компилируется, потому что формы совпадают",
      "Компилируется, но x недоступен",
      "Выбрасывает во время выполнения",
      "Это ошибка компиляции, потому что приватные члены должны происходить из одного объявления"
    ],
    "correctIndex": 3,
    "explanation": "Приватные члены делают типы номинальными для совместимости: B неприсваиваем A, потому что его приватный x происходит из другого объявления, хотя формы выглядят одинаково.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Что происходит внутри этого кода при компиляции в строгом режиме?\n\n```\nclass A { protected x = 1; }\nclass B extends A {\n  read(other: A) { return other.x; }\n}\n```",
    "options": [
      "Это ошибка компиляции, потому что доступ к protected через ссылку на базовый класс запрещён в подклассе",
      "Компилируется и возвращает 1",
      "Компилируется, только если other типизирован как any",
      "Выбрасывает во время выполнения при вызове read"
    ],
    "correctIndex": 0,
    "explanation": "Подкласс может обращаться к protected-членам только через ссылки, типизированные как он сам или его подкласс. Чтение other.x, где other имеет тип A, базовый тип, отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "При включённом noImplicitOverride что происходит при компиляции этого?\n\n```\nclass A { run() { return 1; } }\nclass B extends A {\n  run() { return 2; }\n}\n```",
    "options": [
      "Компилируется нормально",
      "Это ошибка компиляции, пока run не помечен модификатором override",
      "Делает run приватным",
      "Выбрасывает при создании экземпляра B"
    ],
    "correctIndex": 1,
    "explanation": "noImplicitOverride требует ключевого слова override у членов, переопределяющих член базы. Без него переопределяющий метод сообщается как ошибка, даже когда сигнатуры совпадают.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "compiler-options"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nclass C {\n  accessor count = 5;\n}\nconsole.log(new C().count);\n```",
    "options": [
      "undefined",
      "Функцию",
      "Ошибку во время выполнения",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "Член accessor инициализируется из своего инициализатора как поле, устанавливается с семантикой defineProperty. Чтение count на экземпляре даёт инициализированное значение 5.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst C = class {\n  greet() { return \"hi\"; }\n};\nconsole.log(new C().greet());\n```",
    "options": [
      "undefined",
      "Ошибка компиляции, потому что классовым выражениям нужно имя",
      "\"hi\"",
      "TypeError во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Классовое выражение вычисляется в значение конструктора, привязанное к C, точно как объявление. Создание его экземпляра и вызов greet печатает \"hi\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "object-types"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Что разрешает это объявление?\n\n```\ndeclare global {\n  interface Window {\n    version: string;\n  }\n}\nconst v: string = window.version;\n```",
    "options": [
      "Ничего, declare global недопустим в модулях",
      "Создаёт локальную переменную с именем version",
      "Дополняет глобальный интерфейс Window так, что window.version — известное строковое свойство",
      "Объявляет модуль с именем global"
    ],
    "correctIndex": 2,
    "explanation": "В файле модуля declare global дополняет глобальные объявления по всей программе. После этого блока проверяющий знает, что у Window есть свойство version: string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nfunction greet() { return \"hi\"; }\nnamespace greet {\n  export const lang = \"en\";\n}\nconsole.log(greet.lang);\n```",
    "options": [
      "\"en\"",
      "undefined",
      "Ошибка компиляции, потому что функция и пространство имён не могут иметь одно имя",
      "\"hi\""
    ],
    "correctIndex": 0,
    "explanation": "Пространство имён может сливаться с функцией того же имени, прикрепляя свои экспортированные члены как свойства объекта функции. Поэтому greet.lang читает \"en\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "function-types"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "При baseUrl \".\" и paths { \"@lib/*\": [\"src/*\"] } в tsconfig.json куда разрешается этот импорт?\n\n```\nimport { util } from \"@lib/util\";\n```",
    "options": [
      "node_modules/@lib/util",
      "Корень текущей папки",
      "src/util относительно baseUrl",
      "Не разрешается, потому что paths нужны абсолютные URL"
    ],
    "correctIndex": 2,
    "explanation": "Шаблон @lib/* соответствует @lib/util и подставляет захваченную часть в src/*, давая src/util. paths влияет только на разрешение, а не на генерируемый спецификатор.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "modules"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "При skipLibCheck true что происходит, когда сторонний файл .d.ts содержит ошибку типа, но ваш код проходит проверку типов?\n\n```\n// tsconfig: { \"compilerOptions\": { \"skipLibCheck\": true } }\nimport { run } from \"legacy-lib\";\nrun();\n```",
    "options": [
      "Сборка всегда падает на ошибке библиотеки",
      "Ошибка сообщается только во время выполнения",
      "Всё равно ничего не генерируется, потому что tsc останавливается",
      "Сборка проходит успешно, потому что файлы объявлений не проверяются на типы"
    ],
    "correctIndex": 3,
    "explanation": "skipLibCheck исключает файлы .d.ts из проверки, поэтому ошибки внутри библиотечных объявлений игнорируются. Ваши собственные файлы .ts по-прежнему полностью проверяются.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "declaration-files"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "При включённом strict что происходит при компиляции этого?\n\n```\ntry {\n  throw \"boom\";\n} catch (e) {\n  e.toUpperCase();\n}\n```",
    "options": [
      "Компилируется и вызывает toUpperCase на строке",
      "Компилируется, потому что переменные catch — any",
      "Это ошибка компиляции, потому что e имеет тип unknown и не имеет методов до сужения",
      "Вместо этого выбрасывает ошибку во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "При strict переменные catch имеют тип unknown (useUnknownInCatchVariables), а не any. Вызов метода требует предварительного сужения, например через typeof e === \"string\".",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "narrowing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Какой тип даёт символам значений объявление KEY?\n\n```\ndeclare const KEY: unique symbol;\ntype Dict = { [KEY]: string };\n```",
    "options": [
      "symbol",
      "string",
      "unique symbol",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "const, объявленная с типом unique symbol, имеет этот уникальный символьный тип, который можно использовать как вычисляемый ключ свойства в типе. Обычный тип symbol слишком широк, чтобы быть ключом конкретного объектного типа.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "types",
      "literals"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Каков выводимый тип v?\n\n```\ntype Cb = () => void;\nconst cb: Cb = () => 42;\nconst v = cb();\n```",
    "options": [
      "42",
      "void",
      "number",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Тип колбэка объявляет возврат void, поэтому функция, возвращающая 42, принимается, а её возвращаемое значение отбрасывается на уровне типов. Поэтому v имеет тип void.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Каков тип C[\"x\"]?\n\n```\ntype A = { x: string };\ntype B = { x: \"on\" };\ntype C = A & B;\n```",
    "options": [
      "string",
      "never",
      "string | \"on\"",
      "\"on\""
    ],
    "correctIndex": 3,
    "explanation": "Пересечение двух объявлений пересекает их свойства x: string & \"on\" сводится к литеральному типу \"on\". Только это значение удовлетворяет обеим сторонам.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "literals"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nconst pair = [\"a\", 1] as const;\npair[0] = \"b\";\n```",
    "options": [
      "Компилируется и меняет элемент",
      "Выбрасывает во время выполнения",
      "Это ошибка компиляции, потому что as const сделал кортеж readonly",
      "Компилируется, потому что массивы изменяемы"
    ],
    "correctIndex": 2,
    "explanation": "as const делает массив readonly-кортежем, а его элементы — литералами. Присвоение pair[0] после этого — ошибка компиляции, в отличие от случая с изменяемым расширенным массивом.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "types"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Почему генерация объявлений может завершиться ошибкой об имени private, когда экспортируемая функция возвращает экземпляр неэкспортируемого класса?",
    "options": [
      "Файлы объявлений вообще не могут содержать типы классов",
      "Генерируемый .d.ts должен был бы назвать тип, который не экспортируется, поэтому проверяющий сообщает, что имя приватно и не может быть упомянуто",
      "Классы всегда должны быть абстрактными для генерации",
      "Типы возвращаемых значений никогда не записываются в файлы объявлений"
    ],
    "correctIndex": 1,
    "explanation": "Файл .d.ts может ссылаться только на имена, которые он экспортирует или импортирует. Когда публичная сигнатура упоминает неэкспортируемый класс, генерация объявлений не может записать валидное имя для него и сообщает ошибку приватного имени.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "classes"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Что делает stripInternal с объявлениями, помеченными тегом JSDoc @internal, во время генерации объявлений?",
    "options": [
      "Опускает эти объявления из генерируемых файлов .d.ts",
      "Делает их приватными во время выполнения",
      "Удаляет исходные файлы",
      "Переименовывает их в выводе"
    ],
    "correctIndex": 0,
    "explanation": "При включённом stripInternal члены и объявления, помеченные @internal, опускаются из генерируемых файлов объявлений. Они по-прежнему существуют в выводе JavaScript и в исходнике, просто не в публичных типах.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "declaration-files"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Почему функция утверждения должна принимать простой параметр-идентификатор, а не деструктурированный шаблон?",
    "options": [
      "Шаблоны всегда медленнее проверять",
      "У функций утверждения может быть всего один параметр",
      "Деструктурирование запрещено во всех сигнатурах функций",
      "Сужению нужна именованная ссылка, к которой применить утверждение, а деструктурированный шаблон её не даёт"
    ],
    "correctIndex": 3,
    "explanation": "Сигнатура утверждения утверждает что-то о конкретной ссылке, например asserts value is string. У деструктурированного параметра нет единой ссылки для сужения, поэтому функции утверждения требуют обычного идентификатора.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Как обычно предотвращают бесконечное инстанцирование намеренно завершающегося рекурсивного условного типа, такого как тип обхода дерева с ограничением глубины?",
    "options": [
      "Делая каждый уровень использующим any",
      "Неся счётчик глубины, обычно кортеж, растущий на каждом уровне, и останавливаясь при достижении предела",
      "Отключив структурную типизацию",
      "Обернув весь тип в unknown"
    ],
    "correctIndex": 1,
    "explanation": "Рекурсивные условные типы, отображающиеся по вложенным структурам, несут кортеж-счётчик, распространяя на один элемент больше на каждом уровне. Когда кортеж достигает выбранной длины, условный тип возвращает базовый случай вместо дальнейшей рекурсии.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "conditional-types"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "В чём ключевое различие между аннотированием переменной и утверждением её типа через as?",
    "options": [
      "Они идентичны по эффекту",
      "Аннотации проверяются против инициализатора, а утверждение as говорит проверяющему доверять программисту и не выполняет такой проверки",
      "Утверждения as генерируют код преобразования во время выполнения",
      "Аннотации работают только на параметрах функций"
    ],
    "correctIndex": 1,
    "explanation": "Аннотация объявляет предполагаемый тип, и инициализатор должен быть ему присваиваем, поэтому несоответствия — ошибки. Утверждение as обходит эту проверку решением, поэтому может скрывать настоящие баги.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "types"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Что происходит, когда одно и то же имя псевдонима типа объявлено дважды в одной области?",
    "options": [
      "Два псевдонима сливаются как интерфейсы",
      "Более поздний псевдоним молча побеждает",
      "Это ошибка дублирующего идентификатора, в отличие от интерфейсов, которые могут сливаться",
      "Оба псевдонима становятся any"
    ],
    "correctIndex": 2,
    "explanation": "Псевдонимы типов не могут сливаться по объявлениям: второй псевдоним с тем же именем — ошибка. Интерфейсы — конструкция, предназначенная для слияния по нескольким объявлениям в одной области.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "interfaces"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Какие сигнатуры перегруженной функции видны вызывающим?",
    "options": [
      "Только сигнатура реализации",
      "Сигнатуры перегрузок, а сама сигнатура реализации недоступна для вызова извне",
      "Все сигнатуры, включая реализацию",
      "Никакие, перегрузки полностью стираются"
    ],
    "correctIndex": 1,
    "explanation": "Вызывающие видят только объявленные сигнатуры перегрузок; сигнатура реализации существует лишь чтобы описывать тело функции. Вызов с аргументами, соответствующими только реализации, — ошибка.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "В позиции возврата какой тип сохраняет выражение, проверенное через satisfies?",
    "options": [
      "Тип ограничения, против которого оно было проверено",
      "unknown",
      "never",
      "Собственный узкий выводимый тип, а ограничение используется только для проверки"
    ],
    "correctIndex": 3,
    "explanation": "satisfies проверяет выражение против ограничения, но не меняет его тип, где бы оно ни появилось. Возвращаемый литерал объекта поэтому сохраняет свои свойства с литеральными типами в выводимом типе возврата.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Что добавляет emitDecoratorMetadata в генерируемый JavaScript для декорированных членов класса?",
    "options": [
      "Проверку аргументов декораторов во время выполнения",
      "Метаданные design:type, описывающие отражённые типы, сохраняемые через Reflect.metadata при наличии",
      "Отдельный файл .d.ts на каждый декоратор",
      "Автоматические контейнеры внедрения зависимостей"
    ],
    "correctIndex": 1,
    "explanation": "При emitDecoratorMetadata компилятор генерирует вызовы __metadata(\"design:type\", ...), выведенные из аннотаций типов у декорированных членов. Фреймворки читают эти метаданные через полифилл Reflect.metadata.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "declaration-emit"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Когда tsc --build обрабатывает ссылки на проекты, в каком порядке строятся проекты?",
    "options": [
      "В порядке зависимостей, поэтому ссылаемые проекты строятся до проектов, которые на них ссылаются",
      "По алфавиту имени папки",
      "В обратном порядке зависимостей",
      "Все проекты полностью параллельно без порядка"
    ],
    "correctIndex": 0,
    "explanation": "Ссылки на проекты образуют направленный граф, и сборка проходит по нему топологически, сначала строя зависимости. Ссылающийся проект затем может потребить только что построенные объявления своих зависимостей.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Почему псевдоним типа, такой как type Handler = () => Handler, принимается, несмотря на самоссылку?",
    "options": [
      "Самоссылающиеся псевдонимы заменяются на any",
      "Псевдоним проверяется только когда к члену фактически обращаются, откладывая рекурсивную ссылку",
      "Он принимается только внутри пространств имён",
      "Функциональные типы освобождены от любой проверки"
    ],
    "correctIndex": 1,
    "explanation": "Ссылки в позициях членов и возврата вычисляются лениво, поэтому рекурсивному псевдониму не нужно бесконечное развёртывание во время объявления. Проверяющий следует по ссылке только когда конкретное использование этого требует.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Какой тип развивается для let arr = [] с последующим arr.push(1) и позже arr.push(\"two\") в файле .ts?",
    "options": [
      "never[] с самого начала",
      "any[] навсегда, без проверок",
      "string[] только после первого push",
      "Развивающийся тип массива, расширяющийся с каждым push и заканчивающийся как (string | number)[] с ошибками для неверных последующих использований"
    ],
    "correctIndex": 3,
    "explanation": "Пустой литерал массива в изменяемой привязке получает развивающийся тип: push расширяют его, а места присвоения проверяются против развивающегося типа элемента. Поэтому push несвязанных значений по-прежнему вызывает ошибку.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "type-annotations"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Что описывает сигнатура конструирования в интерфейсе, записанная как new (x: number): Foo?",
    "options": [
      "Тип функции-конструктора, чьи вызовы через new производят экземпляры Foo",
      "Метод, который должен называться new",
      "Статическое свойство",
      "Метод экземпляра, возвращающий Foo"
    ],
    "correctIndex": 0,
    "explanation": "Сигнатура конструирования типизирует поведение вызова через new значения-конструктора. Интерфейсы и псевдонимы типов используют её, чтобы абстрактно описывать фабрики и конструкторы классов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "classes"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Какое влияние имеют метки в типе кортежа, такие как [x: number, y: number], на присваиваемость?",
    "options": [
      "Помеченные кортежи принимают только объекты с этими ключами",
      "Метки — документация для редакторов и сообщений об ошибках и не влияют на присваиваемость",
      "Метки делают элементы кортежа необязательными",
      "Метки становятся именами свойств во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Метки кортежей называют позиции для читаемости, IntelliSense и более ясных ошибок. На уровне типов [x: number, y: number] — тот же кортеж, что и [number, number].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "types"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Для функции f(x?: string) какие вызовы допустимы без exactOptionalPropertyTypes?",
    "options": [
      "Только f()",
      "f(null)",
      "f(0)",
      "И f(), и f(undefined)"
    ],
    "correctIndex": 3,
    "explanation": "Необязательный параметр внутри функции имеет тип string | undefined. Поэтому пропуск аргумента и явная передача undefined оба принимаются.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Может ли rest-параметр появляться где-либо, кроме последней позиции в списке параметров?",
    "options": [
      "Да, если он типизирован как кортеж",
      "Нет, rest-параметр должен быть последним параметром",
      "Только в сигнатурах перегрузок",
      "Да, когда у него есть значение по умолчанию"
    ],
    "correctIndex": 1,
    "explanation": "Как и в JavaScript, rest-параметр собирает все оставшиеся аргументы, поэтому всё после него никогда не могло бы получить значение. TypeScript обеспечивает, что он является последним параметром.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Что делает аргумент thisArg у Array.prototype.forEach?",
    "options": [
      "Становится первым аргументом колбэка",
      "Игнорируется проверяющим",
      "Поставляет значение this, видимое колбэку не стрелочной функции, типизированное через параметр this колбэка",
      "Задаёт длину массива"
    ],
    "correctIndex": 2,
    "explanation": "forEach передаёт thisArg как this колбэкам обычным функциям, и библиотечные типы захватывают это параметром this в сигнатуре колбэка. Стрелочные функции игнорируют это, потому что сохраняют свой лексический this.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "this-parameter"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Какие типы ключей может использовать индексная сигнатура в объектном типе?",
    "options": [
      "string, number или symbol, каждый объявлен собственной индексной сигнатурой",
      "Только строковые ключи",
      "Только числовые ключи в интерфейсах",
      "Любой объектный тип как ключ"
    ],
    "correctIndex": 0,
    "explanation": "Индексные сигнатуры принимают типы ключей string, number и symbol, и разные виды могут сосуществовать. Свойства должны соответствовать сигнатуре вида своего ключа.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Почему const enum являются ошибкой при включённом isolatedModules?",
    "options": [
      "Const enum требуют больше памяти",
      "Enum вообще запрещены в модулях",
      "Изолированная транспиляция отдельных файлов не может встраивать значения const enum из других файлов, поэтому сочетание отклоняется",
      "Const enum требуют генерации объявлений"
    ],
    "correctIndex": 2,
    "explanation": "У const enum нет объекта во время выполнения; его использования встраиваются во время компиляции. При isolatedModules транспилятор, обрабатывающий по одному файлу, не имеет этой межфайловой информации, поэтому сочетание запрещено.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "compiler-options"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Почему never называют нижним типом системы типов TypeScript?",
    "options": [
      "Это супертип каждого типа",
      "Он присваиваем каждому другому типу, а никакое не-never значение ему не присваиваемо",
      "Он появляется только как тип возвращаемого значения",
      "Он идентичен unknown"
    ],
    "correctIndex": 1,
    "explanation": "never является подтипом всего, потому что пустое множество значений вакуально подходит любому ограничению. Поэтому исчерпывающий switch также оставляет своё оставшееся значение типизированным как never.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "types"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Почему в файле .tsx generic-стрелочную функцию обычно нужно записывать с завершающей запятой, как в <T,>(x: T) => x?",
    "options": [
      "Запятая объявляет два параметра типа",
      "Стрелка, начинающаяся с <T>, была бы разобрана как JSX",
      "Generics запрещены в стрелочных функциях в .tsx",
      "Запятая включает вывод"
    ],
    "correctIndex": 1,
    "explanation": "В файлах .tsx конструкция <T> в позиции выражения начинает JSX-элемент, поэтому голая generic-стрелка — синтаксическая ошибка. Завершающая запятая <T,> делает намерение однозначным для парсера.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "function-types"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Что происходит, если аргумент типа по умолчанию не удовлетворяет ограничению своего параметра, как в function f<T extends string = number>() {}?",
    "options": [
      "Значение по умолчанию молча заменяется на string",
      "Ограничение игнорируется",
      "Это ошибка компиляции, потому что значение по умолчанию должно удовлетворять ограничению",
      "Функция становится не-generic"
    ],
    "correctIndex": 2,
    "explanation": "Значения по умолчанию проверяются как другие аргументы типов: number неприсваиваем ограничению string. Объявление такого значения по умолчанию отклоняется в месте объявления.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Для класса C что обозначает typeof C?",
    "options": [
      "Экземпляр C",
      "Тип функции-конструктора C, применимый там, где ожидается конструируемый C",
      "Только тип объекта прототипа",
      "Строку с именем класса"
    ],
    "correctIndex": 1,
    "explanation": "typeof на значении класса читает его тип функции-конструктора, точно как typeof читает тип значения функции. Типы экземпляров записываются одним только именем класса, а не typeof.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "classes"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Что применяет keyof к типу массива, такому как string[]?",
    "options": [
      "Только \"length\"",
      "Только числовые индексы",
      "Тип числового индекса",
      "Числовые индексы плюс имена методов и свойств массива, такие как \"length\" и \"push\""
    ],
    "correctIndex": 3,
    "explanation": "keyof читает все имена свойств типа, включая унаследованные члены Array.prototype. Для массивов это означает индексную сигнатуру number плюс имена вроде length, push и map.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "types"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "В файле модуля что делает дополнение существующего модуля через declare module \"some-lib\" { ... }?",
    "options": [
      "Добавляет объявления к существующим экспортам модуля без замены его реализации",
      "Создаёт совершенно новый модуль времени выполнения",
      "Удаляет исходные экспорты",
      "Делает файл скриптом"
    ],
    "correctIndex": 0,
    "explanation": "Блок declare module в файле модуля выполняет дополнение модуля: новые экспорты сливаются с названным существующим модулем. Он добавляет типы, а не предоставляет реализацию во время выполнения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Во время разрешения перегрузок как выводятся аргументы типов для каждой кандидатной сигнатуры?",
    "options": [
      "Только сигнатура реализации вносит вклад в вывод",
      "Вывод выполняется один раз глобально до попытки сигнатур",
      "Каждая сигнатура перегрузки пробуется с собственным выводом, и используется первая сигнатура, принимающая вызов",
      "Сигнатуры перегрузок не могут включать generics"
    ],
    "correctIndex": 2,
    "explanation": "Проверяющий пытается сигнатуры по порядку, запуская вывод независимо для каждого кандидата. Поэтому более поздняя сигнатура может вывести другие аргументы типов, чем более ранняя неудавшаяся.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "generics"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "После вызова функции, объявленной с типом возврата asserts x is T, как проверяющий относится к x в последующем коде?",
    "options": [
      "Как к типу T, исходя из того, что функция либо это устанавливает, либо не возвращается нормально",
      "Как к unknown до второй проверки",
      "Как к типу T только внутри тела функции",
      "Как к any"
    ],
    "correctIndex": 0,
    "explanation": "Сигнатура утверждения говорит проверяющему, что нормальный возврат подразумевает истинность утверждённого типа. Поэтому функции утверждения обычно выбрасывают при неудаче вместо возврата boolean.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Если переменная аннотирована как string | number и инициализирована \"a\", каков объявленный тип потока до любого переприсвоения?",
    "options": [
      "\"a\"",
      "string",
      "Объединение string | number, потому что аннотация фиксирует тип вместо вывода только из инициализатора",
      "unknown"
    ],
    "correctIndex": 2,
    "explanation": "Явная аннотация переопределяет вывод для объявления, поэтому переменная управляется string | number с самого начала. Сужение по потоку управления может уточнять чтения, но аннотация остаётся объявленным типом.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "unions"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Какой тип возврата выводится для функции, которая возвращает 1 в одной ветви и \"x\" в другой, без аннотации?",
    "options": [
      "number | string",
      "any",
      "1 | \"x\" только в контекстах const",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "Выражения возврата расширяются и объединяются, давая наилучший общий тип возврата number | string. Аннотирование типа возврата — способ сузить этот контракт.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "function-types"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Насколько глубоко as const применяется к вложенному значению, такому как { list: [1, 2] }?",
    "options": [
      "Только самый внешний объект становится readonly",
      "Применяется рекурсивно, делая каждый вложенный объект и массив readonly с литеральными типами",
      "Влияет только на примитивные свойства",
      "Не оказывает эффекта ниже первого уровня"
    ],
    "correctIndex": 2,
    "explanation": "as const глубокий: вложенные массивы становятся readonly-кортежами, а вложенные свойства сохраняют литеральные типы. Именно эта глубина отличает его от поверхностного отображения Readonly<T>.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "type-annotations"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Что фиксирует инстанцирование generic-интерфейса, такого как Box<string>, для его членов?",
    "options": [
      "Ничего, члены остаются generic в местах использования",
      "Аргументы типов подставляются вместо параметров интерфейса в каждом типе члена",
      "Интерфейс становится классом",
      "Аргументы типов стираются только для интерфейсов"
    ],
    "correctIndex": 1,
    "explanation": "Использование Box<string> подставляет string вместо параметра типа по всему объявлению. Член value: T, объявленный в интерфейсе, тогда является строкой для этого инстанцирования.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "generics"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Почему чтение свойства, существующего только у одного члена объединения, является ошибкой без сужения?",
    "options": [
      "Свойства объединений вообще нельзя читать",
      "Другие члены могут не иметь этого свойства, поэтому доступ не гарантированно безопасен",
      "Свойства должны объявляться с публичным доступом",
      "Все члены объединения должны быть классами"
    ],
    "correctIndex": 1,
    "explanation": "Значение объединения может быть членом без этого свойства, поэтому проверяющий отклоняет незащищённый доступ. Предварительное сужение доказывает, какой член присутствует.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "narrowing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Как пересечение распределяется по объединению в (A | B) & C?",
    "options": [
      "Всегда сводится к never",
      "Становится A | B | C",
      "Полностью отбрасывает C",
      "Нормализуется в (A & C) | (B & C)"
    ],
    "correctIndex": 3,
    "explanation": "Пересечение распределяется по объединению точно как в алгебре множеств: каждый член объединения пересекается с C отдельно. TypeScript нормализует результат в это объединение пересечений.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "unions"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Что делает отображаемый тип гомоморфным, как в { [K in keyof T]: T[K] }?",
    "options": [
      "Отображение по keyof T, которое автоматически сохраняет модификаторы readonly и optional из T",
      "Использование только строковых ключей",
      "Добавление ключевого слова readonly перед скобкой",
      "Отображение по явному литеральному объединению"
    ],
    "correctIndex": 0,
    "explanation": "Когда отображаемый тип проходит напрямую по keyof T, TypeScript копирует каждый модификатор свойства из источника. Отображение по вручную написанному объединению ключей вместо этого начинает с нуля.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "keyof"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Как Omit<T, K> концептуально строится из других утилитарных типов?",
    "options": [
      "Как T с удалённым K через Record",
      "Как Pick<T, Exclude<keyof T, K>>, сохраняя каждое свойство, кроме находящихся в K",
      "Как Partial<T> минус K",
      "Как Extract<T, K>"
    ],
    "correctIndex": 1,
    "explanation": "Omit сначала исключает нежелательные ключи из keyof T, а затем выбирает оставшиеся свойства через Pick. При входе-объединении операция применяется к каждому члену через эти строительные блоки.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Каков результат вычисления условного типа, чей проверяемый тип всё ещё является неразрешённым параметром типа?",
    "options": [
      "Остаётся отложенным и неразрешённым, пока параметр не будет инстанцирован конкретным типом",
      "Немедленно разрешается в ложную ветвь",
      "Разрешается в unknown",
      "Ошибка — записывать такой тип"
    ],
    "correctIndex": 0,
    "explanation": "Условные типы ленивы: при абстрактном T ещё нет факта, поэтому тип остаётся ожидающим. Инстанцирование generic поставляет отсутствующий факт, и вычисление продолжается.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Какие составляющие типы можно встраивать в тип шаблонного литерала?",
    "options": [
      "Только объекты с методами toString",
      "Функциональные типы",
      "Литеральные объединения string, number, bigint, boolean, null и undefined",
      "Только тип string без литералов"
    ],
    "correctIndex": 2,
    "explanation": "Типы шаблонных литералов принимают конечные объединения примитивных литеральных типов в каждой позиции встраивания и разворачивают декартово произведение. Объектные и функциональные типы там появляться не могут.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Когда объектный тип объявляет уникальный символьный ключ, что включает keyof?",
    "options": [
      "Только строковые ключи",
      "Символьный ключ вместе с любыми строковыми и числовыми ключами",
      "Только числовые ключи",
      "Ничего, символьные ключи скрыты от keyof"
    ],
    "correctIndex": 1,
    "explanation": "keyof собирает каждый объявленный вид ключа: строковые литералы, числовые литералы и уникальные символы. Именно это позволяет отображаемым типам также проходить по свойствам с символьными ключами.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "types"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Для переменной с перегруженной функцией что захватывает typeof?",
    "options": [
      "Только сигнатуру реализации",
      "Только первую сигнатуру перегрузки",
      "Все сигнатуры перегрузок как объединённый вызываемый тип",
      "Тип возвращаемого значения последней перегрузки"
    ],
    "correctIndex": 2,
    "explanation": "typeof читает тип значения переменной, а значение перегруженной функции несёт каждую видимую сигнатуру. Использование typeof поэтому сохраняет полный набор перегрузок.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "overloads"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Что удаляет из объединения свободная проверка неравенства x != null при strictNullChecks?",
    "options": [
      "Только null",
      "И null, и undefined",
      "Каждое ложное значение",
      "Ничего, она не сужает"
    ],
    "correctIndex": 1,
    "explanation": "Свободное равенство с null соответствует и null, и undefined, поэтому ветвь != null исключает оба. Это идиоматический охранник для необязательных значений при strictNullChecks.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "any-unknown-never"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "К чему сужает Array.isArray значение unknown в истинной ветви?",
    "options": [
      "string[]",
      "any[]",
      "unknown[]",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "Array.isArray — встроенный охранник, чья истинная ветвь уточняет значение до типа массива. Поскольку тип элемента из одного охранника неизвестен, результирующий массив — any[].",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Почему свойство-дискриминант должно быть обязательным, а не необязательным, в каждом варианте объединения?",
    "options": [
      "Необязательные свойства вообще нельзя сравнивать",
      "Отсутствующий дискриминант не даёт надёжной информации о варианте, подрывая исчерпывающее сужение",
      "Дискриминанты должны быть приватными",
      "Необязательные дискриминанты превращают объединение в any"
    ],
    "correctIndex": 1,
    "explanation": "Переключение или сравнение обязательного литерального дискриминанта идентифицирует ровно один вариант на ветвь. Необязательный дискриминант может отсутствовать, поэтому ветви не могут доказать принадлежность так же.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "literals"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Как обращаются к статическим членам класса?",
    "options": [
      "Через функцию-конструктор класса, а не через экземпляры",
      "Только через экземпляры",
      "Исключительно через цепочку прототипов",
      "Только через запросы typeof"
    ],
    "correctIndex": 0,
    "explanation": "Статические члены живут на самом объекте функции-конструктора. Экземпляры не видят их через доступ к свойствам, что является частым источником путаницы.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Какие аргументы получает устаревший декоратор параметра?",
    "options": [
      "Только значение параметра",
      "Весь экземпляр класса",
      "Цель, ключ свойства и индекс параметра",
      "Никаких аргументов, параметры нельзя декорировать в TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Устаревшие декораторы параметров вызываются с прототипом класса или конструктором как целью, именем члена как ключом свойства и индексом параметра. Они не могут напрямую заменить значение параметра.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "classes"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "При включённом isolatedModules как должен быть записан реэкспорт только типов?",
    "options": [
      "Как обычный реэкспорт значения имени типа",
      "Реэкспорт типов невозможен",
      "Через синтаксис declare module",
      "С export type, чтобы однофайловые транспиляторы знали его стирать"
    ],
    "correctIndex": 3,
    "explanation": "При isolatedModules транспилятор не может знать, является ли реэкспортированное имя типом или значением. export type явно помечает его как стираемое, избегая реэкспорта ничего во время выполнения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules",
      "compiler-options"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Какой JavaScript генерируется для файла объявлений .d.ts, когда он является частью компиляции?",
    "options": [
      "Никакой, файлы объявлений — только вход для проверки и не производят вывода",
      "Копия объявлений как JavaScript",
      "Только экспортированные значения const",
      "Тот же файл, переименованный в .js"
    ],
    "correctIndex": 0,
    "explanation": "Файлы объявлений содержат только утверждения уровня типов без кода времени выполнения для генерации. Они участвуют в проверке и в выводе объявлений, но никогда не генерируют JavaScript.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "declaration-emit"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Когда пространства имён с одним именем сливаются по файлам, к каким членам может обратиться более поздний файл?",
    "options": [
      "Только к экспортированным членам, потому что неэкспортированные члены остаются приватными для своей собственной файловой части",
      "Ко всем членам, включая неэкспортированные",
      "Ни к каким, слияние по файлам незаконно",
      "Только к членам, объявленным без const"
    ],
    "correctIndex": 0,
    "explanation": "Слитые части пространств имён разделяют экспортированную поверхность по всей программе, но члены, локальные файлу, остаются ограниченными файлом, который их объявил. Экспорт — граница видимости по файлам.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "modules"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Какие поля tsconfig не наследуются через extends?",
    "options": [
      "compilerOptions",
      "Поля files, include и exclude, которые принадлежат расширяющему конфигу, который их называет",
      "references",
      "strict"
    ],
    "correctIndex": 1,
    "explanation": "extends наследует compilerOptions, но поля выбора файлов интерпретируются относительно конфига, который их объявляет. Расширяющий конфиг должен указать собственные шаблоны files и include.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Какую проверку выполняет strictPropertyInitialization, включённый через strict, над свойствами класса?",
    "options": [
      "Требует, чтобы каждое свойство было инициализировано в его объявлении или конструкторе, или помечено утверждением определённого присвоения",
      "Запрещает статические свойства",
      "Требует геттеры для всех свойств",
      "Запрещает необязательные свойства"
    ],
    "correctIndex": 0,
    "explanation": "При strictPropertyInitialization необязательное свойство должно доказуемо получить значение во время конструирования. Утверждение ! — явный запасной выход, когда инициализация происходит способами, невидимыми проверяющему.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "classes"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Каково определяющее ограничение инструментов сборки только с транспиляцией для TypeScript по сравнению с tsc?",
    "options": [
      "Они проверяют типы строже, чем tsc",
      "Они стирают типы без выполнения проверки типов, поэтому ошибки типов не валят сборку",
      "Они вообще не могут генерировать JavaScript",
      "Они работают только с файлами объявлений"
    ],
    "correctIndex": 1,
    "explanation": "Инструменты только с транспиляцией преобразуют синтаксис файл за файлом без проверки всей программы. Вывод работает так же, но ошибки типов, которые сообщил бы tsc, молча пропускаются.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "types"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "При включённых declaration и stripInternal что содержит генерируемый .d.ts для этого модуля?\n\n```\n/** @internal */\nexport const hidden = 1;\nexport const shown = 2;\n```",
    "options": [
      "Только объявление shown; hidden вырезан из .d.ts",
      "Оба объявления без изменений",
      "Только объявление hidden",
      "Никаких объявлений, генерация падает"
    ],
    "correctIndex": 0,
    "explanation": "stripInternal удаляет объявления, помеченные @internal, из вывода объявлений, сохраняя генерацию JavaScript нетронутой. Потребители .d.ts поэтому не видят hidden.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "declaration-files"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "При включённой генерации объявлений что происходит при компиляции этого?\n\n```\nclass Hidden { value = 1; }\nexport function make() {\n  return new Hidden();\n}\n```",
    "options": [
      "Компилируется, и Hidden экспортируется автоматически",
      "Компилируется, и тип возврата в .d.ts — any",
      "Падает, потому что генерируемое объявление ссылалось бы на неэкспортированное имя Hidden",
      "Падает во время выполнения при вызове make"
    ],
    "correctIndex": 2,
    "explanation": "Выводимый тип возврата упоминает Hidden, который не экспортируется, поэтому для make нельзя записать валидную сигнатуру .d.ts. Генерация объявлений сообщает ошибку приватного имени.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "classes"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nfunction assertNumber(v: unknown): asserts v is number {\n  if (typeof v !== \"number\") throw new Error(\"no\");\n}\nlet x: unknown = 5;\nassertNumber(x);\nconst doubled = x * 2;\n```",
    "options": [
      "Это ошибка компиляции, потому что утверждения не сужают переменные let",
      "Компилируется, но x по-прежнему unknown, поэтому умножение — ошибка",
      "Выбрасывает во время выполнения, потому что утверждения всегда выбрасывают",
      "Компилируется, потому что после вызова утверждения x сужен до number"
    ],
    "correctIndex": 3,
    "explanation": "Успешный вызов утверждения сужает ссылку аргумента для последующего кода в той же области. После этого x рассматривается как number, поэтому умножение проходит проверку типов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Компилируется ли это, и если да, каково значение root.children[0].label во время выполнения?\n\n```\ntype Tree = { label: string; children: Tree[] };\nconst root: Tree = {\n  label: \"root\",\n  children: [{ label: \"leaf\", children: [] }],\n};\n```",
    "options": [
      "Компилируется, и значение — \"leaf\"",
      "Это ошибка компиляции, потому что Tree не может ссылаться на самого себя",
      "Компилируется, но label равен undefined",
      "Вызывает бесконечное инстанцирование во время компиляции"
    ],
    "correctIndex": 0,
    "explanation": "Свойство children лениво ссылается обратно на Tree, поэтому произвольно глубокие конечные деревья проходят проверку типов. Вложенный литерал объекта удовлетворяет форме, и метка листа читается как \"leaf\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "interfaces"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Что происходит при втором push?\n\n```\nconst tools = [];\ntools.push(1);\ntools.push(true);\n```",
    "options": [
      "Компилируется, и tools — any[]",
      "Компилируется, потому что развивающиеся массивы принимают всё",
      "Это ошибка компиляции, потому что развивающийся тип элемента стал number после первого push",
      "Выбрасывает во время выполнения на втором push"
    ],
    "correctIndex": 2,
    "explanation": "Развивающийся массив расширяется по мере добавления элементов, и каждый push проверяется против установленного до сих пор типа элемента. После добавления числа добавление boolean больше не подходит.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "type-annotations"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Каков выводимый тип r?\n\n```\nfunction pick(x: string): \"s\";\nfunction pick(x: number): \"n\";\nfunction pick(x: string | number): \"s\" | \"n\" {\n  return typeof x === \"string\" ? \"s\" : \"n\";\n}\nconst r = pick(\"a\");\n```",
    "options": [
      "\"s\" | \"n\"",
      "string | number",
      "never",
      "\"s\""
    ],
    "correctIndex": 3,
    "explanation": "Сначала пробуется строковая перегрузка и соответствует строковому аргументу, поэтому тип результата — её объявленный возврат \"s\". Объединение сигнатуры реализации не видно вызывающим.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Что происходит, когда это компилируется и выполняется?\n\n```\nconst n = \"42\" as number;\nconsole.log(n.toFixed(1));\n```",
    "options": [
      "Компилируется, потому что as утверждает тип, затем выбрасывает во время выполнения, потому что у строки нет метода toFixed",
      "Это ошибка компиляции, потому что as между несвязанными типами всегда отклоняется",
      "Печатает \"42.0\"",
      "Печатает 42"
    ],
    "correctIndex": 0,
    "explanation": "Утверждение переопределяет проверяющего, поэтому вызов проходит проверку типов, хотя значение во время выполнения на самом деле строка. Результирующий TypeError — именно та опасность, которую несут утверждения типов.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "types"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\ntype Pair = [x: number, y: number];\nconst p: Pair = [1, 2];\nconsole.log(p.x);\n```",
    "options": [
      "Печатает 1",
      "Это ошибка компиляции, потому что метки кортежей не создают свойств во время выполнения",
      "Печатает undefined и компилируется",
      "Печатает весь кортеж"
    ],
    "correctIndex": 1,
    "explanation": "Метки существуют только в системе типов для документации и диагностики. Значение по-прежнему обычный массив, поэтому p.x не является допустимым доступом к свойству.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "types",
      "type-aliases"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nfunction f(x?: string) {\n  return x;\n}\nconsole.log(f(undefined));\n```",
    "options": [
      "Пустую строку",
      "null",
      "Сообщается ошибка компиляции для вызова",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Без exactOptionalPropertyTypes необязательный параметр принимает явный аргумент undefined. Функция возвращает этот undefined, который печатается.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Что происходит при компиляции этого объявления функции?\n\n```\nfunction f(...args: number[], last: string) {\n  return last;\n}\n```",
    "options": [
      "Компилируется, и last получает финальный аргумент",
      "Компилируется только если вызывается без rest-аргументов",
      "Это ошибка компиляции, потому что rest-параметр должен быть последним",
      "Делает last автоматически необязательным"
    ],
    "correctIndex": 2,
    "explanation": "Rest-параметр потребляет все оставшиеся аргументы, поэтому ни один параметр не может следовать за ним. Объявление отклоняется независимо от того, как функция будет вызываться.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst d: { [index: number]: string } = [\"a\", \"b\"];\nconsole.log(d[1]);\n```",
    "options": [
      "\"b\"",
      "undefined",
      "Ошибка компиляции, потому что массивы не могут использовать числовые индексные сигнатуры",
      "Число 1"
    ],
    "correctIndex": 0,
    "explanation": "Массивы присваиваемы типам с числовыми индексными сигнатурами, и индексация даёт элемент на этой позиции. Поэтому d[1] — строка \"b\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "При включённом isolatedModules что происходит при компиляции этого файла?\n\n```\nenum Dir { Up, Down }\nconst d = Dir.Up;\n```",
    "options": [
      "Компилируется, потому что обычные enum генерируют объекты времени выполнения",
      "Всё в порядке, но const enum Dir2 { Up } был бы отклонён при той же настройке",
      "Падает, потому что enum нужна генерация объявлений",
      "Выбрасывает во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Обычные enum генерируют настоящий объект времени выполнения, поэтому транспилятор изолированных файлов может их сохранить. У const enum нет объекта времени выполнения и требуется встраивание, что isolatedModules запрещает.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "modules"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Что происходит при компиляции этой функции?\n\n```\nfunction f(x: \"a\" | \"b\") {\n  if (x === \"a\") return 1;\n  if (x === \"b\") return 2;\n  const check: never = x;\n  return 0;\n}\n```",
    "options": [
      "Это ошибка компиляции, потому что x нельзя присвоить never",
      "Компилируется, но всегда возвращает 0",
      "Выбрасывает во время выполнения в последней ветви",
      "Компилируется, потому что после обоих случаев x сужен до never"
    ],
    "correctIndex": 3,
    "explanation": "Исчерпывающее сужение удаляет оба литеральных случая, оставляя never в оставшемся потоке. Присвоение этого значения never константе с типом never законно и доказывает исчерпываемость.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "any-unknown-never"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Что происходит, когда эта строка компилируется в файле .tsx?\n\n```\nconst id = <T,>(x: T) => x;\nconst n = id(5);\n```",
    "options": [
      "Компилируется как generic-стрелочная функция, и n имеет тип number",
      "Разбирается как JSX-элемент и падает",
      "Это ошибка компиляции, потому что generics нужно объявление функции",
      "Компилируется, но n имеет тип unknown"
    ],
    "correctIndex": 0,
    "explanation": "Завершающая запятая в <T,> устраняет неоднозначность generic-стрелки от JSX в файлах .tsx. Затем вывод фиксирует T как number из аргумента 5.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "function-types"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Что происходит при компиляции этого объявления?\n\n```\nfunction f<T extends string = number>() {\n  return null;\n}\n```",
    "options": [
      "Компилируется, и T по умолчанию становится number при пропуске",
      "Компилируется, и значение по умолчанию игнорируется",
      "Это ошибка компиляции, потому что значение по умолчанию number не удовлетворяет ограничению string",
      "Делает T строкой при каждом вызове"
    ],
    "correctIndex": 2,
    "explanation": "Аргумент типа по умолчанию сам должен удовлетворять ограничению, точно как явно переданный. number неприсваиваем string, поэтому объявление отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Какой вызов компилируется?\n\n```\nclass C { value = 1; }\nfunction make(ctor: typeof C) {\n  return new ctor();\n}\nmake(C);\nmake(new C());\n```",
    "options": [
      "Оба вызова компилируются",
      "Ни один вызов не компилируется",
      "Компилируется только make(new C())",
      "Компилируется только make(C), потому что параметр ожидает тип конструктора typeof C"
    ],
    "correctIndex": 3,
    "explanation": "typeof C — тип функции-конструктора, поэтому само значение класса C подходит как аргумент. Экземпляр нельзя вызвать как тип конструктора и он отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "classes"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Какое описание соответствует keyof string[]?",
    "options": [
      "Числовая индексная сигнатура плюс имена свойств массива, такие как \"length\", \"push\" и \"map\"",
      "Только \"length\"",
      "Только числовые индексы",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "keyof включает унаследованные члены, поэтому массивы вносят числовые индексы вместе с именами свойств Array.prototype. Одного \"length\" не хватило бы для большей части множества ключей.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "types"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Что происходит при этом присвоении?\n\n```\ntype Copy<T> = { [K in keyof T]: T[K] };\ntype C = Copy<{ readonly a?: number }>;\ndeclare const c: C;\nc.a = 2;\n```",
    "options": [
      "Компилируется и устанавливает a в 2",
      "Компилируется, потому что отображаемые типы отбрасывают readonly",
      "Это ошибка компиляции, потому что гомоморфный отображаемый тип сохранил модификатор readonly",
      "Ошибка только при exactOptionalPropertyTypes"
    ],
    "correctIndex": 2,
    "explanation": "Отображение по keyof T гомоморфно, копируя модификаторы readonly и optional из типа источника. Свойство a остаётся readonly в C, поэтому присвоение отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Что происходит при компиляции этого кода?\n\n```\ntype O = Omit<{ a: number; b: string; c: boolean }, \"b\">;\nconst o: O = { a: 1, c: true };\nconsole.log(o.c);\n```",
    "options": [
      "Это ошибка компиляции, потому что Omit сохраняет b обязательным",
      "Компилируется и печатает undefined",
      "Выбрасывает во время выполнения",
      "Компилируется и печатает true"
    ],
    "correctIndex": 3,
    "explanation": "Omit удаляет свойство b из типа, оставляя a и c. Литерал объекта соответствует этой форме, и o.c читает boolean true.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "object-types"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Каков тип T?\n\n```\ntype T = `${\"a\" | \"b\"}-${1 | 2}`;\n```",
    "options": [
      "\"a-1\" | \"a-2\" | \"b-1\" | \"b-2\"",
      "\"a-1\" | \"b-2\"",
      "string",
      "\"a\" | \"b\" | 1 | 2"
    ],
    "correctIndex": 0,
    "explanation": "Каждое встраивание разворачивается по своему объединению, производя декартово произведение префиксов и суффиксов. Все четыре комбинации появляются в результирующем литеральном объединении.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "unions"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Что происходит при компиляции этого?\n\n```\ntype U = { a: string } | { b: number };\ndeclare const u: U;\nconsole.log(u.a);\n```",
    "options": [
      "Компилируется и печатает undefined для варианта b",
      "Компилируется, потому что a существует у одного члена",
      "Это ошибка компиляции, потому что не у каждого члена U есть свойство a",
      "Выбрасывает TypeError только когда u — вариант b"
    ],
    "correctIndex": 2,
    "explanation": "Доступ к свойству объединения требует, чтобы свойство существовало у каждого члена. Поскольку у варианта b нет a, доступ отклоняется, пока u не будет сужен.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "object-types"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Какой тип эквивалентен T?\n\n```\ntype T = ({ a: string } | { b: number }) & { id: number };\n```",
    "options": [
      "{ a: string; b: number; id: number }",
      "{ id: number }",
      "never",
      "{ a: string; id: number } | { b: number; id: number }"
    ],
    "correctIndex": 3,
    "explanation": "Пересечение распределяется по объединению, сочетая общее свойство id с каждым вариантом. Результат — объединение двух объединённых объектных форм.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "unions"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Базовый tsconfig в /repo имеет \"include\": [\"src\"]. Дочерний конфиг в /repo/app расширяет его и не объявляет собственного include. Какие файлы по умолчанию включает дочерний конфиг?",
    "options": [
      "Все файлы под /repo/app, потому что include не наследуется через extends",
      "Только /repo/src, унаследованный от базы",
      "Объединение обеих папок",
      "Никаких файлов, компиляция пуста"
    ],
    "correctIndex": 0,
    "explanation": "Через extends наследуется только compilerOptions; files, include и exclude берутся из расширяющего конфига. Когда ничего не объявлено, значение по умолчанию — всё под каталогом дочернего конфига.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "При включённом строгом режиме что происходит при компиляции этого класса?\n\n```\nclass C {\n  name: string;\n}\n```",
    "options": [
      "Компилируется, и name равен undefined во время выполнения",
      "Компилируется, потому что strict разрешает неинициализированные свойства",
      "Это ошибка компиляции, потому что strictPropertyInitialization требует инициализатор, присвоение в конструкторе, маркер optional или утверждение !",
      "Становится ошибкой компиляции только при чтении name"
    ],
    "correctIndex": 2,
    "explanation": "strictPropertyInitialization сообщает о свойствах, которые никогда доказуемо не присваиваются во время конструирования. Объявление name: string без какого-либо из этих исправлений — ошибка при strict.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "classes"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Файл содержит ошибку типа при валидном синтаксисе, и он собирается инструментом только с транспиляцией вместо tsc. Что происходит?",
    "options": [
      "Сборка падает с той же ошибкой, которую сообщил бы tsc",
      "Генерируется JavaScript, но выполнение всегда выбрасывает",
      "Генерируются только файлы объявлений",
      "Сборка проходит успешно и генерирует JavaScript, потому что проверка типов не выполняется"
    ],
    "correctIndex": 3,
    "explanation": "Инструменты только с транспиляцией стирают типы синтаксис за синтаксисом без какой-либо проверки. Настоящие ошибки типов поэтому молча проходят в вывод, в отличие от сборки tsc, которая остановилась бы и сообщила о них.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "types"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "При rootDir \"src\", outDir \"dist\" и \"declaration\": true какие файлы производятся для src/a/b.ts?",
    "options": [
      "dist/a/b.js и dist/a/b.d.ts",
      "dist/b.js и dist/b.d.ts на верхнем уровне",
      "Только dist/a/b.d.ts, а JavaScript рядом с исходником",
      "src/a/b.js рядом с исходником"
    ],
    "correctIndex": 0,
    "explanation": "Компилятор зеркалит структуру папок под rootDir в outDir для каждого вида вывода. Поэтому и JavaScript, и его файл объявлений попадают в dist/a/.",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "tsconfig"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Каков выводимый тип v?\n\n```\nconst vals = [];\nvals.push(\"a\");\nconst v = vals[0];\n```",
    "options": [
      "string[]",
      "any",
      "string",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "Развивающийся тип массива записывает string как тип его элемента после push. Чтение первого элемента поэтому имеет тип string в развившемся потоке.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "types"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Что происходит при вызове toFixed?\n\n```\nlet s: string | number = \"a\";\ns = 1;\ns.toFixed(1);\n```",
    "options": [
      "Это ошибка компиляции, потому что s объявлен как string | number",
      "Компилируется, но выбрасывает, потому что s может быть строкой",
      "Компилируется и печатает undefined",
      "Компилируется, потому что присвоение сузило s до number в этой точке потока"
    ],
    "correctIndex": 3,
    "explanation": "Сужение по присвоению заменяет тип потока s на number после s = 1. Поэтому вызов метода проверяется против number и компилируется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "inference"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Каков выводимый тип возврата make?\n\n```\nfunction make() {\n  return { mode: \"fast\" } satisfies { mode: string };\n}\n```",
    "options": [
      "{ mode: \"fast\" }",
      "{ mode: string }",
      "unknown",
      "{ mode: string } satisfies { mode: string }"
    ],
    "correctIndex": 0,
    "explanation": "satisfies проверяет литерал против ограничения без его расширения, поэтому выводимый возврат сохраняет литеральный тип \"fast\". Аннотация вместо этого расширила бы mode до string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Компилируется ли это присвоение?\n\n```\ntype Copy<T> = { [K in keyof T]: T[K] };\ntype C = Copy<{ a?: number }>;\nconst c: C = {};\n```",
    "options": [
      "Нет, потому что отображаемые типы делают каждое свойство обязательным",
      "Да, потому что гомоморфный отображаемый тип сохранил модификатор optional у a",
      "Нет, потому что C доступен только для чтения",
      "Да, но только при выключенном exactOptionalPropertyTypes по другой причине"
    ],
    "correctIndex": 1,
    "explanation": "Гомоморфные отображаемые типы копируют необязательность из источника при отображении по keyof T. Свойство a остаётся необязательным в C, поэтому пустой объект является допустимым C.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "optional-parameters"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Каков тип O?\n\n```\ntype O = Omit<{ kind: \"a\"; x: number } | { kind: \"b\"; y: number }, \"x\">;\n```",
    "options": [
      "{ kind: \"a\"; x: number } | { kind: \"b\"; y: number }",
      "{ kind: \"a\" | \"b\" }",
      "{ kind: \"a\" }",
      "{ kind: \"a\" } | { kind: \"b\"; y: number }"
    ],
    "correctIndex": 1,
    "explanation": "Omit — это Pick<T, Exclude<keyof T, K>>; keyof объединения — только общий ключ \"kind\", поэтому Pick производит единый объектный тип, чей kind равен \"a\" | \"b\", а специфичные для вариантов свойства теряются.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "unions"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Каков тип K?\n\n```\nclass C {\n  a = 1;\n  b = \"x\";\n}\nconst inst = new C();\ntype K = keyof typeof inst;\n```",
    "options": [
      "\"a\"",
      "\"a\" | \"b\"",
      "never",
      "string"
    ],
    "correctIndex": 1,
    "explanation": "typeof inst — тип экземпляра C, чьими свойствами являются a и b. Поэтому keyof даёт объединение этих двух имён свойств.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "typeof"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Что происходит при компиляции этого?\n\n```\nfunction f(x: string): \"s\";\nfunction f(x: number): \"n\";\nfunction f(x: string | number) {\n  return typeof x === \"string\" ? \"s\" : \"n\";\n}\nconst g: (x: string) => \"s\" = f;\nconst r = g(\"a\");\n```",
    "options": [
      "Компилируется, и r имеет тип \"s\"",
      "Это ошибка компиляции, потому что перегруженные функции нельзя присваивать",
      "Компилируется, и r имеет тип \"s\" | \"n\"",
      "Компилируется, но g принимает только числа"
    ],
    "correctIndex": 0,
    "explanation": "Перегруженная функция присваиваема типу любой составляющей сигнатуры, поскольку её видимые сигнатуры включают эту. Через g тип результата — узкий возврат \"s\".",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Каков выводимый тип r?\n\n```\ntype V = { a?: { b: string } };\ndeclare const v: V | undefined;\nconst r = v?.a?.b;\n```",
    "options": [
      "string",
      "{ b: string }",
      "never",
      "string | undefined"
    ],
    "correctIndex": 3,
    "explanation": "Каждая необязательная цепочка коротко замыкается в undefined, когда её получатель nullish, а типы свойств уже включают undefined. Финальный тип поэтому — string | undefined.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "optional-parameters"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Что происходит при компиляции этого?\n\n```\nconst cfg = { port: \"80\" } satisfies { port: number };\n```",
    "options": [
      "Компилируется, и port — строка \"80\"",
      "Выбрасывает во время выполнения, потому что satisfies преобразует значения",
      "Это ошибка компиляции, потому что строковый port не удовлетворяет ограничению number",
      "Компилируется и расширяет port до string | number"
    ],
    "correctIndex": 2,
    "explanation": "satisfies требует, чтобы выражение было присваиваемо типу ограничения. Строка \"80\" неприсваиваема number, поэтому объявление отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "types"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Каков тип D?\n\n```\ntype D = {\n  [K in \"a\" | \"b\" as K extends \"a\" ? never : K]: number;\n};\n```",
    "options": [
      "{ b: number }",
      "{ a: number; b: number }",
      "{ a: number }",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "Переотображение ключа в never полностью отбрасывает это свойство, что является стандартным идиоматическим приёмом фильтрации ключей в отображаемом типе. Выживает только b со своим числовым типом значения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "conditional-types"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nfunction get<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nget({ x: 1 }, \"y\");\n```",
    "options": [
      "Компилируется и возвращает undefined",
      "Компилируется и возвращает 1",
      "Выбрасывает во время выполнения",
      "Это ошибка компиляции, потому что \"y\" не удовлетворяет K extends keyof T"
    ],
    "correctIndex": 3,
    "explanation": "Ограничение K extends keyof T ограничивает аргументы-ключи фактическими свойствами объектного типа. \"y\" не является ключом { x: number }, поэтому вызов отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "keyof"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Что происходит при компиляции этого?\n\n```\nclass A {\n  #secret = 1;\n  static isA(v: unknown): v is A {\n    return #secret in v;\n  }\n}\n```",
    "options": [
      "Это синтаксическая ошибка, потому что #secret не может появляться в выражении in",
      "Пройти могут только экземпляры, созданные в другом файле",
      "Компилируется, и isA является подлинной проверкой бренда для экземпляров A",
      "Всегда возвращает false, потому что приватные поля стираются"
    ],
    "correctIndex": 2,
    "explanation": "Внутри тела класса #secret in v проверяет бренд приватного поля, который несут только подлинные экземпляры A. Поэтому предикат надёжно сужает до A.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "type-guards"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Что происходит при компиляции этого?\n\n```\nclass A { protected x = 1; }\nclass B extends A {\n  read(other: B) { return other.x; }\n}\n```",
    "options": [
      "Компилируется, потому что other типизирован как подкласс B",
      "Это ошибка, потому что protected-члены нельзя читать через параметры",
      "Компилируется только если other имеет тип any",
      "Выбрасывает во время выполнения при вызове read"
    ],
    "correctIndex": 0,
    "explanation": "Доступ к protected через ссылку, типизированную как обращающийся подкласс (или его подтип), разрешён. Типизация параметра как B удовлетворяет этому правилу, в отличие от параметра с базовым типом.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nclass C {\n  static count = 0;\n  static {\n    C.count = 5;\n  }\n}\nconsole.log(C.count);\n```",
    "options": [
      "0",
      "undefined",
      "Ошибка компиляции, потому что статические блоки не могут присваивать статики",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "Статический блок инициализации выполняется один раз при определении класса, после инициализаторов статических полей. Он присваивает 5 в count до того, как класс станет пригодным для использования.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "types"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Что разрешает это дополнение?\n\n```\n// in a module file\ndeclare module \"legacy-lib\" {\n  interface Options { strict: boolean }\n}\n```",
    "options": [
      "Заменяет реализацию legacy-lib",
      "Создаёт модуль времени выполнения с именем legacy-lib",
      "Добавляет интерфейс Options к существующим типам модуля legacy-lib для импортирующих",
      "Делает Options глобальным"
    ],
    "correctIndex": 2,
    "explanation": "Блок declare module внутри файла модуля дополняет названный существующий модуль, сливая новые объявления в его типы. Импортирующие затем могут использовать Options из legacy-lib.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Корневой tsconfig перечисляет references на ./app первым и ./core вторым, а ./app зависит от ./core. При tsc --build какой проект строится первым?",
    "options": [
      "./app, потому что он перечислен первым",
      "./core, потому что зависимости строятся до зависящих от них независимо от порядка перечисления",
      "Оба стартуют вместе без порядка",
      "Ни один, references только рекомендательны"
    ],
    "correctIndex": 1,
    "explanation": "Режим сборки проходит граф ссылок топологически, поэтому core строится до app, который от него зависит. Порядок перечисления в массиве references не переопределяет порядок зависимостей.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Каков тип msg внутри ветви if?\n\n```\nfunction f() {\n  try {\n    throw new Error(\"x\");\n  } catch (e) {\n    if (e instanceof Error) {\n      const msg = e.message;\n      return msg;\n    }\n  }\n}\n```",
    "options": [
      "unknown",
      "any",
      "never",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "При strict переменная catch имеет тип unknown, а instanceof Error сужает её до Error внутри ветви. Свойство message у Error имеет тип string.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "strict-mode"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Компилируется ли это, и какой ключ имеет объект?\n\n```\nconst KEY = Symbol(\"k\");\ntype Obj = { [KEY]: string };\nconst o: Obj = { [KEY]: \"v\" };\n```",
    "options": [
      "Компилируется, и у o ключом является символ KEY",
      "Это ошибка компиляции, потому что вычисляемым ключам нужны строковые литералы",
      "Компилируется, но ключ становится строкой \"k\"",
      "Компилируется только если KEY типизирован как string"
    ],
    "correctIndex": 0,
    "explanation": "const, инициализированная Symbol(), получает уникальный символьный тип, который разрешён как вычисляемый ключ свойства в типе. Литерал объекта использует то же символьное значение как свой ключ времени выполнения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "index-signatures"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "При включённом strictFunctionTypes что происходит при компиляции этого?\n\n```\ntype Handler = (e: Event) => void;\nconst h: Handler = (e: MouseEvent) => {};\n```",
    "options": [
      "Компилируется, потому что MouseEvent расширяет Event",
      "Компилируется, потому что параметры функций везде бивариантны",
      "Это ошибка компиляции, потому что обработчик, требующий MouseEvent, не может безопасно принимать каждый Event",
      "Выбрасывает во время выполнения при вызове с обычным Event"
    ],
    "correctIndex": 2,
    "explanation": "Контравариантность требует, чтобы исходный тип параметра принимал всё, что может передать цель. Обработчик только для MouseEvent не может принимать произвольные Event, поэтому присвоение отклоняется.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "strict-mode"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Что происходит при push?\n\n```\ntype T = [string, ...number[]];\nconst t: T = [\"a\", 1, 2];\nt.push(\"x\");\n```",
    "options": [
      "Это ошибка компиляции, потому что хвост должен оставаться числами",
      "Компилируется, и t становится более длинным кортежем во время выполнения",
      "Немедленно выбрасывает во время выполнения",
      "Компилируется, но меняет первый элемент"
    ],
    "correctIndex": 1,
    "explanation": "push кортежа принимает объединение типов элементов, и string здесь — тип головного элемента. Поэтому вызов проходит проверку типов и добавляет \"x\" во время выполнения.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "types"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Что происходит при компиляции этого?\n\n```\nlet handler!: () => void;\nhandler = () => {};\nhandler();\n```",
    "options": [
      "Это ошибка компиляции, потому что ! только для свойств класса",
      "Компилируется, потому что утверждение определённого присвоения обещает, что handler присвоен до использования",
      "Компилируется, но handler равен undefined, и вызов выбрасывает",
      "Требует выключенного strictPropertyInitialization"
    ],
    "correctIndex": 1,
    "explanation": "Утверждение определённого присвоения в объявлении говорит анализу определённого присвоения, что handler будет установлен до чтений. Затем вызов принимается проверяющим.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "strict-mode"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nclass C {\n  static value = 10;\n  static {\n    C.value = C.value + 1;\n  }\n}\nconsole.log(C.value);\n```",
    "options": [
      "10",
      "NaN",
      "undefined",
      "11"
    ],
    "correctIndex": 3,
    "explanation": "Инициализаторы статических полей выполняются по порядку, затем статический блок увеличивает уже инициализированное значение. Печатаемый результат поэтому равен 11.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Что происходит на последней строке?\n\n```\nfunction f(x: string): string;\nfunction f(x: string, y: number): string;\nfunction f(x: string, y?: number) {\n  return x;\n}\nf(\"a\", 1, 2);\n```",
    "options": [
      "Компилируется через сигнатуру реализации",
      "Выбрасывает во время выполнения из-за слишком многих аргументов",
      "Это ошибка компиляции, потому что ни одна перегрузка не принимает три аргумента",
      "Компилируется и игнорирует лишний аргумент"
    ],
    "correctIndex": 2,
    "explanation": "Вызывающие проверяются только против сигнатур перегрузок, ни одна из которых не принимает три аргумента. Сигнатура реализации невидима в местах вызова, поэтому вызов — ошибка.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Каков тип P?\n\n```\nconst cfg = { port: 80 } satisfies { port: number };\ntype P = (typeof cfg)[\"port\"];\n```",
    "options": [
      "number",
      "80 | number",
      "never",
      "80"
    ],
    "correctIndex": 3,
    "explanation": "satisfies сохраняет выводимый литеральный тип объекта, поэтому port сохраняет литеральный тип 80. Индексация typeof cfg по \"port\" поэтому даёт 80, а не расширенное number.",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "typeof"
    ]
  }
];

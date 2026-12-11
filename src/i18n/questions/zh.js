// Translated from i18n/en.js (standalone TypeScript question bank).
// type, topics and docUrl metadata are identical across locales; the official
// TypeScript handbook is English-only, so docUrl is not localized.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "TypeScript 中的类型标注是什么？",
    "options": [
      "生成的 JavaScript 中产生的运行时检查",
      "用于重命名变量的特殊关键字",
      "TypeScript 检查时会忽略的注释",
      "声明中写在冒号后面的显式类型"
    ],
    "correctIndex": 3,
    "explanation": "类型标注写在冒号后面，例如 `let count: number`，用来告诉检查器声明的预期类型。标注会从生成的 JavaScript 中抹除。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "types"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "哪种原始类型表示 `\"hello\"` 这样的文本值？",
    "options": [
      "boolean",
      "string",
      "symbol",
      "number"
    ],
    "correctIndex": 1,
    "explanation": "`string` 原始类型涵盖文本值，无论是用引号写成还是由模板表达式产生。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "TypeScript 中的类型推断是什么意思？",
    "options": [
      "类型只在程序运行时检查",
      "每个声明都必须包含类型标注",
      "编译器无需显式标注就能推导出类型",
      "编译器把所有值都转换为 any"
    ],
    "correctIndex": 2,
    "explanation": "没有标注时，TypeScript 会根据初始值、默认值和上下文推断类型。显式标注仍有助于表达清晰意图和契约。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "哪个关键字声明可复用的类型别名？",
    "options": [
      "type",
      "declare",
      "interface",
      "enum"
    ],
    "correctIndex": 0,
    "explanation": "`type` 关键字可为任何类型表达式命名，包括原始类型、联合、元组和对象形状。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "接口主要描述什么？",
    "options": [
      "对象的形状，包括其成员",
      "代码执行的顺序",
      "编译后的 JavaScript 文件的内容",
      "对象的内存地址"
    ],
    "correctIndex": 0,
    "explanation": "接口声明值必须具备的成员和方法签名。TypeScript 使用结构类型来判断值是否满足接口。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "什么是联合类型？",
    "options": [
      "总是被推断为 any 的类型",
      "要求同时具备所有列出类型的类型",
      "其值可以是所列几种类型之一的类型",
      "只能保存对象值的类型"
    ],
    "correctIndex": 2,
    "explanation": "用竖线写成的联合允许值属于所列类型中的任意一种。使用某个分支特有的成员前通常需要先进行类型缩小。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "什么是交叉类型？",
    "options": [
      "在几种类型中选择一种的类型",
      "从对象中移除所有属性的类型",
      "永远不能被赋值的类型",
      "组合几种类型成员的类型"
    ],
    "correctIndex": 3,
    "explanation": "用与号写成的交叉要求值同时满足每个组成类型，实际上就是把它们的成员组合起来。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "什么是字面量类型？",
    "options": [
      "由 JavaScript 引擎在运行时生成的类型",
      "接受任意数值类型",
      "仅适用于对象属性的类型",
      "表示一个确切值而非宽泛类别的类型"
    ],
    "correctIndex": 3,
    "explanation": "字面量类型如 `10`、`\"red\"` 或 `true`，精确表示那个值。它们常组合成联合来建模一组允许的固定值。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "const enum 与普通 enum 有何不同？",
    "options": [
      "const enum 总是声明在类内部",
      "const enum 只能包含字符串成员",
      "const enum 不能用作类型",
      "const enum 没有生成的运行时对象，成员值会被内联"
    ],
    "correctIndex": 3,
    "explanation": "普通 enum 会生成运行时对象；而 `preserveConstEnums` 关闭时，const enum 会被抹除，成员值在编译时内联。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "为什么对于来自外部来源的值，unknown 比 any 更安全？",
    "options": [
      "它允许不经检查地任意访问属性",
      "必须先缩小类型或进行类型断言，才能使用该值",
      "它只接受类实例",
      "它会自动把值转换为字符串"
    ],
    "correctIndex": 1,
    "explanation": "`unknown` 是 `any` 的类型安全对应：它接受任意值，但在通过检查或断言确定更具体类型之前几乎不允许任何操作。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "never 类型表示什么？",
    "options": [
      "尚未初始化的值",
      "任何可能值的缺席，通常是总抛错函数的返回类型",
      "不是数字的任意值",
      "与 undefined 相同的类型"
    ],
    "correctIndex": 1,
    "explanation": "`never` 是底部类型：没有任何值能属于它。总是抛错或永不返回的函数被推断为返回 `never`，它也适用于穷尽性检查。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "函数类型 `(x: number) => string` 描述什么？",
    "options": [
      "接受 number 并返回 string 的函数",
      "保存 number 的 string 变量",
      "包含名为 x 的方法的类",
      "从 string 参数返回 number 的函数"
    ],
    "correctIndex": 0,
    "explanation": "函数类型在箭头左侧列出参数类型，右侧是返回类型，所以这个签名接受 number 并返回 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "函数签名中如何写可选参数？",
    "options": [
      "在参数名前加 optional 关键字",
      "在参数名后加问号",
      "在参数名前加等号",
      "在参数名前加星号"
    ],
    "correctIndex": 1,
    "explanation": "在名称后加问号，如 `title?: string`，可使参数可选。函数体内它的类型包含 undefined。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "剩余参数收集什么？",
    "options": [
      "函数的返回值",
      "this 对象的属性",
      "传给函数的第一个参数",
      "其余所有参数组成的数组"
    ],
    "correctIndex": 3,
    "explanation": "用三个点写出的参数，如 `...nums: number[]`，会把任意数量的尾部参数收集成数组。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "TypeScript 中的重载签名是什么？",
    "options": [
      "同一变量的多个声明",
      "多个调用签名后面跟一个实现签名",
      "总是返回不同值的函数",
      "只能在类内部使用的类型"
    ],
    "correctIndex": 1,
    "explanation": "重载让一个函数有多种可接受的调用形状，但只有一个实现。实现签名对调用者不可见。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "什么是泛型类型参数？",
    "options": [
      "全局变量的特殊标注",
      "编译器在运行时选定的固定类型",
      "由调用者稍后提供的占位类型",
      "只能保存对象的参数"
    ],
    "correctIndex": 2,
    "explanation": "`identity<T>(value: T)` 中的 `T` 等类型参数，代表调用时选定的具体类型，从而保持输入与输出之间的关系。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "泛型约束做什么？",
    "options": [
      "使类型参数可选",
      "阻止泛型与接口一起使用",
      "限制可为类型参数提供的类型",
      "把类型参数转换为 any"
    ],
    "correctIndex": 2,
    "explanation": "用 `extends` 写出的约束，如 `T extends { length: number }`，要求类型参数具备某些成员，同时仍可推断。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "函数签名中 this 参数的用途是什么？",
    "options": [
      "声明预期的接收者类型，但不影响运行时参数",
      "把函数绑定到全局对象",
      "把返回类型改成 void",
      "使函数成为类构造器"
    ],
    "correctIndex": 0,
    "explanation": "前置的 `this` 参数记录函数可被调用的对象类型。它会从生成的 JavaScript 中移除，并不是真正的参数。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "哪项最能描述回调函数？",
    "options": [
      "类中声明的特殊接口",
      "传给另一个函数以便稍后调用的函数",
      "不能保存函数的类型",
      "总在构造之前运行的方法"
    ],
    "correctIndex": 1,
    "explanation": "回调是作为参数传入的函数，供接收代码通知调用者或定制行为，例如 `map` 等数组方法。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "多余属性检查做什么？",
    "options": [
      "在运行时从每个对象移除多余属性",
      "报告对象字面量中目标类型未声明的属性",
      "允许任意对象赋给任意接口",
      "用 null 值补齐缺失的属性"
    ],
    "correctIndex": 1,
    "explanation": "把新鲜的对象字面量赋给有类型的目标时，TypeScript 会报告未知属性。此检查能发现仅靠结构类型会放行的拼写错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "什么是索引签名？",
    "options": [
      "如 `[key: string]: number` 的声明，描述动态属性名",
      "仅适用于数组长度的声明",
      "使每个属性都变成私有的关键字",
      "按位置列出函数参数的签名"
    ],
    "correctIndex": 0,
    "explanation": "索引签名声明某一类键的所有属性共用的类型，适用于键事先未知的字典。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "映射类型做什么？",
    "options": [
      "通过转换现有类型的属性来创建新类型",
      "把值映射到内存地址",
      "把类转换为函数",
      "在运行时对对象属性排序"
    ],
    "correctIndex": 0,
    "explanation": "映射类型通常用 `keyof` 得到的键联合遍历，生成可选性、可变性或值类型有所修改的新对象类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "工具类型 `Partial<T>` 生成什么？",
    "options": [
      "T 的每个属性都可选的类型",
      "T 中只含 readonly 属性的类型",
      "移除 T 所有属性的类型",
      "T 的每个属性都必填的类型"
    ],
    "correctIndex": 0,
    "explanation": "`Partial<T>` 使 T 的所有属性都可选，适用于只提供部分字段的更新载荷。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "条件类型如何选择结果？",
    "options": [
      "在运行时数对象的属性",
      "在运行时检查字符串字面量的长度",
      "按字母顺序比较变量名",
      "用 `a extends b` 形式测试可赋值关系"
    ],
    "correctIndex": 3,
    "explanation": "条件类型遵循 `T extends U ? X : Y`，根据检查类型是否可赋值给 extends 类型来选择分支。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "什么是模板字面量类型？",
    "options": [
      "只能在类模板内部使用的类型",
      "由字面量部分和类型占位符构成的字符串类型模式",
      "总是求值为 boolean 的类型",
      "运行时模板引擎配置"
    ],
    "correctIndex": 1,
    "explanation": "模板字面量类型由文本和插入的类型构建字符串字面量联合，例如把名称联合变成事件名字符串。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "`keyof` 作用于对象类型时生成什么？",
    "options": [
      "对象值的数组",
      "其属性键的联合",
      "属性数量的数字字面量",
      "只包含方法名的类型"
    ],
    "correctIndex": 1,
    "explanation": "`keyof` 生成类型的属性名联合，常与索引访问类型和映射类型一起使用。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "在类型位置使用 `typeof` 时做什么？",
    "options": [
      "把类型转换为其 JavaScript 对等形式",
      "检查值的运行时类型并返回字符串",
      "生成被引用值或声明的类型",
      "在编译时创建新对象"
    ],
    "correctIndex": 2,
    "explanation": "类型标注中的 `typeof` 引用现有值的类型，让你无需手写就能复用推断出的类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "`satisfies` 运算符提供什么？",
    "options": [
      "抑制文件中的所有类型错误",
      "声明一个无值的变量",
      "在运行时把值改成与类型匹配",
      "检查表达式是否符合类型，同时保留精确的推断类型"
    ],
    "correctIndex": 3,
    "explanation": "`satisfies` 验证表达式是否符合目标类型，但不拓宽表达式类型，因此字面量信息仍可使用。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "TypeScript 中的类型缩小是什么？",
    "options": [
      "从类型中删除未用属性",
      "把所有类型转换为联合类型",
      "增加变量允许值的数量",
      "通过控制流把宽泛类型缩减为更具体的类型"
    ],
    "correctIndex": 3,
    "explanation": "控制流分析在 `typeof`、真值性测试或判别式比较等检查之后把变量缩小，从而可进行该类型特有的操作。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "什么是类型守卫？",
    "options": [
      "禁用一行检查的标注",
      "其检查能把值缩小到更具体类型的表达式或函数",
      "移除所有联合的编译器标志",
      "应用于函数参数的装饰器"
    ],
    "correctIndex": 1,
    "explanation": "类型守卫包括 `typeof` 检查和返回类型使用 `x is T` 的用户定义谓词，告诉编译器联合中哪一个分支处于活动状态。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "什么使联合成为判别联合？",
    "options": [
      "每个成员都声明在单独模块中",
      "每个成员的属性完全相同",
      "成员共享一个可用于区分它们的字面量属性",
      "联合只包含原始类型"
    ],
    "correctIndex": 2,
    "explanation": "共享的判别式如带字面量取值的 `kind`，让控制流可通过比较该属性安全地缩小联合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "`private` 访问修饰符允许什么？",
    "options": [
      "同一文件内任意代码访问",
      "仅在声明它的类内部访问",
      "仅子类访问",
      "仅对象被冻结后访问"
    ],
    "correctIndex": 1,
    "explanation": "`private` 成员只能在声明它的类内部使用。类外代码试图读写时会报错。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "关于抽象类，哪项正确？",
    "options": [
      "可直接实例化",
      "不能有构造器",
      "可声明抽象成员，必须由派生类实现",
      "只能包含静态成员"
    ],
    "correctIndex": 2,
    "explanation": "抽象类不能被实例化，并可声明抽象方法或属性，要求具体子类去实现。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "什么是 TypeScript 模块？",
    "options": [
      "不能导入的命名空间",
      "编译输出文件夹",
      "与整个页面共享全局变量的代码块",
      "拥有自身作用域、可导入并导出值与类型的文件"
    ],
    "correctIndex": 3,
    "explanation": "模块有自身作用域，用 import 和 export 声明依赖。模块不会往全局作用域添加名称。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "什么是声明文件？",
    "options": [
      "扩展名为 .d.ts、无运行时代码、只描述类型的文件",
      "只包含编译后 JavaScript 的文件",
      "列出编译器错误的文件",
      "为页面定义 CSS 类的文件"
    ],
    "correctIndex": 0,
    "explanation": "声明文件描述已有 JavaScript 库或模块的形状，使 TypeScript 能检查其用法而不生成运行时代码。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "TypeScript 中的命名空间是什么？",
    "options": [
      "只包含测试的文件夹",
      "分组相关声明、可合并的命名作用域",
      "泛型参数的别名",
      "禁用类型检查的关键字"
    ],
    "correctIndex": 1,
    "explanation": "命名空间把声明放在命名容器中，可跨文件拆分并合并，不过现代代码通常首选模块。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "启用严格模式做什么？",
    "options": [
      "禁用声明生成",
      "把所有代码自动变为 JavaScript",
      "启用包括 noImplicitAny 和 strictNullChecks 在内的一组更严格检查",
      "移除项目中所有类型标注"
    ],
    "correctIndex": 2,
    "explanation": "`strict` 标志启用一组相关编译检查，能发现更多错误，单个选项仍可单独覆盖。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "tsconfig.json 的作用是什么？",
    "options": [
      "配置编译器选项、包含的文件和项目引用",
      "列出已安装的所有包",
      "定义 TypeScript 语法高亮",
      "在运行时存储编译输出"
    ],
    "correctIndex": 0,
    "explanation": "`tsconfig.json` 标记项目根目录，并告诉编译器包含哪些文件、应用哪些选项。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "声明生成（declaration emit）生成什么？",
    "options": [
      "用于调试的源映射",
      "描述项目公共类型的 .d.ts 文件",
      "未使用变量的列表",
      "仅压缩后的 JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "启用 `declaration` 后，编译器在 JavaScript 旁生成 .d.ts 文件，使用者无需读源码即可依据类型检查库。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "项目引用的目的是什么？",
    "options": [
      "让项目互相依赖，支持增量构建和清晰边界",
      "禁用项目之间的类型检查",
      "自动发布包",
      "把所有项目合并为一个输出文件"
    ],
    "correctIndex": 0,
    "explanation": "项目引用表达构建依赖，编译器只构建已更改的部分，并使用被引用项目生成的声明。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "`noImplicitAny` 选项报告什么？",
    "options": [
      "编译器无法推断、会变成 any 的声明",
      "所有未使用的导入",
      "所有没有 return 语句的函数",
      "每个显式 any 标注"
    ],
    "correctIndex": 0,
    "explanation": "当变量或参数因无类型信息而悄悄成为 `any` 时，`noImplicitAny` 会报错。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "TypeScript 中的装饰器是什么？",
    "options": [
      "重命名文件的编译器标志",
      "编译器可识别的注释",
      "应用于类或成员以观察或修改它的特殊函数",
      "只接受类值的类型"
    ],
    "correctIndex": 2,
    "explanation": "装饰器用 `@` 表达式应用于类及其成员，可附加元数据或替换声明，具体取决于配置的装饰器标准。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "`let x = 0` 推断为什么类型，为什么？",
    "options": [
      "any，因为没有标注",
      "undefined，因为没有返回值",
      "0，因为 let 保留字面量类型",
      "number，因为可变的 let 绑定会拓宽到原始类型"
    ],
    "correctIndex": 3,
    "explanation": "以 `0` 初始化的可变 `let` 绑定会拓宽为 `number`，而 `const` 绑定则保留字面量类型 `0`。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "types"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "属性上的 `readonly` 修饰符做什么？",
    "options": [
      "只允许字符串值",
      "使属性对其他模块不可见",
      "初始化后阻止给属性赋值",
      "在生成的 JavaScript 中删除该属性"
    ],
    "correctIndex": 2,
    "explanation": "`readonly` 允许初始化时设置属性，但后续赋值会被报告，为该属性提供浅层不变性。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "`unknown` 类型的值在使用为 string 之前必须做什么？",
    "options": [
      "把值放进类",
      "启用编译器选项 allowUnknown",
      "什么都不必做，因为 unknown 可赋值给 string",
      "必须经检查缩小或断言为 string"
    ],
    "correctIndex": 3,
    "explanation": "`typeof` 检查或类型断言确立 string 类型后，才能使用字符串操作。直接使用 unknown 成员会报错。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "narrowing"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "哪项描述元组类型？",
    "options": [
      "长度和每个位置元素类型都固定的数组",
      "只有数字键的对象",
      "可保存任意数量任意类型值的类型",
      "没有参数的函数"
    ],
    "correctIndex": 0,
    "explanation": "如 `[string, number]` 的元组描述长度已知、各位置元素类型已知的数组。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "`Array<string>` 接受什么？",
    "options": [
      "任何带 length 属性的对象",
      "仅用 const 声明的数组",
      "只是一个字符串",
      "元素为字符串的数组"
    ],
    "correctIndex": 3,
    "explanation": "`Array<string>` 是 `string[]` 的泛型形式，描述元素类型均为 string 的数组。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "TypeScript 如何确定没有返回标注的函数的返回类型？",
    "options": [
      "从函数体返回的值推断类型",
      "使用第一个参数的类型",
      "总是使用 void",
      "总是使用 any"
    ],
    "correctIndex": 0,
    "explanation": "返回类型推断会合并所有 return 表达式的类型，所以返回数字的函数被推断为返回 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "对值使用 `as const` 做什么？",
    "options": [
      "运行时把值转换为字符串",
      "使表达式深层只读并保留字面量类型",
      "禁用该表达式的所有检查",
      "把值标记为可选"
    ],
    "correctIndex": 1,
    "explanation": "const 断言缩小推断的字面量类型，并使数组和对象只读，适用于固定配置值。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "TypeScript 中的结构类型是什么意思？",
    "options": [
      "只要成员匹配类型就兼容，与声明方式无关",
      "只有类能赋给接口",
      "编译器先比较变量名再比较类型",
      "只有共享声明名称时类型才兼容"
    ],
    "correctIndex": 0,
    "explanation": "TypeScript 比较类型的形状而非名称，所以带有所需成员的对象字面量无需显式实现接口即可满足它。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "types"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "这段代码中 x 的推断类型是什么？\n\n```\nconst x = 42;\n```",
    "options": [
      "unknown",
      "number",
      "42",
      "any"
    ],
    "correctIndex": 2,
    "explanation": "以数字字面量初始化的 const 绑定保留字面量类型 42，不会拓宽为 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "literals"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\nlet y = \"hello\";\ny = 5;\n```",
    "options": [
      "能编译，因为 y 被推断为 any",
      "能编译，因为 y 被拓宽为 unknown",
      "错误，因为 number 不能赋值给推断类型 string",
      "错误，因为 let 变量不能重新赋值"
    ],
    "correctIndex": 2,
    "explanation": "初始值给 y 推断出 string，所以即使没有显式标注，赋数字 5 也会被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types",
      "type-annotations"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "add 的推断返回类型是什么？\n\n```\nfunction add(a: number, b: number) {\n  return a + b;\n}\n```",
    "options": [
      "string",
      "number",
      "void",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "函数体返回两个数字之和，编译器因此推断返回类型为 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "function-types"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "这段代码能编译吗？\n\n```\ninterface Person {\n  name: string;\n  age?: number;\n}\nconst p: Person = { name: \"Ada\" };\n```",
    "options": [
      "不能，因为 age 是必填的",
      "能，因为 age 可选、可省略",
      "不能，因为接口要求 readonly 字段",
      "能在严格模式外编译"
    ],
    "correctIndex": 1,
    "explanation": "可选属性可以缺失，所以只含 name 的对象满足 Person。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "optional-parameters"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\ntype ID = string | number;\nconst id: ID = true;\n```",
    "options": [
      "错误，因为 boolean 不在 ID 联合中",
      "错误，因为类型别名不能描述联合",
      "能编译，因为 boolean 可赋值给 number",
      "能编译，因为联合接受任意原始类型"
    ],
    "correctIndex": 0,
    "explanation": "ID 只允许 string 和 number 值，赋布尔值 true 是类型错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "unions"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\nconst t: [string, number] = [\"a\", 1];\nt[0] = 2;\n```",
    "options": [
      "错误，因为索引 0 必须是 string",
      "错误，因为元组默认只读",
      "能编译，因为元组元素都是 any",
      "仅关闭严格模式时能编译"
    ],
    "correctIndex": 0,
    "explanation": "元组第一个位置声明为 string，所以在那里赋数字会被拒绝。元组除非声明 readonly，否则可变。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "c 的运行时值是什么？\n\n```\nenum Color { Red, Green }\nconst c: Color = Color.Green;\n```",
    "options": [
      "0",
      "1",
      "\"Green\"",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "数字枚举默认从 0 开始，所以 Red 是 0，Green 运行时是 1。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\nlet value: unknown = \"text\";\nvalue.toUpperCase();\n```",
    "options": [
      "错误，因为调用方法前必须先缩小类型",
      "错误，因为 unknown 不能保存 string",
      "能编译，因为 unknown 允许任何操作",
      "能编译并打印 TEXT"
    ],
    "correctIndex": 0,
    "explanation": "unknown 类型的值不能直接使用，调用字符串方法前需要 typeof 检查或断言。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "fail 的推断返回类型是什么？\n\n```\nfunction fail(): never {\n  throw new Error(\"stop\");\n}\n```",
    "options": [
      "Error",
      "any",
      "void",
      "never"
    ],
    "correctIndex": 3,
    "explanation": "总是抛错的函数没有可达的返回，用 never 类型表示。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "function-types"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "f 推断为什么类型？\n\n```\nconst f: (n: number) => string = (n) => n.toFixed(1);\n```",
    "options": [
      "(n: number) => number",
      "(n: number) => string",
      "(n: string) => string",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "标注赋予 f「接受 number、返回 string」的函数类型，且 toFixed(1) 返回字符串。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "greet 内部 title 的类型是什么？\n\n```\nfunction greet(name: string, title?: string) {\n  return title + \" \" + name;\n}\n```",
    "options": [
      "string",
      "string | undefined",
      "undefined",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "可选参数在函数体内的类型是 string | undefined，因为调用者可能省略它。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "sum 返回什么值？\n\n```\nfunction sum(...nums: number[]) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nsum(1, 2, 3);\n```",
    "options": [
      "6",
      "NaN",
      "1",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "剩余参数把实参收集为 [1, 2, 3]，以种子 0 用 reduce 求和得到 6。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nfunction pick(x: string): string;\nfunction pick(x: number): number;\nfunction pick(x: any) { return x; }\npick(true);\n```",
    "options": [
      "错误，因为没有重载接受 boolean",
      "返回 undefined",
      "错误，因为不允许重载实现",
      "能返回 true，因为实现接受 any"
    ],
    "correctIndex": 0,
    "explanation": "调用者只看得到两个重载签名，二者都不接受 boolean，所以调用被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "n 的推断类型是什么？\n\n```\nfunction identity<T>(value: T): T {\n  return value;\n}\nconst n = identity(5);\n```",
    "options": [
      "unknown",
      "T",
      "any",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "类型参数 T 从实参推断为 number，identity 返回同一类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\nfunction len<T extends { length: number }>(x: T) {\n  return x.length;\n}\nlen(3);\n```",
    "options": [
      "错误，因为泛型约束要求类",
      "能编译并返回 0",
      "错误，因为 number 不满足约束",
      "能编译，因为 T 被推断为 any"
    ],
    "correctIndex": 2,
    "explanation": "约束要求具备 length 属性，数字没有该属性，所以调用未通过类型检查。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\ntype A = { id: number };\ntype B = A & { name: string };\nconst b: B = { id: 1 };\n```",
    "options": [
      "能编译，因为交叉使属性可选",
      "能编译，因为 name 从 A 继承",
      "错误，因为缺少 name 属性",
      "错误，因为类型别名不能用交叉"
    ],
    "correctIndex": 2,
    "explanation": "交叉要求同时具备两种类型的全部成员，所以 B 需要 id 和 name。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "type-aliases"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "K 的推断类型是什么？\n\n```\nconst obj = { kind: \"circle\" as const, r: 2 };\ntype K = typeof obj.kind;\n```",
    "options": [
      "number",
      "unknown",
      "string",
      "\"circle\""
    ],
    "correctIndex": 3,
    "explanation": "const 断言保留属性的字面量类型，所以 typeof obj.kind 是字面量类型 \"circle\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "literals"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\ntype Keys = keyof { a: number; b: string };\nconst k: Keys = \"c\";\n```",
    "options": [
      "仅关闭严格模式时能编译",
      "错误，因为 Keys 是 \"a\" | \"b\"",
      "错误，因为 keyof 需要接口",
      "能编译，因为键都是字符串"
    ],
    "correctIndex": 1,
    "explanation": "`keyof` 生成联合 \"a\" | \"b\"，字符串 \"c\" 不能赋值给 Keys。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "config 的推断类型是什么？\n\n```\nconst config = { url: \"/\" } satisfies { url: string };\n```",
    "options": [
      "{ url: string }",
      "unknown",
      "any",
      "{ url: \"/\" }"
    ],
    "correctIndex": 3,
    "explanation": "`satisfies` 检查约束但保留精确的推断类型，这里其字面量属性类型是 \"/\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "if 分支内部 x 的类型是什么？\n\n```\nfunction isString(x: unknown): x is string {\n  return typeof x === \"string\";\n}\nif (isString(value)) { value.toUpperCase(); }\n```",
    "options": [
      "string",
      "any",
      "never",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "谓词 `x is string` 告诉编译器，在 true 分支内受保护的值是 string，因此允许调用字符串方法。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "这段代码中哪个属性允许缩小类型？\n\n```\ntype Shape =\n  { kind: \"circle\"; r: number } |\n  { kind: \"square\"; s: number };\nfunction area(sh: Shape) {\n  if (sh.kind === \"circle\") return sh.r;\n  return sh.s;\n}\n```",
    "options": [
      "r",
      "s",
      "kind",
      "area"
    ],
    "correctIndex": 2,
    "explanation": "kind 是判别式：它的字面量取值区分联合成员，检查它即可在每个分支缩小 sh。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "typeof 检查后 x 的类型是什么？\n\n```\ntype NumOrStr = number | string;\nfunction f(x: NumOrStr) {\n  if (typeof x === \"number\") return x.toFixed(1);\n  return x;\n}\n```",
    "options": [
      "string",
      "unknown",
      "NumOrStr",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "在 true 分支内，typeof 守卫把 x 从 number | string 缩小为 number，允许调用 toFixed。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "narrowing"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\ntype Read = Readonly<{ a: number }>;\nconst r: Read = { a: 1 };\nr.a = 2;\n```",
    "options": [
      "仅严格模式下能编译",
      "错误，因为 a 是 readonly",
      "错误，因为 Readonly 会移除属性",
      "能编译，r.a 变成 2"
    ],
    "correctIndex": 1,
    "explanation": "Readonly 把每个属性标记为 readonly，所以初始化后给 r.a 赋值会被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "启用 strictNullChecks 时发生什么？\n\n```\ntype Maybe = string | undefined;\nfunction f(x: Maybe) {\n  return x.length;\n}\n```",
    "options": [
      "错误，因为 x 可能为 undefined",
      "能编译，因为 undefined 被忽略",
      "错误，因为联合不能包含 undefined",
      "能编译并返回长度"
    ],
    "correctIndex": 0,
    "explanation": "开启 strictNullChecks 后 undefined 仍留在联合中，访问 length 前必须先排除它。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "unions"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\ntype Pair<T> = { first: T; second: T };\nconst p: Pair<string> = { first: \"a\", second: 1 };\n```",
    "options": [
      "能编译，因为 1 可赋值给 string",
      "错误，因为 second 必须是 string",
      "错误，因为泛型类型别名需要两个参数",
      "能编译，因为 T 在每个属性可不同"
    ],
    "correctIndex": 1,
    "explanation": "Pair<string> 的两个属性使用同一类型参数，所以 second 的数字值无效。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "type-aliases"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\ntype Flags = \"on\" | \"off\";\nfunction set(f: Flags) {}\nset(\"maybe\");\n```",
    "options": [
      "能编译，因为所有字符串都有效",
      "错误，因为 \"maybe\" 不是字面量成员之一",
      "能编译，因为 Flags 是 string 别名",
      "错误，因为函数不能有联合参数"
    ],
    "correctIndex": 1,
    "explanation": "参数只接受字面量类型 \"on\" 和 \"off\"，任意字符串会被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "unions"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "scores.b 的值是什么？\n\n```\nconst scores: { [key: string]: number } = { a: 1 };\nscores.b = 2;\n```",
    "options": [
      "undefined",
      "0",
      "2",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "索引签名允许在键 b 下赋数字 2，所以读取 scores.b 得到 2。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nclass C {\n  private x = 1;\n}\nnew C().x;\n```",
    "options": [
      "返回 1",
      "返回 undefined",
      "错误，因为 x 是 private 的",
      "错误，因为字段需要标注"
    ],
    "correctIndex": 2,
    "explanation": "private 成员只能在声明它的类内部访问，从外部实例读取是错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nabstract class Shape {\n  abstract area(): number;\n}\nnew Shape();\n```",
    "options": [
      "错误，因为抽象类不能实例化",
      "错误，因为 area 没有函数体和返回类型",
      "创建 Shape 的实例",
      "返回 0"
    ],
    "correctIndex": 0,
    "explanation": "抽象类意在被继承，直接构造是编译错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "R 的推断类型是什么？\n\n```\ntype Result<T> = T extends string ? \"text\" : \"other\";\ntype R = Result<number>;\n```",
    "options": [
      "string",
      "boolean",
      "\"text\"",
      "\"other\""
    ],
    "correctIndex": 3,
    "explanation": "number 不能赋值给 string，所以条件类型选择 false 分支 \"other\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "f 返回什么值？\n\n```\nfunction f(x: number = 0) {\n  return x;\n}\nf();\n```",
    "options": [
      "0",
      "NaN",
      "null",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "参数默认值在省略实参时提供 0，所以函数返回 0。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "T 的推断类型是什么？\n\n```\nconst arr = [1, \"two\"] as const;\ntype T = (typeof arr)[1];\n```",
    "options": [
      "number",
      "1 | \"two\"",
      "string",
      "\"two\""
    ],
    "correctIndex": 3,
    "explanation": "const 断言使元组元素类型变为字面量，位置 1 的索引访问得到 \"two\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "literals",
      "typeof"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\ninterface Box<T> { value: T }\nconst b: Box<number> = { value: \"x\" };\n```",
    "options": [
      "能编译，因为 T 可选",
      "错误，因为 value 必须是 number",
      "错误，因为接口不能是泛型的",
      "能编译，因为接口接受任意值"
    ],
    "correctIndex": 1,
    "explanation": "类型参数 number 使 value 为 number，字符串字面量无效。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "generics"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "编译器对这段代码报告什么？\n\n```\nlet a: any = 5;\na.foo.bar;\n```",
    "options": [
      "错误，因为 any 变量必须初始化为对象",
      "错误，因为 number 没有 foo 属性",
      "错误，因为 any 不能解引用",
      "无编译错误，但运行时可能失败"
    ],
    "correctIndex": 3,
    "explanation": "any 类型抑制属性访问检查，编译器接受该表达式，尽管它可能在运行时抛错。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "```\nf(1, 2, 3) 返回什么值？\ntype Fn = (...args: number[]) => number;\nconst f: Fn = (...args) => args.length;\nf(1, 2, 3);\n```",
    "options": [
      "3",
      "6",
      "1",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "剩余参数收集三个实参，函数返回数组长度 3。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "r 的推断类型是什么？\n\n```\nfunction f(x: string): number;\nfunction f(x: number): string;\nfunction f(x: any) { return x; }\nconst r = f(1);\n```",
    "options": [
      "unknown",
      "number",
      "string",
      "any"
    ],
    "correctIndex": 2,
    "explanation": "数字实参选择第二个重载签名，其声明返回类型是 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "s.size 的值是什么？\n\n```\nconst s = new Set([1, 2, 2]);\ns.size;\n```",
    "options": [
      "3",
      "undefined",
      "1",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Set 保存唯一值，重复的 2 只存一份，size 是 2。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\nenum E { A = \"a\", B = \"b\" }\nconst v: E = \"a\";\n```",
    "options": [
      "仅关闭严格模式时能编译",
      "能编译，因为 \"a\" 是成员值",
      "错误，因为字符串字面量不能赋值给枚举类型",
      "错误，因为字符串枚举不能存在"
    ],
    "correctIndex": 2,
    "explanation": "字符串枚举类型要求使用成员如 E.A，裸字符串字面量不能赋给 E。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "m.x 的推断类型是什么？\n\n```\ntype M = { [K in \"x\" | \"y\"]?: number };\nconst m: M = {};\n```",
    "options": [
      "any",
      "never",
      "number",
      "number | undefined"
    ],
    "correctIndex": 3,
    "explanation": "映射类型把两个属性都变成可选，读取 m.x 的类型是 number | undefined。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "关于这段代码，哪项正确？\n\n```\nfunction assertString(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new Error(\"bad\");\n}\nlet v: unknown = \"ok\";\nassertString(v);\nv.toUpperCase();\n```",
    "options": [
      "调用后 v 仍是 unknown",
      "调用 toUpperCase 是类型错误",
      "断言调用后 v 被缩小为 string",
      "断言函数返回 boolean"
    ],
    "correctIndex": 2,
    "explanation": "`asserts x is string` 的断言函数在调用完成后，其调用作用域内把参数缩小为 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "这个声明能编译吗？\n\n```\ntype Json = string | number | { [key: string]: Json };\nconst j: Json = { a: 1 };\n```",
    "options": [
      "不能，因为别名不能引用自身",
      "不能，因为索引签名不能保存别名",
      "能，因为允许递归类型别名",
      "能，但只能在接口内部"
    ],
    "correctIndex": 2,
    "explanation": "类型别名可以引用自身，从而允许 JSON 树这样的递归形状。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "v 的推断类型是什么？\n\n```\nfunction g<T>(arr: T[]): T {\n  return arr[0];\n}\nconst v = g([1, 2]);\n```",
    "options": [
      "number",
      "number[]",
      "unknown",
      "any"
    ],
    "correctIndex": 0,
    "explanation": "实参从元素类型把 T 推断为 number，声明的返回类型是 T。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "V 的推断类型是什么？\n\n```\nconst o = { a: 1, b: \"x\" };\ntype V = (typeof o)[keyof typeof o];\n```",
    "options": [
      "number",
      "string",
      "number | string",
      "\"a\" | \"b\""
    ],
    "correctIndex": 2,
    "explanation": "`keyof typeof o` 给出键，用这些键索引得到属性类型的联合 number | string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "typeof"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "m 的推断类型是什么？\n\n```\nlet n: number | null = null;\nn = 1;\nconst m = n!;\n```",
    "options": [
      "number | null",
      "null",
      "any",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "非空断言从类型中移除 null 和 undefined，所以 m 的类型是 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\ninterface A { x: number }\ninterface B { y: string }\nconst c: A & B = { x: 1 };\n```",
    "options": [
      "能编译，因为 B 未用",
      "错误，因为接口不能交叉",
      "能编译，因为交叉是可选的",
      "错误，因为缺少 y 属性"
    ],
    "correctIndex": 3,
    "explanation": "交叉 A & B 要求同时具备 x 和 y，对象字面量中缺少 y。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "interfaces"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "cbf 返回什么值？\n\n```\nfunction cbf(cb: (n: number) => number) {\n  return cb(2);\n}\ncbf((n) => n * 3);\n```",
    "options": [
      "3",
      "6",
      "undefined",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "回调收到 2 并返回 2 * 3，所以 cbf 返回 6。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "运行时发生什么？\n\n```\nconst obj: Record<string, number> = { a: 1 };\nobj.b.toFixed(1);\n```",
    "options": [
      "打印 \"undefined\"",
      "返回 0",
      "抛出 TypeError，因为 obj.b 是 undefined",
      "抛出编译错误，因为 b 未声明"
    ],
    "correctIndex": 2,
    "explanation": "Record 允许任意字符串键，编译器接受 obj.b，但运行时缺失属性是 undefined 且没有 toFixed 方法。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "index-signatures"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\nlet x = \"a\" as const;\nx = \"b\";\n```",
    "options": [
      "仅严格模式下能编译",
      "错误，因为变量上 as const 无效",
      "能编译，因为 x 拓宽为 string",
      "错误，因为 x 有字面量类型 \"a\""
    ],
    "correctIndex": 3,
    "explanation": "const 断言让 x 具有字面量类型 \"a\"，赋另一个字符串字面量会被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "```\no.f() 返回什么？\nfunction f(this: { n: number }) {\n  return this.n;\n}\nconst o = { n: 3, f };\no.f();\n```",
    "options": [
      "undefined",
      "0",
      "3",
      "错误，因为 this 不是参数"
    ],
    "correctIndex": 2,
    "explanation": "this 参数描述接收者类型并在运行时抹除，调用 o.f() 返回 this.n 即 3。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "S 的推断类型是什么？\n\n```\ntype S = Exclude<\"a\" | \"b\" | \"c\", \"b\">;\n```",
    "options": [
      "string",
      "never",
      "\"a\" | \"c\"",
      "\"b\""
    ],
    "correctIndex": 2,
    "explanation": "Exclude 移除可赋值给第二个类型参数的联合成员，剩下 \"a\" | \"c\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "形如 `K extends keyof T` 的约束对 K 要求什么？",
    "options": [
      "K 必须是 number",
      "K 必须是 T 的超类型",
      "K 必须是 T 的属性键之一",
      "K 必须是存储在 T 中的值"
    ],
    "correctIndex": 2,
    "explanation": "`keyof` 运算符生成 T 的属性键联合，`extends` 把 K 限制在该联合内。这常用于让索引访问类型安全。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "keyof"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "调用函数时哪个参数被省略？",
    "options": [
      "第一个普通参数",
      "用 this 名称声明参数",
      "剩余参数",
      "带默认值的参数"
    ],
    "correctIndex": 1,
    "explanation": "`this` 参数描述所需接收者，由编译器特殊检查。调用者不把它当实参传入。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "传给 Array.map 的回调对每个元素收到什么？",
    "options": [
      "仅最终数组长度",
      "数组本身但没有元素",
      "固定布尔标志",
      "元素、其索引和原数组"
    ],
    "correctIndex": 3,
    "explanation": "map 回调以当前元素、其索引和源数组被调用。其返回值成为新数组的对应元素。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "对象类型中的可选属性允许什么？",
    "options": [
      "属性可以缺失，读取时包含 undefined",
      "使用后必须移除该属性",
      "属性只能读取一次",
      "属性总是保存函数"
    ],
    "correctIndex": 0,
    "explanation": "属性名后加问号使成员可选。在 strictNullChecks 下读取它得到声明类型与 undefined 的联合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "如 `[key: number]: string` 的数字索引签名描述什么？",
    "options": [
      "仅字面量中键写成数字的属性",
      "把键转换成数字的方法",
      "通过数字键访问的值必须是 string",
      "每个字符串键都必须映射到 number"
    ],
    "correctIndex": 2,
    "explanation": "数字索引签名约束数字键对应的值类型。形如数字的字符串键也涵盖在内，因为 JavaScript 属性访问会把它们转成字符串。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "哪个修饰符移除映射类型中每个属性的可选性？",
    "options": [
      "+?",
      "-?",
      "readonly",
      "?"
    ],
    "correctIndex": 1,
    "explanation": "减问号修饰符移除每个映射属性的可选标记。加问号修饰符相反，使属性可选。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "`Required<T>` 生成什么？",
    "options": [
      "每个属性都可选的类型",
      "只有 readonly 属性的类型",
      "移除所有属性的类型",
      "每个属性都必填的类型"
    ],
    "correctIndex": 3,
    "explanation": "`Required<T>` 是移除 T 所有属性可选修饰符的映射类型。它不改变 readonly 修饰符。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "条件类型在何时对联合进行分发？",
    "options": [
      "被检查的类型是裸类型参数时",
      "联合仅出现在 false 分支时",
      "两个分支都是对象类型时",
      "永不；条件类型总是整体求值"
    ],
    "correctIndex": 0,
    "explanation": "当被检查类型是裸类型参数而非包裹的类型表达式时发生分发。每个联合成员分别求值，结果再取联合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "模板字面量类型把一个含两个成员的联合插入固定文本位置时，结果有几个字面量成员？",
    "options": [
      "一个",
      "两个",
      "三个",
      "四个"
    ],
    "correctIndex": 1,
    "explanation": "该位置每个联合成员产生一个字面量类型，所以两个成员产生两个结果。多个联合位置产生各组合的笛卡尔积。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "只有字符串索引签名的类型的 `keyof` 是什么？",
    "options": [
      "never",
      "仅 string",
      "仅 number",
      "string | number"
    ],
    "correctIndex": 3,
    "explanation": "字符串索引签名允许字符串键和形如数字的键，TypeScript 因此报告键集合为 string | number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "index-signatures"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "类型位置使用 `typeof` 时捕获什么？",
    "options": [
      "变量的运行时标签",
      "外层函数的返回类型",
      "某个值的推断类型",
      "对象的键集合"
    ],
    "correctIndex": 2,
    "explanation": "在类型位置，`typeof` 指已有值或属性的类型。它常与 `keyof` 结合，从值推导键联合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "inference"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "`satisfies` 给表达式增加了什么？",
    "options": [
      "检查表达式符合类型、同时保留其推断类型的检查",
      "不匹配时抛错的运行时断言",
      "把每个属性转换为 readonly",
      "表达式类型的新名称"
    ],
    "correctIndex": 0,
    "explanation": "`satisfies` 运算符验证可赋值给目标类型，但不把表达式拓宽到该类型。值的推断类型保持尽可能精确。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "哪个结构不会在控制流分支中缩小联合类型？",
    "options": [
      "对判别式的 if 检查",
      "不做任何检查直接读取变量",
      "对字面量判别式的 switch",
      "对原始类型联合的 typeof 检查"
    ],
    "correctIndex": 1,
    "explanation": "缩小需要消除联合成员的检查，如判别式比较或 typeof 测试。直接读取变量不提供新类型信息。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "unions"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "用户定义的类型谓词返回类型需要什么？",
    "options": [
      "仅布尔字面量 true",
      "asserts 关键字后跟任意类型",
      "函数名称",
      "参数名后面跟 is 和目标类型"
    ],
    "correctIndex": 3,
    "explanation": "写作 `param is Target` 的谓词返回类型告诉编译器布尔结果的含义。函数返回 true 时，调用者把 param 缩小为 Target。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "为什么判别联合需要字面量类型的判别式？",
    "options": [
      "对它的相等检查可恰好选中一个联合成员",
      "它使所有其他属性可选",
      "它允许联合赋给任意对象",
      "它把联合变成交叉类型"
    ],
    "correctIndex": 0,
    "explanation": "带不同字面量取值的共享属性充当每个成员的标签。用字面量比较该标签，控制流分析即可选中匹配成员并缩小类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "protected 与 private 有何不同？",
    "options": [
      "protected 仅同一文件内可用",
      "private 允许子类访问",
      "protected 允许子类访问，而 private 不允许",
      "protected 使属性成为静态"
    ],
    "correctIndex": 2,
    "explanation": "`private` 只限制在声明类内访问。`protected` 还允许派生类访问。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "抽象类能包含完全实现的方法吗？",
    "options": [
      "不能，每个成员都必须是抽象的",
      "能，抽象类可混合抽象与具体成员",
      "仅类没有构造器时能",
      "仅方法为 private 时能"
    ],
    "correctIndex": 1,
    "explanation": "抽象类可在抽象成员旁提供具体实现。抽象成员必须由具体派生类实现。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "模块中的 `export default` 做什么？",
    "options": [
      "自动导出每个声明",
      "创建全局变量",
      "阻止文件中的其他导出",
      "提供不带花括号导入的默认导出"
    ],
    "correctIndex": 3,
    "explanation": "默认导出用本地任选名称、无花括号导入。模块也可同时有具名导出。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "声明文件中的 `declare module` 提供什么？",
    "options": [
      "描述外部模块的环境模块声明",
      "包围模块的运行时包装",
      "模块的新实现",
      "模块的构建脚本"
    ],
    "correctIndex": 0,
    "explanation": "环境模块声明告诉编译器模块的形状而不提供实现。它适用于无类型库和声明文件。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "同名两个命名空间在同一程序中会怎样？",
    "options": [
      "后一个被忽略",
      "总是报告重复标识符错误",
      "其导出成员合并成一个命名空间",
      "所有成员都变成私有的"
    ],
    "correctIndex": 2,
    "explanation": "同名的命名空间声明会合并。各声明的导出成员成为合并后命名空间的一部分。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "哪个 tsconfig 字段以显式列表、不使用 glob 模式地列出要包含的文件？",
    "options": [
      "exclude",
      "files",
      "include",
      "extends"
    ],
    "correctIndex": 1,
    "explanation": "`files` 字段接受文件路径显式列表。`include` 字段支持 glob 模式，通常与 `exclude` 搭配。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "启用 `strict` 时会开启哪项相关检查？",
    "options": [
      "allowJs",
      "noEmit",
      "skipLibCheck",
      "strictNullChecks"
    ],
    "correctIndex": 3,
    "explanation": "`strict` 总开关启用一组检查，包括 strictNullChecks、noImplicitAny 和 strictFunctionTypes。单个检查仍可显式关闭。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "tsconfig"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "`noUnusedLocals` 报告什么？",
    "options": [
      "声明但从未读取的局部变量",
      "缺少返回标注",
      "所有隐式 any 参数",
      "include 列表外的文件"
    ],
    "correctIndex": 0,
    "explanation": "`noUnusedLocals` 报告从未读取的局部声明。它有助于清除死代码，但不要求显式返回标注。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "`emitDeclarationOnly` 生成什么？",
    "options": [
      "仅 JavaScript 文件",
      "源映射但没有声明",
      "仅声明文件",
      "仅编译后的模块注册表"
    ],
    "correctIndex": 2,
    "explanation": "开启 `emitDeclarationOnly` 时，TypeScript 写出 .d.ts 文件并跳过 JavaScript 输出。该选项要求启用 declaration 或 composite。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "`composite` 为被项目引用使用的项目启用什么？",
    "options": [
      "禁用类型检查",
      "声明输出和增量构建",
      "自动 npm 发布",
      "全局命名空间合并"
    ],
    "correctIndex": 1,
    "explanation": "设置 `composite` 会强制声明输出和增量编译。这是其他项目可引用项目的必要条件。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "`tsc --build` 的主要目的是什么？",
    "options": [
      "格式化源文件",
      "运行测试套件",
      "仅为单个文件生成声明",
      "增量地构建项目及其引用"
    ],
    "correctIndex": 3,
    "explanation": "构建模式读取项目引用，检查输出是否最新，只重建更改的部分。它是多项目解决方案的预期驱动命令。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "project-references"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "调用断言函数后发生什么？",
    "options": [
      "调用者继续以断言后的类型处理",
      "函数返回必须检查的布尔值",
      "参数拓宽为 unknown",
      "编译器生成运行时断言对象"
    ],
    "correctIndex": 0,
    "explanation": "断言函数返回类型如 `asserts x is string`。调用后，控制流分析在正常路径上把 x 视为已缩小。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "TypeScript 3.7 中递归类型别名改变了什么？",
    "options": [
      "被完全禁止",
      "被限制为仅接口可用",
      "惰性求值，允许自引用别名",
      "需要 any 类型"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript 3.7 推迟类型别名解析，使其可直接引用自身。这让 JSON 树等递归形状更易表达。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "什么是默认类型参数？",
    "options": [
      "总是推断为 any 的参数",
      "推断无法提供时使用的回退类型参数",
      "运行时值可选的参数",
      "声明在剩余参数之后的参数"
    ],
    "correctIndex": 1,
    "explanation": "类型参数可用等号写默认值。没有候选可推断时，编译器使用该默认类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "什么是上下文类型？",
    "options": [
      "编译后添加标注",
      "根据变量名推断类型",
      "把联合转换为交叉",
      "在调用处根据预期类型推断参数类型"
    ],
    "correctIndex": 3,
    "explanation": "当函数表达式用在预期函数类型的位置时，参数类型从该预期类型向内流动。这让回调在许多情况下可省略标注。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "callbacks"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "值可赋值给两个对象类型的交叉必须满足什么？",
    "options": [
      "满足两个对象类型的全部成员",
      "满足两个对象类型之一即可",
      "只满足第一个对象类型",
      "只满足同名属性"
    ],
    "correctIndex": 0,
    "explanation": "交叉要求值同时满足每个组成类型。对对象类型意味着必须提供两者要求的成员。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "object-types"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "字面量类型拓宽是什么意思？",
    "options": [
      "用其联合替换字面量",
      "把字面量转换为运行时字符串",
      "把狭窄的字面量类型扩展为如 string 的宽泛类型",
      "从源码移除字面量"
    ],
    "correctIndex": 2,
    "explanation": "可变位置常把字面量类型拓宽为其原始基础类型。例如可变对象属性中的字符串字面量通常变成 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "inference"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "什么是异构枚举？",
    "options": [
      "只有计算成员的枚举",
      "包含不同值类型成员的枚举",
      "声明在函数内部的枚举",
      "没有成员的枚举"
    ],
    "correctIndex": 1,
    "explanation": "异构枚举混合如字符串与数字成员的值种类。TypeScript 允许这一点，尽管同构枚举更常见。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "switch 穷尽联合且默认分支抛错的函数返回类型是什么？",
    "options": [
      "void",
      "undefined",
      "unknown",
      "never"
    ],
    "correctIndex": 3,
    "explanation": "穷尽 switch 处理每个联合成员且默认抛错，所以不存在正常返回。TypeScript 把返回类型视为 never。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "narrowing"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "接口中的调用签名描述什么？",
    "options": [
      "实例可像函数那样被调用",
      "接口继承类",
      "属性是私有的",
      "接口只有静态成员"
    ],
    "correctIndex": 0,
    "explanation": "如 `(n: number): string` 的调用签名使接口类型的值可按该参数和返回形状调用，适用于兼具属性的对象。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "interfaces"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "函数签名中必填参数可跟在可选参数之后吗？",
    "options": [
      "能，若它有默认值",
      "能，总是可以",
      "不能，必填参数必须在可选参数之前",
      "仅重载签名中可以"
    ],
    "correctIndex": 2,
    "explanation": "可选和带默认初始值的参数必须在所有必填参数之后。否则调用无法提供必填实参而不提供可选实参。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "如 `...args: [string, number]` 的元组剩余参数表达什么？",
    "options": [
      "任意数量的字符串",
      "恰好 string 后跟 number",
      "可选数字组成的字符串数组",
      "只检查前两个实参"
    ],
    "correctIndex": 1,
    "explanation": "剩余参数可用元组类型要求固定的尾部实参序列。调用必须以匹配类型提供那些位置。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "为什么重载实现签名必须与每个重载兼容？",
    "options": [
      "因为重载会生成独立函数",
      "因为它成为额外公共重载",
      "因为它隐藏参数名",
      "因为实现必须处理重载允许的所有调用"
    ],
    "correctIndex": 3,
    "explanation": "实现函数体是所有重载背后的唯一运行时函数。其参数和返回类型必须足够宽泛以接受每个声明的调用形状。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "索引签名与映射类型的关键区别是什么？",
    "options": [
      "索引签名约束许多可能的键，映射类型从键集合创建属性",
      "映射类型仅运行时起作用",
      "索引签名只用字符串键",
      "语法相同只是名称不同"
    ],
    "correctIndex": 0,
    "explanation": "索引签名为一整类键给出一个值类型。映射类型遍历具体键联合生成特定属性集合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "mapped-types"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "存在字符串索引签名时，显式属性必须做什么？",
    "options": [
      "只用数字名称",
      "声明为方法",
      "其类型可赋值给索引签名值类型",
      "从类型中省略"
    ],
    "correctIndex": 2,
    "explanation": "每个声明的属性也必须符合索引签名值类型。否则显式属性会与所有字符串键的规则冲突。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "`Pick<T, K>` 对 K 施加什么约束？",
    "options": [
      "K 必须是原始类型",
      "K 必须 extends keyof T",
      "K 必须是函数类型",
      "K 必须是 readonly 键"
    ],
    "correctIndex": 1,
    "explanation": "Pick 声明为 `K extends keyof T`。T 之外的键在编译时被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "keyof"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "哪种映射类型使每个属性都 readonly？",
    "options": [
      "{ [K in keyof T]: T[K] }",
      "{ [K in keyof T]?: T[K] }",
      "{ [K: keyof T]: T[K] }",
      "{ readonly [K in keyof T]: T[K] }"
    ],
    "correctIndex": 3,
    "explanation": "映射属性子句前放 `readonly` 修饰符，使每个生成的属性只读。用 T[K] 索引访问保留原属性类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "条件类型中 `infer` 做什么？",
    "options": [
      "引入待从已检查类型推断的类型变量",
      "执行运行时转换",
      "在分支中缩小值",
      "把类型标记为可选"
    ],
    "correctIndex": 0,
    "explanation": "`infer` 关键字声明一个类型变量，其值在条件类型求值时推导。它仅允许出现在条件类型的 extends 子句中。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "inference"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "哪些内建类型在模板字面量类型位置操作字符串字面量类型？",
    "options": [
      "Array、Promise 和 Record",
      "Partial、Required 和 Pick",
      "Uppercase、Lowercase、Capitalize 和 Uncapitalize",
      "keyof、typeof 和 satisfies"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript 提供四种内建字符串操作类型来转换字符串字面量类型。它们由编译器求值，无需运行时辅助。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "`satisfies` 会拓宽值的推断类型吗？",
    "options": [
      "会，总是拓宽到已检查类型",
      "不会，检查可赋值性时保留精确推断类型",
      "仅对数字字面量会",
      "仅值是数组时才会"
    ],
    "correctIndex": 1,
    "explanation": "与类型标注不同，`satisfies` 不用目标类型替换推断类型。它只验证表达式符合目标并保留精度。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "真值性检查把联合缩小到什么？",
    "options": [
      "只含字面量类型的联合成员",
      "总是空集",
      "不变的完整联合",
      "true 分支中可能为真的成员"
    ],
    "correctIndex": 3,
    "explanation": "在 if 语句的 true 分支中，TypeScript 移除不可能为真的联合成员。这通常会消除 null、undefined、零和空字符串。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "any-unknown-never"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "`in` 运算符在类型守卫中缩小什么？",
    "options": [
      "把联合缩小到声明了被测属性的成员",
      "把 string 缩成 number",
      "把对象缩成原始类型",
      "把 readonly 属性缩成可变"
    ],
    "correctIndex": 0,
    "explanation": "检查属性名是否 in 对象，会把对象类型缩小到具有该属性的联合成员。相反分支则缩小到已知没有该属性的成员。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "完全穷尽的判别联合中，默认分支的值是什么类型？",
    "options": [
      "unknown",
      "any",
      "never",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "处理完每个判别式后，不再可能有任何联合成员。TypeScript 把值缩小为 never，从而支持穷尽检查。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "为什么显式 this 参数对箭头函数无用？",
    "options": [
      "箭头函数不能有参数",
      "箭头函数从外层作用域捕获 this",
      "箭头函数不能赋给变量",
      "箭头函数总是 async"
    ],
    "correctIndex": 1,
    "explanation": "箭头函数没有自己的 this 绑定。它们按词法捕获 this，所以 this 参数不能为它们描述动态接收者。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "把回调返回标注为 void 有什么好处？",
    "options": [
      "强制回调仅返回 undefined",
      "使回调变为异步",
      "阻止传入具名函数",
      "允许传入返回任意值的函数"
    ],
    "correctIndex": 3,
    "explanation": "返回 void 的回调类型意味着调用者忽略结果。返回值的函数仍可赋值给该回调类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "v 的推断类型是什么？\n\n```\nfunction first<T extends { length: number }>(x: T) {\n  return x.length;\n}\nconst v = first([1, 2]);\n```",
    "options": [
      "T[]",
      "number",
      "string",
      "编译错误：number 没有 length"
    ],
    "correctIndex": 1,
    "explanation": "数组满足 length 约束，T 推断为 number[]。属性 x.length 是 number，所以 v 是 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "inference"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nfunction f(this: { n: number }) {\n  return this.n;\n}\nf();\n```",
    "options": [
      "返回 undefined",
      "返回 0",
      "仅运行时记录错误",
      "编译错误：this 上下文不兼容"
    ],
    "correctIndex": 3,
    "explanation": "this 参数要求带数字 n 属性的接收者。裸调用提供的 void 接收者不满足要求。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "result 的值是什么？\n\n```\nconst nums = [1, 2, 3];\nconst result = nums.filter((n) => n > 1).length;\n```",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "回调保留 2 和 3，因为都大于 1。过滤后数组长度为 2。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "inference"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "y 的推断类型是什么？\n\n```\ntype Point = { x: number; y?: number };\nconst p: Point = { x: 1 };\nconst y = p.y?.toFixed(1);\n```",
    "options": [
      "number",
      "string",
      "string | undefined",
      "编译错误：y 可能缺失"
    ],
    "correctIndex": 2,
    "explanation": "y 缺失时可选链短路为 undefined。否则 toFixed 返回 string，所以结果是 string | undefined。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "inference"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "value 的推断类型是什么？\n\n```\nconst dict: { [key: string]: number | undefined } = {};\nconst value = dict.missing;\n```",
    "options": [
      "number",
      "number | undefined",
      "undefined",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "通过字符串索引签名读取得到声明的值类型。由于包含 undefined，结果是 number | undefined。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "inference"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "ro 包含哪些成员？\n\n```\ntype M<T> = { readonly [K in keyof T]?: T[K] };\ntype ro = M<{ a: number }>;\n```",
    "options": [
      "必填可变的 number 型 a",
      "键集合为空、无成员",
      "所有键的索引签名",
      "可选只读的 number 型 a"
    ],
    "correctIndex": 3,
    "explanation": "遍历 keyof 生成 a 属性，再应用 readonly 和问号修饰符。在 strictNullChecks 下读取该属性包含 undefined。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "P 的类型是什么？\n\n```\ntype Base = { a: number; b?: string };\ntype P = Required<Base>;\n```",
    "options": [
      "{ a: number; b: string }",
      "{ a?: number; b?: string }",
      "{ readonly a: number; readonly b: string }",
      "{ a: number }"
    ],
    "correctIndex": 0,
    "explanation": "Required 移除每个属性的可选修饰符。b 仍留在类型中，但现在必填。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "T 的推断类型是什么？\n\n```\ntype E<T> = T extends string | number ? T : never;\ntype T = E<boolean>;\n```",
    "options": [
      "boolean",
      "string | number",
      "never",
      "unknown"
    ],
    "correctIndex": 2,
    "explanation": "boolean 不 extends string 或 number。条件类型因此选择 false 分支 never。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "U 的推断类型是什么？\n\n```\ntype U = Uppercase<\"on\" | \"off\">;\n```",
    "options": [
      "\"on\" | \"off\"",
      "\"ON\" | \"OFF\"",
      "string",
      "\"On\" | \"Off\""
    ],
    "correctIndex": 1,
    "explanation": "内建 Uppercase 类型应用于每个联合成员。结果是两个大写字面量的联合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "K 的推断类型是什么？\n\n```\ntype K = keyof { [key: string]: number };\n```",
    "options": [
      "never",
      "\"key\"",
      "number",
      "string | number"
    ],
    "correctIndex": 3,
    "explanation": "字符串索引签名允许字符串键和形如数字的键。TypeScript 对其 keyof 报告 string | number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "index-signatures"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "T 的推断类型是什么？\n\n```\nconst cfg = { retries: 3, mode: \"fast\" as const };\ntype T = typeof cfg;\n```",
    "options": [
      "{ retries: number; mode: \"fast\" }",
      "{ retries: 3; mode: \"fast\" }",
      "{ retries: number; mode: string }",
      "{ retries: 3; mode: string }"
    ],
    "correctIndex": 0,
    "explanation": "可变对象属性 retries 拓宽为 number。mode 上的 as const 断言保留该属性为字面量类型 fast。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "inference"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nconst c = { port: 80, host: \"localhost\" } satisfies { port: number };\nc.port = \"80\";\n```",
    "options": [
      "能编译，因为 satisfies 把 port 设为 string",
      "运行时返回 80",
      "编译错误：string 不能赋值给 number",
      "编译错误：host 不在已检查类型中"
    ],
    "correctIndex": 2,
    "explanation": "satisfies 检查对象但保留 port 的推断 number 类型。额外属性 host 允许，因为已检查类型未禁止它。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "object-types"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "最终 return 中 x 的类型是什么？\n\n```\nfunction f(x: string | number | boolean) {\n  if (typeof x === \"string\" || typeof x === \"number\") return x;\n  return x;\n}\n```",
    "options": [
      "string | number",
      "boolean",
      "string | number | boolean",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "提前返回从联合移除 string 和 number。最终分支只剩 boolean。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\nfunction isArr(x: unknown): x is number[] {\n  return Array.isArray(x) && x.every((n) => typeof n === \"number\");\n}\nlet v: unknown = [\"a\"];\nif (isArr(v)) v[0].toFixed(1);\n```",
    "options": [
      "编译错误：Array.isArray 仅返回 boolean",
      "编译错误：谓词不能用 Array.isArray",
      "因为 v 是 unknown 而编译时抛错",
      "能编译，if 内 v 缩小为 number[]"
    ],
    "correctIndex": 3,
    "explanation": "用户定义的谓词在守卫分支内把 v 缩小。运行时值含字符串，所以这里该分支不会执行。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "默认分支中 sh 的类型是什么？\n\n```\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number };\nfunction f(sh: Shape) {\n  switch (sh.kind) {\n    case \"circle\": return sh.r;\n    case \"square\": return sh.s;\n    default: return sh;\n  }\n}\n```",
    "options": [
      "never",
      "Shape",
      "unknown",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "进入默认分支前两种判别值已处理完。不再有联合成员，所以 sh 缩小为 never。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nclass A {\n  protected x = 1;\n}\nconst a = new A();\na.x;\n```",
    "options": [
      "返回 1",
      "返回 undefined",
      "编译错误：此处不可访问 protected 成员",
      "记录属性名"
    ],
    "correctIndex": 2,
    "explanation": "protected 成员仅在声明类和派生类内部可访问。类层级外的普通变量无法读取它。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "调用 run 时发生什么？\n\n```\nabstract class Base {\n  abstract run(): void;\n  log() { console.log(\"ok\"); }\n}\nclass Impl extends Base {\n  run() { this.log(); }\n}\nnew Impl().run();\n```",
    "options": [
      "编译错误：抽象类不能定义具体方法",
      "记录 ok",
      "编译错误：Impl 必须实现 log",
      "因 run 是抽象的而抛错"
    ],
    "correctIndex": 1,
    "explanation": "抽象类可在抽象方法旁提供具体方法。Impl 实现了 run，调用到达继承的 log 方法。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "这个模块导出什么？\n\n```\nexport const a = 1;\nconst b = 2;\nexport default a;\n```",
    "options": [
      "仅 b",
      "a 和 b 都作为具名导出",
      "因默认导出隐藏具名导出而什么都不导出",
      "具名导出 a 和值为 1 的默认导出"
    ],
    "correctIndex": 3,
    "explanation": "a 上的 export 关键字使它成为具名导出。export default 子句又使 a 的值成为默认导出。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "这个声明允许什么？\n\n```\ndeclare module \"legacy-lib\" {\n  export function run(): void;\n}\n```",
    "options": [
      "无实现地从 legacy-lib 以具名导入 run 并带类型",
      "run 的运行时实现",
      "名为 module 的类",
      "自动包含库源码"
    ],
    "correctIndex": 0,
    "explanation": "环境模块声明为已有模块提供类型信息，不生成运行时实现。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "o.value 等于什么？\n\n```\nnamespace Utils {\n  export const value = 2;\n}\nconst o = { value: Utils.value };\n```",
    "options": [
      "0",
      "1",
      "2",
      "编译错误：命名空间不能有 const 成员"
    ],
    "correctIndex": 2,
    "explanation": "命名空间内部导出的 const 保存 2。读取 Utils.value 得到该值作为对象属性。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "这个配置下发生什么？\n\n```\nconst x: number = 1;\n{\n  \"compilerOptions\": { \"strict\": true },\n  \"include\": [\"app.ts\"]\n}\n```",
    "options": [
      "因启用 strict 而跳过 app.ts",
      "以严格模式开启状态检查 app.ts",
      "仅生成声明文件",
      "const x 会被生成但不检查类型"
    ],
    "correctIndex": 1,
    "explanation": "`include` 字段选中 app.ts 作为输入文件。`strict` 编译选项为该文件启用严格检查族。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "strict-mode"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "`strict` 为 true 时发生什么？\n\n```\nclass C {\n  x: number;\n}\n```",
    "options": [
      "x 推断为 any",
      "x 初始化为 0",
      "该类变为抽象的",
      "编译错误：属性 x 无初始值且未确定赋值"
    ],
    "correctIndex": 3,
    "explanation": "严格模式启用 strictPropertyInitialization。声明为 number 的属性必须在声明处或构造器中初始化。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "classes"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "`noUnusedLocals` 在此报告什么？\n\n```\nconst used = 1;\nconst unused = 2;\nconsole.log(used);\n```",
    "options": [
      "unused 已声明但从未读取",
      "used 已声明但从未读取",
      "used 缺少类型标注",
      "console 对象未知"
    ],
    "correctIndex": 0,
    "explanation": "used 被 console.log 调用读取。unused 无人读取，所以 noUnusedLocals 标记它。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "`emitDeclarationOnly` 为 true 时为此文件生成什么？\n\n```\nexport const n = 1;\n```",
    "options": [
      "仅 n.js",
      "n.js 和 n.d.ts 两者",
      "仅含导出 n 的声明文件",
      "完全无输出"
    ],
    "correctIndex": 2,
    "explanation": "仅生成声明模式写声明文件并跳过 JavaScript 输出。导出的常量在生成的声明文件中描述。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "被引用构建需要哪个项目设置？\n\n```\nexport const build = true;\n{\n  \"compilerOptions\": { \"composite\": true }\n}\n```",
    "options": [
      "allowJs",
      "composite",
      "noEmitHelpers",
      "preserveConstEnums"
    ],
    "correctIndex": 1,
    "explanation": "被引用项目必须设 `composite` 为 true。该设置强制声明输出和构建模式的增量信息。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "哪个命令增量构建此设置？\n\n```\nexport const ready = true;\n{\n  \"files\": [],\n  \"references\": [{ \"path\": \"./app\" }]\n}\n```",
    "options": [
      "tsc --noEmit",
      "tsc --init",
      "仅 tsc --watch",
      "tsc --build"
    ],
    "correctIndex": 3,
    "explanation": "构建模式遵循项目引用并检查哪些输出需重建。`tsc --build` 命令是标准入口。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "project-references"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "n 的推断类型是什么？\n\n```\nfunction assertString(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new Error(\"bad\");\n}\nlet v: unknown = \"ok\";\nassertString(v);\nconst n = v.length;\n```",
    "options": [
      "number",
      "string",
      "unknown",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "断言函数在调用后把 v 缩小为 string。字符串的 length 属性是 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "node 的推断类型是什么？\n\n```\ntype Node = { value: number; next?: Node };\nconst node: Node = { value: 1, next: { value: 2 } };\n```",
    "options": [
      "{ value: number }",
      "any",
      "Node",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "标注赋予 node 递归 Node 类型。嵌套对象按同一类型检查可选的 next 属性。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "pair 推断为什么？\n\n```\nfunction makePair<T>(a: T, b: T): [T, T] {\n  return [a, b];\n}\nconst pair = makePair(1, 2);\n```",
    "options": [
      "number[]",
      "[number, number]",
      "[1, 2]",
      "[unknown, unknown]"
    ],
    "correctIndex": 1,
    "explanation": "两个实参都把 T 推断为 number。声明的返回元组随后有两个 number 位置。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "n 的上下文类型是什么？\n\n```\nfunction run(cb: (n: number) => string) {}\nrun((n) => n.toFixed(1));\n```",
    "options": [
      "any",
      "string",
      "number | string",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "预期回调签名赋予 n number 类型。回调体返回 string，与预期结果类型匹配。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "callbacks"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\ntype A = { kind: \"a\"; x: number };\ntype B = { kind: \"b\"; y: number };\nconst c: A & B = { kind: \"a\", x: 1, y: 2 };\n```",
    "options": [
      "编译错误：kind 必须同时满足 \"a\" 和 \"b\"",
      "能编译，因为 y 是多余的",
      "能编译，kind 变成 string",
      "编译错误：交叉不能包含字面量"
    ],
    "correctIndex": 0,
    "explanation": "交叉要求 kind 同时是字面量 a 和字面量 b。该组合是 never，所以对象字面量被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "literals"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "v 的推断类型是什么？\n\n```\nlet v = { status: \"ok\" };\nv.status = \"error\";\n```",
    "options": [
      "{ status: \"ok\" }",
      "{ status: \"error\" }",
      "{ status: string }",
      "编译错误：status 是只读的"
    ],
    "correctIndex": 2,
    "explanation": "可变对象属性会把其字符串字面量初始值拓宽为 string。因此允许再赋另一个字符串。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "inference"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "x 的值是什么？\n\n```\nenum E { A = 1, B = A + 2 }\nconst x: E = E.B;\n```",
    "options": [
      "1",
      "3",
      "2",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "成员 B 由前一成员 A 加 2 计算得出，其值为 3。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\nfunction exhaustive(x: \"a\" | \"b\"): never {\n  if (x === \"a\") throw new Error(\"a\");\n  if (x === \"b\") throw new Error(\"b\");\n}\nexhaustive(\"a\");\n```",
    "options": [
      "编译错误：并非所有代码路径都返回值",
      "编译错误：never 不能作返回类型",
      "运行时返回 undefined",
      "能编译，因为每条路径都抛错"
    ],
    "correctIndex": 3,
    "explanation": "联合两个成员都导致抛错，所以函数永不正常返回。这满足显式 never 返回标注。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "narrowing"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "handler 的推断类型是什么？\n\n```\ntype Handler = { (n: number): string };\nconst handler: Handler = (n) => n.toFixed(0);\n```",
    "options": [
      "(n: number) => string",
      "(n: number) => number",
      "(n: string) => string",
      "any"
    ],
    "correctIndex": 0,
    "explanation": "调用签名提供参数类型 number，toFixed 返回 string。带标注的变量因此具有该函数类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "inference"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\nfunction f(a?: number, b: number) {\n  return a + b;\n}\n```",
    "options": [
      "能编译，b 默认为 0",
      "能编译，因为可选参数可任意位置跳过",
      "编译错误：必填参数不能在可选参数之后",
      "编译错误：a 必须初始化"
    ],
    "correctIndex": 2,
    "explanation": "可选参数必须在所有必填参数之后。这里必填的 b 跟在可选的 a 之后，不允许。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "r 的推断类型是什么？\n\n```\nfunction f(...rest: [string, number]) {\n  return rest;\n}\nconst r = f(\"a\", 1);\n```",
    "options": [
      "(string | number)[]",
      "[string, number]",
      "string[]",
      "[string, number?]"
    ],
    "correctIndex": 1,
    "explanation": "元组剩余参数保留尾部实参类型的确切序列。调用提供 string 和 number，所以 r 是双元素元组。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "inference"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nfunction f(x: string): number;\nfunction f(x: number): string;\nfunction f(x: string | number): string | number {\n  return typeof x === \"string\" ? x.length : String(x);\n}\nconst r = f(true);\n```",
    "options": [
      "r 是 string",
      "r 是 number",
      "r 是 string | number",
      "编译错误：没有重载匹配 boolean"
    ],
    "correctIndex": 3,
    "explanation": "调用者只看到两个重载签名，都不接受 boolean。实现签名不属于公共重载集合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\ntype P = { x: number };\nconst p: P = { x: 1, y: 2 };\n```",
    "options": [
      "编译错误：对象字面量只能指定已知属性",
      "能编译，y 被忽略",
      "能编译，y 被加入 P",
      "编译错误：x 必须是 string"
    ],
    "correctIndex": 0,
    "explanation": "多余属性检查拒绝赋给无索引签名类型时对象字面量中的未知属性。y 未在 P 中声明。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "index-signatures"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\nconst d: { [key: string]: number } = { a: 1 };\nd.b = \"2\";\n```",
    "options": [
      "能编译，因为 b 是新的",
      "运行时返回 2",
      "编译错误：string 不能赋给 number",
      "编译错误：索引签名是只读的"
    ],
    "correctIndex": 2,
    "explanation": "通过字符串索引签名的每次写入都必须用声明的值类型。要求 number 处不能赋字符串。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "R 的推断类型是什么？\n\n```\ntype R = Readonly<Pick<{ a: number; b: string }, \"a\">>;\n```",
    "options": [
      "{ a: number }",
      "{ readonly a: number }",
      "{ readonly a: number; readonly b: string }",
      "{ a?: number }"
    ],
    "correctIndex": 1,
    "explanation": "Pick 先选出 a 属性。Readonly 再把选出的属性标记为 readonly 并保留其 number 类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "M 的推断类型是什么？\n\n```\ntype M = { [K in \"a\" | \"b\"]: K };\n```",
    "options": [
      "{ a: string; b: string }",
      "{ a: \"b\"; b: \"a\" }",
      "string[]",
      "{ a: \"a\"; b: \"b\" }"
    ],
    "correctIndex": 3,
    "explanation": "映射类型为联合中每个键创建一个属性。值类型是键本身，所以每个属性保存自己的字面量键。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "literals"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "U 的推断类型是什么？\n\n```\ntype Unwrap<T> = T extends Array<infer E> ? E : T;\ntype U = Unwrap<string[]>;\n```",
    "options": [
      "string",
      "string[]",
      "never",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "已检查类型匹配 `Array<infer E>`，所以 E 推断为 string。条件类型返回该推断的元素类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "inference"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "P 的推断类型是什么？\n\n```\ntype P = Capitalize<\"click\" | \"hover\">;\n```",
    "options": [
      "\"click\" | \"hover\"",
      "string",
      "\"Click\" | \"Hover\"",
      "\"CLICK\" | \"HOVER\""
    ],
    "correctIndex": 2,
    "explanation": "内建 Capitalize 类型把每个字符串字面量成员的首字符大写，不改变其余字符。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "c 的推断类型是什么？\n\n```\nconst c = { a: 1, b: \"x\" } satisfies Record<string, number | string>;\n```",
    "options": [
      "Record<string, number | string>",
      "{ a: number; b: string }",
      "{ a: 1; b: \"x\" }",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "satisfies 按 Record 类型验证对象但保留其自身推断形状。可变对象属性拓宽字面量初始值，得到 number 和 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "utility-types"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "检查后 x 的类型是什么？\n\n```\nfunction f(x: string | null) {\n  if (!x) return;\n  return x.length;\n}\n```",
    "options": [
      "string | null",
      "null",
      "never",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "从假值分支返回会从联合移除 null。检查之后代码中剩下的类型是 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "这段代码编译时发生什么？\n\n```\nfunction isDate(x: unknown): x is Date {\n  return x instanceof Date;\n}\nlet v: unknown = new Date();\nif (isDate(v)) v.toISOString();\n```",
    "options": [
      "能编译，if 内 v 缩小为 Date",
      "编译错误：谓词中不允许 instanceof",
      "编译错误：unknown 不能保存 Date",
      "仅把 v 缩小为 object"
    ],
    "correctIndex": 0,
    "explanation": "函数返回 true 时谓词返回类型把 v 缩小为 Date。分支内调用 Date 方法便有效。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "r 的推断类型是什么？\n\n```\ntype Msg = { type: \"text\"; body: string } | { type: \"image\"; url: string };\nfunction f(m: Msg) {\n  if (m.type === \"image\") return m.url;\n  return m.body;\n}\nconst r = f({ type: \"text\", body: \"hi\" });\n```",
    "options": [
      "\"hi\"",
      "string | undefined",
      "string",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "判别式检查把 image 分支缩小到其 url 属性，其余分支缩小到 body。两个返回表达式都是 string，所以 r 是 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nconst obj = {\n  n: 1,\n  get(this: { n: number }) { return this.n; }\n};\nconst get = obj.get;\nget();\n```",
    "options": [
      "返回 1",
      "编译错误：提取的函数 this 上下文不兼容",
      "返回 undefined",
      "记录方法函数体"
    ],
    "correctIndex": 1,
    "explanation": "提取方法会丢失其原接收者。裸调用的 this 上下文是 void，与声明的 this 类型不匹配。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "this-parameter",
      "function-types"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "total 的值是什么？\n\n```\nfunction apply(cb: (n: number) => number) {\n  return cb(3);\n}\nconst total = apply((n) => n * n) + apply((n) => n + 1);\n```",
    "options": [
      "10",
      "12",
      "6",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "第一个回调收到 3 返回 9，第二个返回 4，所以 total 中保存的和是 13。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "TypeScript 类中的参数属性是什么？",
    "options": [
      "只用 getter 声明的属性",
      "类型总是 unknown 的属性",
      "类型由装饰器推断的属性",
      "构造器参数标了 public、private、protected 或 readonly、同时创建属性的参数"
    ],
    "correctIndex": 3,
    "explanation": "给构造器参数标访问修饰符或 readonly，既从实参声明又初始化实例属性，免去单独写字段和赋值。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "类属性上的 `readonly` 修饰符阻止什么？",
    "options": [
      "构造后赋值，构造器内除外",
      "从类外读取该属性",
      "对包含类进行子类化",
      "把该属性用作类型参数"
    ],
    "correctIndex": 0,
    "explanation": "readonly 属性可在声明处或构造器中初始化，但后续赋值会报错。它本身不改变可见性。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "未写修饰符时类成员的默认访问级别是什么？",
    "options": [
      "private",
      "protected",
      "public",
      "internal"
    ],
    "correctIndex": 2,
    "explanation": "成员默认是 public，所以在类可见的任何地方都可读写。显式 public 关键字记录了同一行为。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "哪个修饰符允许声明类及其子类访问、但不允许无关代码访问？",
    "options": [
      "readonly",
      "public",
      "private",
      "protected"
    ],
    "correctIndex": 3,
    "explanation": "`protected` 允许通过声明类或其子类的实例访问。无关代码不能读写 protected 成员。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "`#` 私有字段与用 private 关键字声明的成员有何不同？",
    "options": [
      "# 字段会从生成的 JavaScript 完全抹除",
      "private 关键字在运行时强制私有，而 # 不会",
      "# 字段用 JavaScript 私有字段语法、类体外不可访问，private 只由检查器强制",
      "private 关键字只适用于静态成员"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript `private` 会被抹除且只在检查时强制，方括号访问可在运行时绕过。JavaScript `#` 字段由运行时强制，且不是字符串键属性。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "用 new 实例化抽象类会发生什么？",
    "options": [
      "创建抽象方法设为 undefined 的实例",
      "仅严格模式下能编译",
      "返回子类构造器",
      "产生编译错误"
    ],
    "correctIndex": 3,
    "explanation": "抽象类只能用作基类，所以对它用 new 是编译错误。必须实例化具体子类。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "抽象方法声明指定什么？",
    "options": [
      "供子类共享的私有实现",
      "不可重写的静态方法",
      "每个具体子类必须实现的签名",
      "函数体在运行时生成的方法"
    ],
    "correctIndex": 2,
    "explanation": "抽象方法只声明签名、没有函数体。具体派生类必须提供签名兼容的实现。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "启用 experimentalDecorators 时，TypeScript 会生成什么来应用经典方法装饰器？",
    "options": [
      "__metadata(...) 调用，替换方法体",
      "__decorate(...) 调用，传入装饰器、目标、属性键和描述符",
      "仅类型断言，会从生成的 JavaScript 中擦除",
      "生成一个子类，在每次调用时覆盖被装饰的方法"
    ],
    "correctIndex": 1,
    "explanation": "经典装饰器生成使用 __decorate 辅助函数（内联或从 tslib 导入），传入装饰器、目标、属性键以及描述符或构造函数。该辅助函数在声明求值时应用装饰器，方法装饰器可以返回替换描述符；__metadata 是用于设计时元数据的单独辅助函数。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "什么是装饰器工厂？",
    "options": [
      "只应用于参数的装饰器",
      "接受参数、返回待应用装饰器函数的函数",
      "创建类的内建装饰器",
      "生成装饰器的编译选项"
    ],
    "correctIndex": 1,
    "explanation": "写 `@factory(options)` 时先以这些选项调用 factory，再把返回的函数作为装饰器应用。该模式让装饰器可配置。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "哪个 tsconfig 选项启用 TypeScript 支持的旧版装饰器语法？",
    "options": [
      "experimentalDecorators",
      "declaration",
      "emitDecoratorMetadata",
      "allowSyntheticDefaultImports"
    ],
    "correctIndex": 0,
    "explanation": "`experimentalDecorators` 开启经典装饰器生成和检查。`emitDecoratorMetadata` 是另一选项，添加设计时类型元数据。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "tsconfig"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "带顶层 export 或 import 的文件在 TypeScript 中成为什么？",
    "options": [
      "共享全局变量的脚本",
      "环境声明文件",
      "拥有自身作用域的模块",
      "自动与全局作用域合并的命名空间"
    ],
    "correctIndex": 2,
    "explanation": "任何含顶层 import 或 export 的文件都是模块，因此其声明不是全局的。其他文件必须导入所需内容。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "从模块 `import type { T }` 做什么？",
    "options": [
      "把 T 作为运行时值和类型导入",
      "把 T 的实现复制到当前文件",
      "把 T 重命名为名为 type 的局部变量",
      "只为类型位置导入 T，并从生成的 JavaScript 中抹除"
    ],
    "correctIndex": 3,
    "explanation": "`import type` 子句只能用于类型位置，生成时会移除。它表达无需运行时依赖。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules",
      "type-annotations"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "不用具名绑定如何导入默认导出？",
    "options": [
      "仅 `import { default as name }` 形式",
      "从模块导出 name",
      "从模块 require name",
      "`import name from` 模块"
    ],
    "correctIndex": 3,
    "explanation": "默认导出可用任意本地名称经默认导入导入，也可用 `import { default as name }` 显式导入。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "`export * from` 另一个模块的效果是什么？",
    "options": [
      "重新导出该模块所有具名导出，但不含默认导出",
      "把源文件文本复制进当前文件",
      "使该模块成为全局脚本",
      "仅重新导出默认导出"
    ],
    "correctIndex": 0,
    "explanation": "星号重新导出把目标模块每个具名导出转发。默认导出故意排除，必须单独重新导出。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "`.d.ts` 声明文件的主要用途是什么？",
    "options": [
      "包含可执行应用代码",
      "描述已有 JavaScript 库的类型而不写实现函数体",
      "配置模块打包器",
      "存储编译后的 JavaScript 输出"
    ],
    "correctIndex": 1,
    "explanation": "声明文件声明值、类型和模块的形状，不含运行时实现。它们让 TypeScript 能检查使用纯 JavaScript 的代码。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "声明文件中 `declare` 修饰符做什么？",
    "options": [
      "为声明生成运行时存根",
      "把符号标记为已弃用",
      "引入假定在其他地方存在的声明，不生成代码",
      "强制符号私有"
    ],
    "correctIndex": 2,
    "explanation": "`declare` 引入环境声明，告诉检查器值或模块运行时存在，但不为它生成代码。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "如 `declare module` 的环境模块声明为库提供什么？",
    "options": [
      "描述无可用类型模块的导出",
      "用 TypeScript 写库的实现",
      "库的构建脚本",
      "把库重命名到另一个包"
    ],
    "correctIndex": 0,
    "explanation": "环境模块声明描述外部模块形状，使包不附带声明文件时导入仍可带类型。它们不生成 JavaScript。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "TypeScript 命名空间主要用于什么？",
    "options": [
      "声明对象类型的联合",
      "定义泛型约束",
      "在所有新代码中替代 ES 模块",
      "把声明组织进命名作用域并分组相关导出"
    ],
    "correctIndex": 3,
    "explanation": "命名空间把相关值和类型分组在单一名称下，可跨文件拆分。新代码通常首选 ES 模块。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "命名空间的哪些成员外部可见？",
    "options": [
      "默认所有成员",
      "仅静态成员",
      "仅标 public 的成员",
      "仅标 export 的成员"
    ],
    "correctIndex": 3,
    "explanation": "命名空间内部，成员必须导出才能经命名空间名称访问。未导出成员对命名空间私有。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "带 path 属性的三斜线引用指令做什么？",
    "options": [
      "运行时导入默认导出",
      "生成 JavaScript import 语句",
      "把另一文件加入编译并使其声明可见",
      "声明全局变量"
    ],
    "correctIndex": 2,
    "explanation": "三斜线引用指示编译器包含另一文件，对声明文件排序有用。它与运行时 import 不同。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "declaration-files"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "编译器选项在 tsconfig.json 中位于哪里？",
    "options": [
      "仅 files 数组中",
      "scripts 对象下",
      "compilerOptions 对象下",
      "package.json 中名为 typescript 的单独字段"
    ],
    "correctIndex": 2,
    "explanation": "`compilerOptions` 存放如 target、module 和 strict 的设置。`include` 与 `exclude` 数组选择程序包含哪些文件。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "tsconfig.json 中 `include` 数组控制什么？",
    "options": [
      "安装哪些包",
      "哪些文件属于编译范围",
      "生成哪些 JavaScript 特性",
      "用哪个编辑器主题"
    ],
    "correctIndex": 1,
    "explanation": "`include` 用 glob 模式为程序选择源文件。之后可用 `exclude` 移除 include 匹配到的文件。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "扩展另一 tsconfig 文件做什么？",
    "options": [
      "把基配置作为脚本运行",
      "把源文件合并为一个文件",
      "继承基选项，子配置可覆盖",
      "禁用基配置中的类型检查"
    ],
    "correctIndex": 2,
    "explanation": "`extends` 字段加载另一配置文件并将其选项合并到当前配置，本地设置优先。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "`strict` 编译标志做什么？",
    "options": [
      "关闭所有错误报告",
      "仅影响生成的 JavaScript 格式",
      "启用装饰器",
      "启用一组严格类型检查选项"
    ],
    "correctIndex": 3,
    "explanation": "`strict` 启用如 noImplicitAny、strictNullChecks、strictFunctionTypes 和 strictPropertyInitialization 的选项。单个选项仍可关闭。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "tsconfig"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "strictNullChecks 下，读取可选属性值时其类型是什么？",
    "options": [
      "声明类型与 undefined 的联合",
      "总是声明类型、不含 undefined",
      "unknown",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "可选属性可能缺失，所以读取得到声明类型加 undefined。使用前需要守卫或可选链。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "`noImplicitAny` 报告什么错误？",
    "options": [
      "未使用的导入",
      "类型只能推断为 any 的变量或参数",
      "void 函数缺少 return 语句",
      "没有值的枚举成员"
    ],
    "correctIndex": 1,
    "explanation": "`noImplicitAny` 报告 TypeScript 否则会悄悄选 any 的声明。加上标注或改善推断即可解决。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "`strictFunctionTypes` 对函数参数位置强制什么？",
    "options": [
      "参数总是双变",
      "忽略返回类型",
      "接受更宽参数类型的函数可赋值到预期较窄参数的位置，反之不行",
      "所有参数必须可选"
    ],
    "correctIndex": 2,
    "explanation": "函数参数逆变检查：接受更多的处理函数放在预期接受更少的位置是安全的。方法不受此严格检查限制。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "function-types"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "`target` 编译选项控制什么？",
    "options": [
      "输出目录",
      "模块包管理器",
      "报告的最大错误数",
      "生成的 JavaScript 的 ECMAScript 版本"
    ],
    "correctIndex": 3,
    "explanation": "`target` 选择输出的 JavaScript 语言版本，较新语法可能被降级。它也影响默认 lib。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "`module` 编译选项决定什么？",
    "options": [
      "模块代码生成格式，如 CommonJS 或 ES 模块",
      "类型声明名称",
      "源文件编码",
      "编译顺序"
    ],
    "correctIndex": 0,
    "explanation": "`module` 控制 import 和 export 语法的生成形式，例如 CommonJS 的 require 调用或原生 ES 模块语法。它与 target 不同。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "modules"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "`noEmit` 做什么？",
    "options": [
      "删除所有生成文件",
      "跳过类型检查",
      "在监视模式运行编译器",
      "检查类型但不写输出文件"
    ],
    "correctIndex": 3,
    "explanation": "`noEmit` 保留类型检查但不写 JavaScript 或声明文件。另一工具负责转译时常用。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "`lib` 编译选项指定什么？",
    "options": [
      "要安装的第三方包",
      "输出文件名",
      "程序可用的内建库声明文件集合",
      "要启用的装饰器列表"
    ],
    "correctIndex": 2,
    "explanation": "`lib` 选择内建声明如 DOM 或 ES2020。lib 受限时，document 等全局可能未知。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "`declaration` 编译选项生成什么？",
    "options": [
      "每个文件的源映射",
      "JavaScript 包",
      "未使用声明的列表",
      "描述编译源公共类型的 .d.ts 文件"
    ],
    "correctIndex": 3,
    "explanation": "`declaration` 在 JavaScript 输出旁生成 .d.ts 文件，使用者无需实现即可获得类型信息。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "tsconfig"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "`emitDeclarationOnly` 要求什么、做什么？",
    "options": [
      "要求 declaration 且只写 .d.ts 文件、不生成 JavaScript",
      "要求 noEmit 且只写源映射",
      "无 declaration 也能用且只写 .js",
      "把声明生成到单个包文件"
    ],
    "correctIndex": 0,
    "explanation": "`emitDeclarationOnly` 只能在 declaration 启用时使用，并抑制 JavaScript 输出。之后由另一工具负责转译。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "启用声明生成时 `declarationMap` 增加什么？",
    "options": [
      "所有导出符号的索引",
      "从生成的声明映射回原始 TypeScript 源",
      "每个 .d.ts 文件的 JavaScript 副本",
      "实现的内联副本"
    ],
    "correctIndex": 1,
    "explanation": "`declarationMap` 生成 .d.ts.map 文件，使编辑器能从声明导航到原始源码而非生成文件。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "tsconfig"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "设 `composite` 为 true 要求什么？",
    "options": [
      "项目恰好只有一个源文件",
      "项目不能从其他项目导入",
      "所有文件必须包含在项目中且启用声明生成",
      "项目必须禁用增量构建"
    ],
    "correctIndex": 2,
    "explanation": "复合项目需要可发现的文件列表和声明输出，以便其他项目使用。TypeScript 对复合项目默认启用 declaration。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "tsconfig.json 中 `references` 数组列出什么？",
    "options": [
      "要安装的 npm 包",
      "从构建中排除的文件",
      "全局类型声明",
      "此项目依赖的其他项目"
    ],
    "correctIndex": 3,
    "explanation": "每个引用命名一个此项目可导入其输出的复合项目。构建工具用这些边排序构建顺序。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "对带项目引用的解决方案，`tsc --build` 做什么？",
    "options": [
      "按依赖顺序构建已过期的项目",
      "把每个文件编译两遍",
      "完全忽略项目引用",
      "仅对根项目做类型检查"
    ],
    "correctIndex": 0,
    "explanation": "构建模式遍历引用图，只重建输入或输出已过期的项目。它用构建信息文件跟踪最新状态。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "增量编译选项增加什么？",
    "options": [
      "自动代码格式化",
      "记录两次构建间程序状态的 .tsbuildinfo 文件",
      "打包输出文件",
      "并行类型检查线程"
    ],
    "correctIndex": 1,
    "explanation": "`incremental` 写出构建信息文件，后续构建可复用未更改文件的信息。复合项目自动启用它。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "TypeScript 监视模式做什么？",
    "options": [
      "监视 npm 注册表更新",
      "保存时重新格式化文件",
      "源文件更改时重建程序",
      "每次保存后运行生成的 JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "`--watch` 标志保持编译器运行，包含文件更改时重新编译。增量信息让重复构建更快。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "`asserts parameterName is Type` 返回类型做什么？",
    "options": [
      "返回可存储的布尔值",
      "仅严格模式抛错",
      "声明只能在过滤器中用的类型守卫",
      "成功调用后缩小调用者中被断言的表达式"
    ],
    "correctIndex": 3,
    "explanation": "断言函数运行时返回 void，但告诉控制流分析调用后断言条件成立。断言失败必须抛错。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "TypeScript 在调用处应用断言签名需要什么？",
    "options": [
      "调用目标必须有显式类型标注",
      "函数必须是 async",
      "实参必须是字面量",
      "文件必须是模块"
    ],
    "correctIndex": 0,
    "explanation": "断言调用要求调用目标中每个名称都用显式类型标注声明，否则 TypeScript 报告 TS2775。带 asserts 返回类型的普通函数声明满足此要求。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "哪个 TypeScript 版本让类型别名可直接引用自身？",
    "options": [
      "TypeScript 2.0",
      "TypeScript 5.0",
      "TypeScript 3.0",
      "TypeScript 3.7"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript 3.7 允许递归类型别名，使 JSON 树或链表等类型可引用自身。条件类型也可递归。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "如带 value 和下一节点或 null 的节点类型描述什么？",
    "options": [
      "无法编译的无效循环引用",
      "固定长度的数组",
      "递归结构，每节点可指向另一节点或 null",
      "仅 number 与 null 的联合"
    ],
    "correctIndex": 2,
    "explanation": "类型别名中的自引用合法，描述任意深度的链表数据。null 终止链。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "类表达式赋给变量时生成什么？",
    "options": [
      "单例实例",
      "普通对象字面量",
      "仅类型别名",
      "可用 new 调用的构造器函数值"
    ],
    "correctIndex": 3,
    "explanation": "类表达式求值为构造器本身，所以赋值得到可用 new 的值，其实例类型可用 InstanceType 引用。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "getter 和 setter 在类类型中如何呈现？",
    "options": [
      "名为 getX 和 setX 的方法",
      "单一属性，类型为 getter 返回类型，仅有 setter 时可写",
      "私有字段",
      "仅静态成员"
    ],
    "correctIndex": 1,
    "explanation": "访问器在类型系统中建模为属性。无 setter 的 getter 生成 readonly 属性。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "子类重写时可把 private 成员放宽为 public 吗？",
    "options": [
      "能，但需 override 关键字",
      "能，修饰符不影响可赋值性",
      "不能，派生类完全无法访问或重写 private 成员",
      "不能，但可重命名成员"
    ],
    "correctIndex": 2,
    "explanation": "private 成员局限于声明类，所以子类既看不见也不能重写它们。相比之下 protected 成员可在派生类中改成 public。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "同一作用域声明两个同名接口会发生什么？",
    "options": [
      "第二个声明是错误",
      "第一个声明被丢弃",
      "形成联合类型",
      "合并为结合各自成员的单个接口"
    ],
    "correctIndex": 3,
    "explanation": "接口声明会合并，适用于给全局接口等已有类型加成员。类型别名不能以同一方式合并。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "对象形状的类型别名与接口有何区别？",
    "options": [
      "接口不能被类实现",
      "类型别名可描述联合和原始类型，接口描述对象形状且可合并",
      "类型别名不能导出",
      "接口不能有可选成员"
    ],
    "correctIndex": 1,
    "explanation": "类型别名命名任意类型表达式，包括联合和元组；接口声明对象形状并参与声明合并。类可实现两者。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "interfaces"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "泛型类允许什么？",
    "options": [
      "仅存在一个实例",
      "方法总是返回 any",
      "实例创建时固定的类型参数",
      "继承多个类"
    ],
    "correctIndex": 2,
    "explanation": "类可声明用于字段和方法签名的类型参数。每次实例化提供各自的类型参数。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "classes"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "在这段代码中，是什么提供了上下文，使 event 无需参数标注就能获得类型？\n\n```\nconst handler: (event: \"click\") => void = (event) => {};\n```",
    "options": [
      "标识符 event 本身，因为名称暗示字面量类型",
      "返回类型 void，向后传播到参数",
      "handler 的标注类型，其参数类型是箭头函数的预期类型",
      "默认的 any 回退，随后在运行时收窄为 \"click\""
    ],
    "correctIndex": 2,
    "explanation": "handler 上的标注是预期（上下文）类型。TypeScript 将箭头函数与这个函数类型匹配，因此即使参数本身没有标注，event 也是 \"click\"。没有这个预期类型，参数就没有上下文类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "function-types"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "p.name 的推断类型是什么？\n\n```\nclass P {\n  constructor(public name: string) {}\n}\nconst p = new P(\"Ada\");\np.name;\n```",
    "options": [
      "string",
      "unknown",
      "any",
      "P"
    ],
    "correctIndex": 0,
    "explanation": "标 public 的构造器参数是参数属性，会创建并初始化 name 字段。读取得到 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nclass C {\n  readonly id = 1;\n}\nconst c = new C();\nc.id = 2;\n```",
    "options": [
      "能编译，id 改为 2",
      "记录警告但能编译",
      "编译错误，因为 id 是 readonly",
      "运行时抛 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "readonly 只允许在声明处或构造器初始化。通过实例赋值是编译错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nclass A {\n  private secret = 1;\n}\nconst a = new A();\na.secret;\n```",
    "options": [
      "返回 1",
      "返回 undefined",
      "编译错误，因为 secret 是 private 的",
      "运行时抛错"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript private 成员仅在声明类内部可访问，所以检查期间该属性访问被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "```\nlog() 返回什么？\nclass A {\n  protected value = 7;\n}\nclass B extends A {\n  log() { return this.value; }\n}\nconsole.log(new B().log());\n```",
    "options": [
      "undefined",
      "0",
      "编译错误，因为 value 是 protected",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "protected 成员在子类内部可见，B 可通过 this 读取 value。调用 log 打印 7。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nclass A {\n  #count = 3;\n  get() { return this.#count; }\n}\nnew A().get();\n```",
    "options": [
      "返回 3",
      "编译错误，因为类内不能读 #count",
      "返回 undefined",
      "抛错，因为私有字段需要构造器"
    ],
    "correctIndex": 0,
    "explanation": "JavaScript `#` 字段在类体任何地方可访问，包括方法。getter 返回 3。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "编译此文件时发生什么？\n\n```\nabstract class Shape {\n  abstract area(): number;\n}\nconst s = new Shape();\n```",
    "options": [
      "能编译，s.area() 返回 undefined",
      "编译错误，因为抽象类不能实例化",
      "能编译，因为 area 无函数体",
      "仅运行时抛错"
    ],
    "correctIndex": 1,
    "explanation": "对抽象类用 new 是编译错误。必须由具体子类实现 area 才能实例化。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nabstract class Base {\n  abstract run(): number;\n  log() { return this.run(); }\n}\nclass Impl extends Base {\n  run() { return 5; }\n}\nconsole.log(new Impl().log());\n```",
    "options": [
      "0",
      "undefined",
      "编译错误，因为 log 不能调用抽象方法",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "Impl 提供所需 run 实现，所以具体子类可实例化。log 调用 run 返回 5。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "这段代码记录什么？\n\n```\nfunction mark(target: Function) { console.log(\"decorated\"); }\n@mark\nclass A {}\nnew A();\n```",
    "options": [
      "decorated 两次",
      "什么都不记录",
      "类定义时记录一次 decorated",
      "new A() 运行时记录一次 decorated"
    ],
    "correctIndex": 2,
    "explanation": "类装饰器在类声明求值时应用一次，在任何实例构造之前。它不会在每次实例化时运行。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "哪个 tsconfig 更改使此片段能编译？\n\n```\nfunction sealed(target: Function) { return target; }\n@sealed\nclass A {}\n```",
    "options": [
      "设 declaration 为 true",
      "设 experimentalDecorators 为 true",
      "设 allowJs 为 true",
      "设 noEmit 为 true"
    ],
    "correctIndex": 1,
    "explanation": "旧版装饰器语法需要 experimentalDecorators 编译选项。没有它，TypeScript 报告此处装饰器无效。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "tsconfig"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "运行时 n 的值是什么？\n\n```\n// a.ts\nexport const n = 2;\n// b.ts\nimport { n } from \"./a\";\nconsole.log(n);\n```",
    "options": [
      "undefined",
      "2",
      "编译错误，因为 n 未导出",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "具名导入绑定到 a.ts 导出的值，所以日志打印 2。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "answer 的值是什么？\n\n```\n// a.ts\nexport default 42;\n// b.ts\nimport result from \"./a\";\nconst answer = result;\n```",
    "options": [
      "undefined",
      "42",
      "编译错误，因为默认导出需要花括号",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "默认导入可用任意本地名称，这里是 result。它绑定到 a.ts 导出的值 42。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "b.ts 中发生什么？\n\n```\n// a.ts\nexport const one = 1;\n// b.ts\nimport { two } from \"./a\";\nconsole.log(two);\n```",
    "options": [
      "打印 undefined",
      "打印 1",
      "编译错误，因为 two 未从 ./a 导出",
      "仅 allowJs 时能编译"
    ],
    "correctIndex": 2,
    "explanation": "具名导入必须匹配导出名称。a.ts 只导出 one，所以导入 two 是编译错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "value 的推断类型是什么？\n\n```\ndeclare module \"legacy\" {\n  export function run(): number;\n}\nimport { run } from \"legacy\";\nconst value = run();\n```",
    "options": [
      "any",
      "number",
      "unknown",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "环境模块声明赋予 run 以 number 返回类型，所以调用表达式推断为 number。该声明不生成实现。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "这个声明允许什么？\n\n```\ndeclare const VERSION: string;\nconsole.log(VERSION.toUpperCase());\n```",
    "options": [
      "声明假定运行时存在的全局 string 值",
      "在生成的 JavaScript 中创建字符串常量",
      "编译错误，因为 .ts 文件中不能用 declare",
      "把 VERSION 改为 number"
    ],
    "correctIndex": 0,
    "explanation": "`declare` 引入环境值：TypeScript 知其类型但不生成代码，假定运行时提供它。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "这打印什么？\n\n```\nnamespace Utils {\n  export const double = (n: number) => n * 2;\n}\nconsole.log(Utils.double(3));\n```",
    "options": [
      "3",
      "undefined",
      "编译错误，因为 double 未导出",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "double 从命名空间导出，因此可作为 Utils.double 访问。3 乘 2 打印 6。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nnamespace Utils {\n  const secret = 1;\n  export const get = () => secret;\n}\nUtils.secret;\n```",
    "options": [
      "返回 1",
      "返回 undefined",
      "编译错误，因为 secret 未从命名空间导出",
      "能编译，因为命名空间成员默认公开"
    ],
    "correctIndex": 2,
    "explanation": "未导出的命名空间成员对命名空间私有。从外部仅可见 get。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "`compilerOptions.strict` 为 true 时此处发生什么？\n\n```\nlet count: number = null;\nconsole.log(count);\n```",
    "options": [
      "能编译，因为 null 可赋给 number",
      "仅非严格模式能编译，strictNullChecks 下是错误",
      "运行时记录 null",
      "把 count 推断为 any"
    ],
    "correctIndex": 1,
    "explanation": "`strict` 开启 strictNullChecks，所以 null 不能赋给 number。声明需要 number | null 或非空值。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "tsconfig"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "子配置 extends 设 strict 为 true 的基配置时，此处发生什么？\n\n```\nfunction identity(x) {\n  return x;\n}\nidentity(1);\n```",
    "options": [
      "能编译，因为 strict 不影响参数",
      "报告 x 的隐式 any 错误",
      "把 x 推断为 number",
      "报告未使用变量错误"
    ],
    "correctIndex": 1,
    "explanation": "继承的 strict 启用 noImplicitAny，所以无可推断类型的参数会报错。加类型标注即可修复。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "strict-mode"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "启用 noImplicitAny 时哪一行是错误？\n\n```\nfunction first(x) {\n  return x[0];\n}\nfirst([1]);\n```",
    "options": [
      "第 1 行，因为 x 隐式为 any 类型",
      "第 2 行，因为不允许索引",
      "第 3 行，因为实参是数组",
      "无行错误；推断成功"
    ],
    "correctIndex": 0,
    "explanation": "没有标注或上下文类型，x 会是 any，这正是 noImplicitAny 禁止的。x 有类型后数组索引本身没问题。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "strict-mode"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "`target` 设为 ES5 时此行生成的 JavaScript 是什么？\n\n```\nconst answer: number = 42;\n```",
    "options": [
      "const answer = 42;",
      "var answer = 42;",
      "let answer = 42;",
      "var answer: number = 42;"
    ],
    "correctIndex": 1,
    "explanation": "ES5 输出把 const 声明降级为 var。与 target 无关，类型标注总被抹除。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "`noEmit` 为 true 时编译此文件发生什么？\n\n```\nexport const port = 8080;\n```",
    "options": [
      "不写 JavaScript 文件但检查类型",
      "写 JavaScript 文件且不检查类型",
      "删除该文件",
      "总是改写声明文件"
    ],
    "correctIndex": 0,
    "explanation": "`noEmit` 抑制输出同时保留类型检查。必须由另一工具处理转译。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "`lib` 只设 ES2020 时此处发生什么？\n\n```\nconst el = document.querySelector(\"p\");\n```",
    "options": [
      "能编译，因为 DOM 内建",
      "编译错误，因为 document 未在所选 lib 中声明",
      "返回 any",
      "为 document 生成运行时 import"
    ],
    "correctIndex": 1,
    "explanation": "`lib` 选项选择可用内建声明。没有 DOM 时，全局 document 对编译器未知。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "`declaration` 为 true 时生成哪个 .d.ts 函数体？\n\n```\nexport function greet(name: string): string {\n  return \"hi \" + name;\n}\n```",
    "options": [
      "export declare function greet(name: string): string;",
      "export function greet(name: string) { return string; }",
      "export const greet: (name: string) => void;",
      "declare const greet: any;"
    ],
    "correctIndex": 0,
    "explanation": "声明生成保留导出签名并移除实现函数体。标注的返回类型保留。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "`emitDeclarationOnly` 与 `declaration` 同为 true 时生成什么？\n\n```\nexport const n: number = 1;\n```",
    "options": [
      "仅 .js 文件",
      ".js 文件和 .d.ts 文件两者",
      "仅 .d.ts 文件",
      "仅源映射"
    ],
    "correctIndex": 2,
    "explanation": "`emitDeclarationOnly` 写声明文件并抑制 JavaScript 输出。它要求 declaration 启用。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "compiler-options"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "`composite` 为 true 时若文件不被 include 匹配可能出现什么错误？\n\n```\nexport const value = 1;\n```",
    "options": [
      "TS6307，文件未列在项目文件列表中",
      "TS2304，找不到名称 value",
      "TS2322，类型不匹配",
      "无错误；composite 忽略 include"
    ],
    "correctIndex": 0,
    "explanation": "复合项目要求每个源文件都列在项目文件列表中。未匹配文件以 TS6307 报告。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "tsconfig"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "根 tsconfig 引用 ./core 的复合项目时，`tsc --build` 做什么？\n\n```\nimport { helper } from \"./core\";\nhelper();\n```",
    "options": [
      "完全跳过被引用项目",
      "若 ./core 过期先构建它，再构建根项目",
      "先构建根项目并忽略 core",
      "把输出发布到 npm"
    ],
    "correctIndex": 1,
    "explanation": "构建模式遵守引用图，先构建依赖后构建依赖者。重建限于已过期的项目。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "`incremental` 为 true 时构建后会出现什么额外产物？\n\n```\nexport const ready = true;\n```",
    "options": [
      ".tsbuildinfo 文件",
      ".css 文件",
      "package-lock.json 文件",
      ".d.ts.map 文件"
    ],
    "correctIndex": 0,
    "explanation": "增量构建写出记录程序状态的 .tsbuildinfo 文件。后续构建用它跳过未更改工作。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "运行 `tsc --watch` 对此文件做什么？\n\n```\nexport const value = 1;\n```",
    "options": [
      "编译一次后退出",
      "value 或其他包含文件更改时重新编译",
      "启动 web 服务器",
      "仅格式化文件"
    ],
    "correctIndex": 1,
    "explanation": "监视模式保持编译器运行，包含文件更改后重建。与 incremental 结合时重复构建更快。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "compiler-options"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "最后一行 x 的类型是什么？\n\n```\nfunction assertString(v: unknown): asserts v is string {\n  if (typeof v !== \"string\") throw new Error(\"bad\");\n}\nlet x: unknown = \"ok\";\nassertString(x);\nx.toUpperCase();\n```",
    "options": [
      "unknown",
      "never",
      "any",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "断言签名在调用后把 x 缩小为 string，因为非字符串值已抛错。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "最后一行报告什么错误？\n\n```\nfunction assertString(v: unknown): asserts v is string {\n  if (typeof v !== \"string\") throw new Error(\"bad\");\n}\nconst check = assertString;\nlet value: unknown = \"ok\";\ncheck(value);\n```",
    "options": [
      "TS2775，调用目标需要显式类型标注",
      "TS2322，unknown 不能赋给 string",
      "TS2304，找不到名称 check",
      "无错误"
    ],
    "correctIndex": 0,
    "explanation": "断言调用要求调用目标每个名称都有显式类型标注。别名 check 的类型是推断的，所以报告 TS2775；标注别名可修复。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "first.value 的推断类型是什么？\n\n```\ntype Node = { value: number; next: Node | null };\nconst first: Node = { value: 1, next: { value: 2, next: null } };\nfirst.value;\n```",
    "options": [
      "number",
      "Node",
      "unknown",
      "number | null"
    ],
    "correctIndex": 0,
    "explanation": "Node 是合法递归别名，每个节点的 value 都声明为 number。读取 first.value 的类型因此是 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "哪个值满足 Json？\n\n```\ntype Json = string | number | boolean | null | Json[] | { [key: string]: Json };\n```",
    "options": [
      "{ a: [1, { b: true }] }",
      "new Date()",
      "{ a: () => 1 }",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "递归别名允许成员本身是 Json 值的数组和对象。函数、undefined 和类实例不属于此联合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "unions"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "tuple 的推断类型是什么？\n\n```\nconst tuple = [1, \"a\"];\n```",
    "options": [
      "number[]",
      "readonly [1, \"a\"]",
      "[number, string]",
      "(string | number)[]"
    ],
    "correctIndex": 3,
    "explanation": "无 as const 的数组字面量推断为元素类型联合的数组，而非元组。用 as const 得到字面量类型的只读元组。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "literals"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "最后一行 x 的类型是什么？\n\n```\nfunction f(x: string | number) {\n  if (typeof x === \"string\") return x.length;\n  return x;\n}\n```",
    "options": [
      "string | number",
      "string",
      "number",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "提前返回后控制流排除 string，只剩 number。最终表达式的类型因此是 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "K 的类型是什么？\n\n```\nconst config = { host: \"localhost\", port: 80 };\ntype K = keyof typeof config;\n```",
    "options": [
      "\"host\" | \"port\"",
      "string",
      "keyof any",
      "number"
    ],
    "correctIndex": 0,
    "explanation": "`typeof config` 给出对象类型，`keyof` 生成其字面量属性名的联合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "typeof"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "copy 的推断类型是什么？\n\n```\nconst original = { id: 1 };\nconst copy: typeof original = { id: 2 };\n```",
    "options": [
      "any",
      "{ id: 1 }",
      "{ id: number }",
      "object"
    ],
    "correctIndex": 2,
    "explanation": "const 对象属性推断为 number 而非字面量类型，所以 typeof original 是 { id: number }。给对象加 as const 可保留字面量。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "inference"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nconst settings = { port: 80, host: \"localhost\" } satisfies { port: number };\nsettings.port = \"80\";\n```",
    "options": [
      "能编译，因为 port 是 string",
      "编译错误，因为 port 推断为 number",
      "把 host 改为 number",
      "编译错误，因为 satisfies 禁止额外属性"
    ],
    "correctIndex": 1,
    "explanation": "`satisfies` 按目标类型检查对象同时保留精确推断类型。port 仍是 number，赋字符串是错误；额外属性允许。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Result 的类型是什么？\n\n```\ntype E<T> = T extends string ? \"yes\" : \"no\";\ntype Result = E<\"a\" | 1>;\n```",
    "options": [
      "\"yes\"",
      "\"no\"",
      "\"yes\" | \"no\"",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "被检查类型是裸类型参数，所以条件类型对联合分发。每个分支分别求值，结果取联合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Optional 的类型是什么？\n\n```\ntype Optional<T> = { [K in keyof T]?: T[K] };\ntype Optional = Optional<{ a: number; b: string }>;\n```",
    "options": [
      "{ a: number; b: string }",
      "{ a?: number; b?: string }",
      "{ a?: unknown; b?: unknown }",
      "Partial<never>"
    ],
    "correctIndex": 1,
    "explanation": "映射类型遍历 keyof T，问号使每个映射属性可选。属性类型取自 T[K]。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "keyof"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Picked 的类型是什么？\n\n```\ntype Picked = Pick<{ a: number; b: string; c: boolean }, \"a\" | \"c\">;\n```",
    "options": [
      "{ a: number; c: boolean }",
      "{ a: number; b: string }",
      "{ b: string }",
      "{ a?: number; c?: boolean }"
    ],
    "correctIndex": 0,
    "explanation": "Pick 从 T 的具名键构造新类型。选出的属性保留原类型和可选性。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "keyof"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "result 的推断类型是什么？\n\n```\nfunction identity<T>(value: T): T {\n  return value;\n}\nconst result = identity(\"hi\");\n```",
    "options": [
      "string",
      "\"hi\"",
      "unknown",
      "T"
    ],
    "correctIndex": 0,
    "explanation": "T 从实参推断，普通字符串字面量实参拓宽为 string。返回值的类型因此是 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\nfunction f(x: string): string;\nfunction f(x: number): number;\nfunction f(x: string | number) { return x; }\nf(true);\n```",
    "options": [
      "返回 true",
      "返回 undefined",
      "编译错误，因为没有重载接受 boolean",
      "能编译，因为实现接受任意值"
    ],
    "correctIndex": 2,
    "explanation": "调用者只看得到重载签名、看不到实现签名。boolean 不匹配任一重载，所以调用被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "y 的推断类型是什么？\n\n```\nfunction f(x: number, y?: number) {\n  return y;\n}\nconst y = f(1);\n```",
    "options": [
      "number",
      "number | undefined",
      "undefined",
      "any"
    ],
    "correctIndex": 1,
    "explanation": "可选参数在函数内部类型是 number | undefined，省略实参时调用可返回 undefined。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "total 的推断类型是什么？\n\n```\nfunction sum(...nums: number[]) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconst total = sum(1, 2, 3);\n```",
    "options": [
      "number",
      "number[]",
      "any",
      "void"
    ],
    "correctIndex": 0,
    "explanation": "剩余参数在函数内是数组，用数字初值 reduce 得到 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "inference"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nenum Color { Red, Green }\nconsole.log(Color.Green);\n```",
    "options": [
      "\"Green\"",
      "undefined",
      "0",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "数字枚举从零自增，Red 是 0、Green 是 1。运行时枚举对象存放数字值。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "dir 的类型是什么？\n\n```\nconst dir = \"left\" as const;\n```",
    "options": [
      "string",
      "\"left\"",
      "any",
      "String"
    ],
    "correctIndex": 1,
    "explanation": "const 断言保留字面量类型，不拓宽为 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "type-annotations"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "关于最后一行的 x，哪项正确？",
    "options": [
      "x 类型为 any",
      "x 类型为 never，其后代码不可达",
      "x 类型为 void",
      "编译错误，因为 never 不能返回"
    ],
    "correctIndex": 1,
    "explanation": "总是抛错的函数返回 never。调用它从不产生值，所以其后代码视为不可达。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "inference"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "返回表达式的推断类型是什么？\n\n```\nfunction f(value: unknown) {\n  if (typeof value === \"number\") {\n    return value.toFixed(2);\n  }\n}\n```",
    "options": [
      "unknown",
      "number",
      "any",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "typeof 守卫在分支内把 value 缩小为 number，toFixed 返回 string。隐式 else 路径返回 undefined。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "最后一行 shape 的类型是什么？\n\n```\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number };\nfunction f(shape: Shape) {\n  if (shape.kind === \"circle\") return shape.r;\n  return shape;\n}\n```",
    "options": [
      "Shape",
      "{ kind: \"square\"; s: number }",
      "never",
      "{ kind: \"circle\"; r: number }"
    ],
    "correctIndex": 1,
    "explanation": "对判别式缩小会在 false 分支移除 circle 变体，只剩 square 变体。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "narrowing"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "最后一行发生什么？\n\n```\ninterface Config {\n  readonly port: number;\n}\nconst c: Config = { port: 80 };\nc.port = 90;\n```",
    "options": [
      "能编译，port 改为 90",
      "运行时抛错",
      "返回 undefined",
      "编译错误，因为 port 是 readonly"
    ],
    "correctIndex": 3,
    "explanation": "readonly 接口属性可在初始化时设置，但之后不能再赋值。该赋值是编译错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "object-types"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "启用 strictNullChecks 时，空对象类型 {} 接受哪些值？",
    "options": [
      "除 null 和 undefined 外的任何值，包括数字和字符串",
      "只能是对象字面量创建的普通对象",
      "只能是类型恰好为 object 的值",
      "不接受任何值"
    ],
    "correctIndex": 0,
    "explanation": "启用 strictNullChecks 时，{} 不包含 null 和 undefined，但仍接受数字和字符串等原始类型。它很少是你想要表达普通对象形状的类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types",
      "any-unknown-never"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "下面哪一对列出了不属于 string、number 和 boolean 的两种原始类型？",
    "options": [
      "symbol 和 object",
      "bigint 和 symbol",
      "undefined 和 null",
      "never 和 void"
    ],
    "correctIndex": 1,
    "explanation": "bigint 和 symbol 都是 TypeScript 中的原始类型。object 是非原始类型，而 undefined、null、never 和 void 属于特殊的类型层构造，而不是普通的值类别。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "types"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "哪种声明中，字符串字面量会保持其字面量类型而不是加宽？",
    "options": [
      "用字符串初始化、之后重新赋值的 let 变量",
      "从混合字面量推断出的可变数组元素",
      "const 声明，或 as const 上下文中的值",
      "没有标注的函数参数"
    ],
    "correctIndex": 2,
    "explanation": "字面量加宽会把可变绑定中的 \"left\" 变为 string，但 const 声明和 as const 上下文会保留字面量类型。正是这种保留让后续代码能区分确切的值。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "inference"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "在 strictFunctionTypes 下，方法签名与函数类型属性有何不同？",
    "options": [
      "方法严格检查，函数属性双变检查",
      "两者都不检查参数类型",
      "函数属性在参数上是协变的",
      "方法参数双变检查，而函数类型属性逆变检查"
    ],
    "correctIndex": 3,
    "explanation": "strictFunctionTypes 让独立的函数类型在参数上逆变，但接口和类中声明的方法为了兼容性保持双变。因此，保存函数类型的属性比方法更严格。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "strict-mode"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "当一个类型参数从多个不相关的位置得到推断候选时，通常如何组合这些候选？",
    "options": [
      "TypeScript 取最先出现的候选",
      "TypeScript 推断出最佳共同超类型，通常是候选的联合",
      "TypeScript 总是报告推断错误",
      "TypeScript 静默回退到 any"
    ],
    "correctIndex": 1,
    "explanation": "多个推断位置都会贡献候选，TypeScript 会选择最佳共同类型，通常形成诸如 string | number 的联合。它不会只取第一个候选，也不会默认退到 any。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "generics"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "内置工具类型 NoInfer<T> 在推断位置上做什么？",
    "options": [
      "阻止整个函数的全部推断",
      "让该实参成为错误",
      "阻止从该位置推断，因此 T 改由其他位置推断",
      "把 T 加宽为 unknown"
    ],
    "correctIndex": 2,
    "explanation": "NoInfer<T> 把某个位置标记为不参与推断，编译器不会用该实参来决定 T。当某个值只有在 T 由另一个实参确定后才已知时，这很有用。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "对于两个对象类型 A 和 B，keyof (A | B) 是什么？",
    "options": [
      "A 的全部键加上 B 的全部键",
      "仅 A 或 B 的方法键",
      "只有字符串 \"a\" 和 \"b\"",
      "keyof A 与 keyof B 的交集，即两者的共同键"
    ],
    "correctIndex": 3,
    "explanation": "keyof 对联合的分发是对键集合求交集，因为联合的值只保证拥有每个成员都有的键。只在某个成员上出现的键并不保证存在。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "unions"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "映射类型内部的 as 子句控制什么？",
    "options": [
      "它重命名映射类型别名本身",
      "它改变每个属性的值类型",
      "它移除结果的全部修饰符",
      "它在属性创建前把每个键重映射到新的键类型"
    ],
    "correctIndex": 3,
    "explanation": "在诸如 { [K in keyof T as `get${Capitalize<K & string>}`]: T[K] } 的映射类型中，as 子句会变换每个键。右侧的值映射与得到的键集合是分开的。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "keyof"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "映射类型中的 -readonly 修饰符做什么？",
    "options": [
      "移除结果中每个属性的 readonly",
      "给每个属性添加 readonly 修饰符",
      "让每个属性变为可选",
      "删除值只读的属性"
    ],
    "correctIndex": 0,
    "explanation": "加前缀的修饰符增删特性：-readonly 移除 readonly，-? 移除可选性，+? 或 +readonly 添加它们。底层的值类型不变。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "条件类型如何写才不会对联合分发？",
    "options": [
      "在检查中添加 extends never",
      "把被检查的类型包进元组，如 [T] extends [string]",
      "对被检查的类型使用 keyof",
      "用 infer 写检查"
    ],
    "correctIndex": 1,
    "explanation": "裸类型参数被检查时就会分发。把它包进元组、写作 [T] extends [U]，会一次测试整个联合并阻止分发。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "在类型 T = U extends Array<infer E> ? E : never 中，当 U = string[] 时 E 捕获什么？",
    "options": [
      "整个数组类型 string[]",
      "索引类型 number",
      "元素类型 string",
      "长度类型"
    ],
    "correctIndex": 2,
    "explanation": "extends 模式中的 infer E 捕获数组类型匹配时填入该槽的值。对于 string[]，元素槽是 string，所以结果类型是 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "带 infer 的模板字面量类型能从字符串类型中捕获什么？",
    "options": [
      "只能捕获以数字开头的字符串",
      "模板表达式的运行时值",
      "只能捕获大写片段",
      "与可变部分匹配的子串，如 `${string}-${number}` 中的数字"
    ],
    "correctIndex": 3,
    "explanation": "条件模板字面量类型可以推断字符串字面量类型的组成部分，例如把 \"route-42\" 拆成前缀和数字样貌的后缀。推断完全发生在类型层面。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "conditional-types"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "关于字符串字面量联合，如 \"on\" | \"off\"，哪种说法正确？",
    "options": [
      "它恰好接受所列字符串并拒绝其他字符串",
      "它接受每个字符串值",
      "它只接受空字符串",
      "它与 boolean 类型完全相同"
    ],
    "correctIndex": 0,
    "explanation": "字面量联合是一个封闭集合：允许 \"on\" 和 \"off\"，而 \"maybe\" 即使是字符串也不可赋值。这种封闭性正是字面量联合适合表示标志和模式的原因。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "unions"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "字符串枚举在运行时存在什么反向映射？",
    "options": [
      "值到名称，每个成员都有",
      "名称到值，每个成员都有",
      "字符串枚举成员不生成反向映射",
      "成员映射到声明顺序的数字"
    ],
    "correctIndex": 2,
    "explanation": "数字枚举生成从值到名称的反向映射，但字符串枚举只生成名称到值的方向。代码不应依赖按值查找字符串枚举成员。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "用作类型的枚举成员与其底层原始类型相比有何不同？",
    "options": [
      "Enum.Linear 恰好就是 number 类型",
      "任何字符串都可赋给字符串枚举",
      "诸如 Direction.Up 的具体成员作为该成员的单例字面量式类型",
      "枚举成员类型在声明合并后消失"
    ],
    "correctIndex": 2,
    "explanation": "每个枚举成员都有独立的字面量式类型，因此 Direction.Up 比纯数字或字符串类型更窄。把原始数字或字符串赋给枚举类型一般会被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "启用 strictNullChecks 时，作为独立标注的 undefined 类型唯一的值是什么？",
    "options": [
      "任何假值",
      "null 以及 undefined",
      "空字符串",
      "只有 undefined 值"
    ],
    "correctIndex": 3,
    "explanation": "在 strictNullChecks 下，undefined 是只包含 undefined 的单位类型。这就是在读取时可选参数和可选属性的类型为何是 T | undefined。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "types"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "诸如 type Cfg = import(\"./config\").Config 的 import 类型查询表达什么？",
    "options": [
      "运行时导入 config 模块",
      "在不生成导入的情况下引用另一个模块导出的类型（仅类型）",
      "运行时创建的类型为 Config 的值",
      "磁盘上的声明文件"
    ],
    "correctIndex": 1,
    "explanation": "这里的 typeof 式 import 类型 import(\"./config\").Config，在类型位置命名另一个模块导出的类型。它不生成运行时导入，也不需要文件顶部的 import 语句。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "typeof",
      "modules"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "接口扩展对象类型时有什么限制？",
    "options": [
      "接口只能扩展类",
      "接口可以任意扩展函数类型",
      "它只能扩展成员静态已知的对象类型，不能扩展任意索引签名",
      "它不能扩展任何东西"
    ],
    "correctIndex": 2,
    "explanation": "接口继承要求成员静态已知，这样继承列表保持显式。扩展一个成员靠计算或只有索引签名形状的类型会以具体错误被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "object-types"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "带有调用签名加属性的混合函数对象类型描述什么？",
    "options": [
      "仅类构造函数",
      "带命名索引的元组",
      "带调用签名的枚举",
      "既可调用又携带属性的值，如带附加状态的函数"
    ],
    "correctIndex": 3,
    "explanation": "把调用签名与属性声明组合起来的类型，描述的是带有额外属性的函数对象。创建后再附加属性的真实函数正符合这种形状。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "function-types"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "在类方法中，返回多态 this 类型保证什么？",
    "options": [
      "结果的类型是该方法被调用时实际子类实例的类型",
      "结果总是基类类型",
      "结果是新的基类实例",
      "该方法变为静态"
    ],
    "correctIndex": 0,
    "explanation": "多态 this 追踪接收者类型，所以声明返回 this 的链式方法在整条链上保持子类类型。返回类名会把结果加宽到基类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "this-parameter"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "抽象构造签名用于什么？",
    "options": [
      "直接用 new 调用抽象类",
      "声明抽象方法的函数体",
      "让构造函数在运行时可调用",
      "约束泛型，要求子类必须可实例化，而约束本身不可实例化"
    ],
    "correctIndex": 3,
    "explanation": "抽象 new 签名描述一种构造器类型：真实子类提供它，但抽象侧不能自行调用。泛型用它来要求可构造的类，而无需具体的类。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "classes"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "noImplicitOverride 编译选项要求什么？",
    "options": [
      "每个方法都必须标记 override，即使没有基类",
      "覆盖基类成员的成员必须显式写出 override 修饰符",
      "任何子类都不得覆盖任何成员",
      "构造函数必须以无参数调用 super"
    ],
    "correctIndex": 1,
    "explanation": "启用 noImplicitOverride 时，未写 override 关键字地静默覆盖基类成员是错误。它让有意的覆盖显式可见，并能捕获签名意外漂移。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "classes",
      "compiler-options"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "为什么两个分别声明、带有私有成员的类在结构上不兼容？",
    "options": [
      "私有成员在兼容性检查中被抹除并忽略",
      "私有成员只需名称和类型相同",
      "protected 不重要，只计算 public 成员",
      "私有和受保护成员必须来自同一声明，两个类型才兼容"
    ],
    "correctIndex": 3,
    "explanation": "私有和受保护成员按标称方式起作用：兼容性要求它们来自同一声明。因此，两个各自带有私有字段的、长得一样的类彼此不可赋值。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "TypeScript 何时能通过存在 const 布尔变量中的别名条件进行缩小？",
    "options": [
      "对任何可变属性访问表达式",
      "仅当别名变量保存函数调用结果时",
      "当判别式是 const 对象的只读属性，或检查针对只读判别式时，此时别名保持有效",
      "从不，别名条件不受支持"
    ],
    "correctIndex": 2,
    "explanation": "别名条件缩小的前提是被检判别式在别名赋值与分支之间不能变化，检查器对只读判别式会验证这一点。可变属性可能变化，所以不施加缩小。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "discriminated-unions"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "哪些属性类型可以作为可判别联合的判别式？",
    "options": [
      "字面量类型，如字符串、数字、布尔或枚举字面量，以及唯一 symbol 类型",
      "任意对象类型",
      "另一个对象类型联合",
      "any 类型"
    ],
    "correctIndex": 0,
    "explanation": "判别式必须是字面量或唯一 symbol 属性，其值能唯一标识一个变体。普通 string 或对象类型属性无法锁定单一变体。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "literals"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "诸如 [...string[], number] 的可变元组类型描述什么？",
    "options": [
      "由恰好一个字符串后跟任意多个数字组成的元组",
      "由任意多个字符串后跟最后一个数字组成的元组",
      "必须至少包含一个数字且不含字符串的数组",
      "固定由一个字符串和一个数字组成的元组"
    ],
    "correctIndex": 1,
    "explanation": "在元组类型中展开 string[] 会让那一段可变，而尾部数字仍是固定单个的最后一个元素。结果接受 [\"a\", \"b\", 3] 但不接受 [1, \"a\"]。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "types"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "启用 exactOptionalPropertyTypes 时，对 { name?: string } 有何变化？",
    "options": [
      "显式赋 undefined 是允许的，表示属性存在",
      "可选属性在使用前必须总是已定义",
      "赋 { name: undefined } 是错误，除非属性类型本身包含 undefined",
      "可选属性变为必备"
    ],
    "correctIndex": 2,
    "explanation": "exactOptionalPropertyTypes 区分缺失属性与存在但值为 undefined 的属性。声明类型中没有 | undefined 时，即使属性是可选的，显式赋 undefined 也会被拒绝。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "optional-parameters"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "noUncheckedIndexedAccess 给诸如 dict[key] 和 arr[0] 的索引访问结果类型添加了什么？",
    "options": [
      "把结果变成 any",
      "从结果中移除 undefined",
      "给结果类型加上 undefined，因为键可能不存在",
      "让索引到处都是错误"
    ],
    "correctIndex": 2,
    "explanation": "启用 noUncheckedIndexedAccess 时，读取 dict[key] 得到的值类型与 undefined 的联合，就像在 strictNullChecks 下读取可选属性一样。代码必须先缩小，才能把值当作确定存在来使用。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "index-signatures"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Extract<T, U> 产生什么？",
    "options": [
      "T 中可赋给 U 的成员",
      "T 的每个成员加上 U 的每个成员",
      "仅 U 中不在 T 里的成员",
      "移除 null 和 undefined 后的 T"
    ],
    "correctIndex": 0,
    "explanation": "Extract 对 T 分发，保留每个可赋给 U 的成员，丢弃其余。它是 Exclude 的互补，后者保留不可赋的成员。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "NonNullable<T> 从 T 中移除什么？",
    "options": [
      "所有字符串字面量成员",
      "每个可选属性",
      "联合中的 null 和 undefined",
      "T 的函数成员"
    ],
    "correctIndex": 2,
    "explanation": "NonNullable<T> 的定义是排除 null 和 undefined，同时保留其他联合成员不变。类型为 string | null | undefined 的参数应用它后只剩 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "unions"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Awaited<T> 与单层 Promise 解包有何不同？",
    "options": [
      "只解包一次 Promise<Promise<number>>",
      "把任何带 then 方法的对象转成 unknown",
      "要求 T 是函数类型",
      "递归解包嵌套 Promise，直到剩下非 Promise 类型"
    ],
    "correctIndex": 3,
    "explanation": "Awaited<T> 在结果仍是类 Promise 类型时持续解包，因此 Awaited<Promise<Promise<number>>> 是 number。手工的 Promise<T> 模式只剥一层。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "对于函数类型 F，Parameters<F> 产生什么类型？",
    "options": [
      "F 参数类型的元组类型，按顺序排列",
      "F 的返回类型",
      "unknown 值数组",
      "F 的 this 参数类型"
    ],
    "correctIndex": 0,
    "explanation": "Parameters<F> 把参数列表提取为元组，因此 Parameters<(a: string, b: number) => void> 是 [string, number]。这个元组可复用来为转发到 F 的剩余参数定型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "function-types"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "对于类型 Greet = (name: string) => string，ReturnType<Greet> 是什么？",
    "options": [
      "string",
      "void",
      "[string]",
      "(name: string) => string"
    ],
    "correctIndex": 0,
    "explanation": "ReturnType<F> 从函数类型 F 读取返回标注。这里声明的返回类型是 string，所以 ReturnType<Greet> 解析为 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "function-types"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "诸如 x is T 的用户自定义谓词中，缩小后的类型必须满足什么？",
    "options": [
      "T 必须是子类型，或超类型关系任意，任何 T 都行",
      "为使谓词被接受，T 必须可赋给参数类型",
      "参数必须定型为 any，谓词才有效",
      "T 必须始终是字面量类型"
    ],
    "correctIndex": 1,
    "explanation": "TypeScript 检查谓词类型 T 是否可赋给声明的参数类型，因为类型守卫声称该值变为 T。声称一个无关的 T 是错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "为什么接口可以像 interface Tree { children: Tree[] } 那样在成员中引用自身而不触及别名递归限制？",
    "options": [
      "接口会被抹除，所以递归被忽略",
      "自引用只允许在枚举中",
      "接口和对象类型的成员惰性求值，因此递归引用推迟到使用时",
      "该引用在使用处被 any 替换"
    ],
    "correctIndex": 2,
    "explanation": "对象类型成员惰性检查，这正是直接递归的接口和别名得以工作的原因。检查器仅在真正需要具体成员时才跟随引用。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "recursive-types",
      "interfaces"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "模块文件中的 declare global 块做什么？",
    "options": [
      "让整个文件成为没有导入的脚本",
      "隐藏该文件的全部导出",
      "扩充全局声明，且只允许在模块文件中",
      "为该文件创建新的命名空间"
    ],
    "correctIndex": 2,
    "explanation": "模块中的 declare global 块为整个程序添加或覆盖全局声明。把它放在非模块脚本文件中是错误，因为没有模块作用域来承载这种扩充。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "模块中 export = 赋值有什么限制？",
    "options": [
      "它可以与命名导出任意组合",
      "它只能在 .d.ts 文件中用于类",
      "导出实体就是单个 module.exports 值，不能与其它导出形式混用",
      "它让模块成为命名空间"
    ],
    "correctIndex": 2,
    "explanation": "export = 模拟 CommonJS 的 module.exports = ...，即单个值。与其他导出声明混用是错误，导入它需要 import = require(\"./x\") 或 esModuleInterop。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules",
      "declaration-files"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "同一作用域中出现同名的函数声明与命名空间时会怎样？",
    "options": [
      "命名空间在运行时被删除",
      "所有情况下都是重复标识符错误",
      "函数获得命名空间成员作为导出属性，这是一种声明合并",
      "函数变为抽象"
    ],
    "correctIndex": 2,
    "explanation": "函数与命名空间可以合并：命名空间的导出成员挂到函数对象上。这是给可调用值附加辅助函数的经典模式。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "declaration-files"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "tsconfig.json 中的 paths 映射影响什么？",
    "options": [
      "编译后的输出文件夹布局",
      "只影响导入说明符的模块解析，不影响文件输出位置",
      "生成 JavaScript 文件的名称",
      "是否生成声明文件"
    ],
    "correctIndex": 1,
    "explanation": "paths 是解析期的别名：它告诉检查器 @app/util 在哪里解析，但生成的 import 说明符和输出位置不变。baseUrl 设定这些模式解析的起点。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "modules"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "skipLibCheck 在编译期做什么？",
    "options": [
      "跳过全部 .d.ts 库文件的检查，以速度换取不报告其错误",
      "完全跳过声明输出",
      "只跳过 node_modules 中 JavaScript 的检查",
      "跳过最后的输出步骤"
    ],
    "correctIndex": 0,
    "explanation": "skipLibCheck 阻止检查器对声明文件（包括第三方）做类型检查。你自己 .ts 文件中的错误仍会报告，但库类型中的问题不会被察觉。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "compiler-options",
      "build-tools"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "启用 strict 时，catch 子句变量默认得到什么类型？",
    "options": [
      "any",
      "unknown",
      "never",
      "string"
    ],
    "correctIndex": 1,
    "explanation": "useUnknownInCatchVariables 是 strict 的一部分，它把 catch 变量定型为 unknown 而非 any。在把捕获值当作具体类型使用前，代码必须用 instanceof 或 typeof 先缩小。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "compiler-options"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "tsc --build --force 与普通增量构建有何不同？",
    "options": [
      "它删除 tsconfig.json 文件",
      "无项目引用地构建",
      "强制完全重新构建被引用项目，忽略是否最新",
      "只输出声明文件"
    ],
    "correctIndex": 2,
    "explanation": "普通构建会跳过输入未变的项目。--force 丢弃这一最新检查，从头重建每个被引用项目。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "用带 .ts 扩展名的文件名导入时，allowImportingTsExtensions 必须伴随什么？",
    "options": [
      "experimentalDecorators 必须为 true",
      "composite 必须为 false",
      "moduleResolution 必须为 classic",
      "必须启用 noEmit 或 emitDeclarationOnly，因为该说明符无法在生成的 JavaScript 中改写"
    ],
    "correctIndex": 3,
    "explanation": "allowImportingTsExtensions 允许诸如 \"./util.ts\" 的导入，仅当输出中不期望可执行代码时才可，因为扩展名无法进入真实 JavaScript 导入。请与 noEmit 或 emitDeclarationOnly 搭配。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "tsconfig"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "确定赋值断言 let x!: string 告诉检查器什么？",
    "options": [
      "x 在使用前必然已赋值，抑制该声明的 strictPropertyInitialization 式确定赋值错误",
      "x 永远不能重新赋值",
      "x 的类型是 string | undefined",
      "x 是全局变量"
    ],
    "correctIndex": 0,
    "explanation": "声明位置的 ! 断言表示该变量在检查器能看到的任何读取之前已被赋值。它消除了检查器无法跟随的模式（如在回调内赋值）的确定赋值抱怨。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "type-annotations",
      "strict-mode"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "类成员上的 accessor 关键字改变了输出语义中的什么？",
    "options": [
      "它让成员在运行时私有化",
      "它声明一个自动访问器，其后备存储用 defineProperty 语义而非普通字段安装",
      "它禁止子类化该类",
      "它把成员变成静态方法"
    ],
    "correctIndex": 1,
    "explanation": "accessor 成员得到 per-instance 用 Object.defineProperty 式行为安装的隐藏后备存储，与普通字段和手写 getter/setter 都不同。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "在旧式 experimentalDecorators 模型下，类装饰器可以返回什么？",
    "options": [
      "只能返回描述类的字符串",
      "只能返回 undefined，其余被忽略",
      "替换构造器函数，之后作为类值使用",
      "解析为该类的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "旧式类装饰器接收构造器，可以返回新的构造器。若返回了，后续对类名的引用求值得到的便是该替换构造器。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "classes"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "多个重载签名都可能匹配一次调用时，TypeScript 选哪个？",
    "options": [
      "最后一个匹配的签名",
      "按声明顺序第一个匹配的签名",
      "参数最多的签名",
      "总是选实现签名"
    ],
    "correctIndex": 1,
    "explanation": "重载解析按书写顺序尝试签名，使用第一个接受该实参的签名。因此重载从最具体到最一般的排序很重要。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "诸如 (this: HTMLElement, e: Event) => void 的回调类型中的 this 参数，在调用处要求什么？",
    "options": [
      "回调必须是箭头函数",
      "不要求什么，this 参数纯粹是文档说明",
      "调用方必须以匹配的 this 值调用它，传入没有该上下文的普通函数是错误",
      "回调把 HTMLElement 当作第一个真实参数"
    ],
    "correctIndex": 2,
    "explanation": "this 参数是假的第一参数：它不作为实参传入，但检查器验证每次调用处的 this 值。API 用它来为以 .call(element) 调用的回调定型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "this-parameter"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "对两个函数类型求交集 F & G，在可调用性上产生什么？",
    "options": [
      "只能通过 F 调用的类型",
      "可以用任一签名调用、且必须满足两者的函数",
      "仅 G 的实现签名",
      "不可调用的对象"
    ],
    "correctIndex": 1,
    "explanation": "函数类型交集像重载集一样组合它们的调用签名。F & G 类型的值可用任一签名允许的方式调用，且必须可赋给两种视图。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "function-types"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "若 B 是 A 的子类型，联合 A | (A & B) 化简为什么，为什么？",
    "options": [
      "B",
      "never",
      "unknown",
      "A，因为每个 A & B 值已经是 A"
    ],
    "correctIndex": 3,
    "explanation": "既然 A & B 是 A 的子类型，把它加入与 A 的联合不会增加任何新东西。TypeScript 会规范化这种联合并显示结果为 A。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "intersections"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "结果类型是什么？\n\n```\ntype Renamed = {\n  [K in \"a\" | \"b\" as `x-${K}`]: number;\n};\n```",
    "options": [
      "{ \"x-a\": number; \"x-b\": number }",
      "{ a: number; b: number }",
      "{ \"x-a\" | \"x-b\": number }",
      "{ x: number }"
    ],
    "correctIndex": 0,
    "explanation": "as 子句把每个键 K 重映射为模板字面量类型 `x-${K}`，得到属性 \"x-a\" 和 \"x-b\"。值类型对两者都保持 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "template-literal-types"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "B 的推断类型是什么？\n\n```\ntype A = [string, number];\ntype B = [boolean, ...A];\n```",
    "options": [
      "[boolean, string, number][]",
      "[boolean, string, number]",
      "[string, number, boolean]",
      "boolean[]"
    ],
    "correctIndex": 1,
    "explanation": "在 B 内展开元组类型 A 会把其元素就地拼在布尔元素后。结果是固定元组 [boolean, string, number]。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "types"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "R 的类型是什么？\n\n```\ntype Wrap<T> = [T] extends [string] ? \"text\" : \"other\";\ntype R = Wrap<string | number>;\n```",
    "options": [
      "\"text\"",
      "\"text\" | \"other\"",
      "string | number",
      "\"other\""
    ],
    "correctIndex": 3,
    "explanation": "把 T 包进元组阻止了分发，所以整个联合 string | number 一次被测试。它不扩展 [string]，所以结果是 \"other\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "R 的推断类型是什么？\n\n```\ntype Ret<F> = F extends (...args: never[]) => infer R ? R : never;\ntype R = Ret<(a: number) => boolean>;\n```",
    "options": [
      "boolean",
      "number",
      "never",
      "(a: number) => boolean"
    ],
    "correctIndex": 0,
    "explanation": "infer R 槽匹配被测试函数类型的返回类型。对于 (a: number) => boolean，该槽是 boolean。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "E 的类型是什么？\n\n```\ntype E = Extract<\"a\" | 1 | \"b\", string>;\n```",
    "options": [
      "\"a\" | 1 | \"b\"",
      "\"a\" | \"b\"",
      "string",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "Extract 保留可赋给 string 的联合成员并丢弃其余。\"a\" 和 \"b\" 都保留，而数字成员 1 被移除。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "unions"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "N 的类型是什么？\n\n```\ntype N = NonNullable<string | null | undefined>;\n```",
    "options": [
      "string | null",
      "string | undefined",
      "unknown",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "NonNullable 从联合中去掉 null 和 undefined，只剩 string。这里联合的其他成员本就不在。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "any-unknown-never"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "A 的类型是什么？\n\n```\ntype A = Awaited<Promise<Promise<number>>>;\n```",
    "options": [
      "number",
      "Promise<number>",
      "Promise<Promise<number>>",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "Awaited 递归解包 Promise，剥掉两层 Promise 直到剩下非 Promise 类型。最后类型是 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "conditional-types"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "P 的类型是什么？\n\n```\ntype P = Parameters<(name: string, age: number) => void>;\n```",
    "options": [
      "string",
      "[string, number]",
      "void",
      "number[]"
    ],
    "correctIndex": 1,
    "explanation": "Parameters<F> 按顺序产生参数类型的元组。对这个函数类型，元组是 [string, number]，而 void 是其返回类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "function-types"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "K 的类型是什么？\n\n```\ntype K = keyof ({ a: number; b: string } | { a: number; c: boolean });\n```",
    "options": [
      "\"a\" | \"b\" | \"c\"",
      "\"b\" | \"c\"",
      "never",
      "\"a\""
    ],
    "correctIndex": 3,
    "explanation": "联合上的 keyof 对键集合求交集，只保留每个成员都保证有的键。两个成员都有 \"a\"，\"b\" 和 \"c\" 都不是共同的。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "unions"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "v 的推断类型是什么？\n\n```\nfunction get<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconst v = get({ x: 1 }, \"x\");\n```",
    "options": [
      "number",
      "unknown",
      "{ x: number }",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "K 被推断为字面量 \"x\"，所以索引访问 T[K] 解析为对象上属性 x 的类型，即 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "generic-constraints"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "启用 exactOptionalPropertyTypes 时，最后一行会发生什么？\n\n```\ntype Opt = { name?: string };\nconst o: Opt = { name: undefined };\n```",
    "options": [
      "编译通过，name 存在且值为 undefined",
      "编译错误，因为声明类型不包含 undefined",
      "编译通过，name 从对象中移除",
      "运行时抛错"
    ],
    "correctIndex": 1,
    "explanation": "exactOptionalPropertyTypes 把存在但值为 undefined 的属性与缺失属性区分对待。声明类型 string 不包含 undefined，所以该赋值被拒绝。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "optional-parameters"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "启用 noUncheckedIndexedAccess 时，v 的推断类型是什么？\n\n```\nconst arr: number[] = [1];\nconst v = arr[0];\n```",
    "options": [
      "number",
      "number | null",
      "any",
      "number | undefined"
    ],
    "correctIndex": 3,
    "explanation": "noUncheckedIndexedAccess 给索引访问结果加上 undefined，因为索引可能越界。所以即使该元素存在，v 也是 number | undefined。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "compiler-options",
      "index-signatures"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "此代码编译时会发生什么？\n\n```\nconst ro: readonly number[] = [1, 2];\nconst m: number[] = ro;\n```",
    "options": [
      "编译错误，因为只读数组不可赋给可变数组类型",
      "编译通过，m 与该数组共享",
      "编译通过，但 m 在运行时变为只读",
      "运行时抛 TypeError"
    ],
    "correctIndex": 0,
    "explanation": "可变性是单向的：可变数组可赋给只读数组，但只读数组不能赋到期望可变的地方。该赋值在编译期被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "types"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "此代码编译时会发生什么？\n\n```\nconst m: number[] = [1, 2];\nconst ro: readonly number[] = m;\nro.push(3);\n```",
    "options": [
      "编译通过，压入 3",
      "前两行编译通过，ro.push(3) 编译错误，因为只读数组没有 push",
      "ro 是副本，m 不受影响",
      "编译通过，运行时抛错"
    ],
    "correctIndex": 1,
    "explanation": "把可变数组赋给只读数组类型是允许的，且别名同一数组。但只读数组没有 push 方法，所以最后一行编译错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "object-types",
      "utility-types"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "if 分支内 s 的类型是什么？\n\n```\nfunction f(s: string | number) {\n  const isStr = typeof s === \"string\";\n  if (isStr) {\n    return s.toUpperCase();\n  }\n}\n```",
    "options": [
      "string | number",
      "unknown",
      "never",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript 能通过保存在 const 变量中的别名条件缩小，所以分支内 s 是 string 成员。因此允许调用 toUpperCase。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "n 的推断类型是什么？\n\n```\nlet x: string | number = \"a\";\nx = 42;\nconst n = x;\n```",
    "options": [
      "number",
      "string | number",
      "42",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "控制流分析按最近一次赋值缩小 x，所以 x = 42 后该变量类型为 number。声明的联合仍约束未来的赋值。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "inference"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "if 分支内 pet 的类型是什么？\n\n```\nclass Animal { name = \"\"; }\nclass Dog extends Animal { bark() { return \"woof\"; } }\nfunction f(pet: Animal) {\n  if (pet instanceof Dog) {\n    return pet.bark();\n  }\n}\n```",
    "options": [
      "Animal",
      "Dog",
      "Animal | Dog",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "instanceof 把声明的 Animal 参数在分支内缩小为 Dog 子类，此时可使用 bark。分支外类型仍是 Animal。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "if 分支内 v.x 的类型是什么？\n\n```\ntype A = { kind: \"a\"; x: number };\ntype B = { kind: \"b\" };\nfunction f(v: A | B) {\n  if (\"x\" in v) {\n    return v.x;\n  }\n}\n```",
    "options": [
      "number | undefined",
      "unknown",
      "never",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "in 运算符把联合缩小到声明了 x 的成员，此分支只剩 A。因此读取 v.x 的类型是 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "type-guards"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "此代码打印什么？\n\n```\nenum Dir { Up = \"up\" }\nconst lookup = Dir as unknown as Record<string, string>;\nconsole.log(lookup[\"up\"]);\n```",
    "options": [
      "\"Up\"",
      "\"up\"",
      "undefined",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "字符串枚举只输出名称到值的映射，没有反向映射。用值 \"up\" 作键查找不到任何东西，结果是 undefined。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "literals"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "d 的推断类型是什么？\n\n```\nenum Direction { Up, Down }\nconst d = Direction.Up;\n```",
    "options": [
      "Direction",
      "Direction.Up",
      "number",
      "string"
    ],
    "correctIndex": 1,
    "explanation": "用具体枚举成员初始化的 const 保持该成员类型 Direction.Up，而不是加宽到整个枚举。let 声明则会加宽到 Direction。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "inference"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "此代码编译时会发生什么？\n\n```\nfunction create<T>(id: T, fallback: NoInfer<T>) {\n  return fallback;\n}\ncreate(1, \"x\");\n```",
    "options": [
      "编译通过，返回 \"x\"",
      "编译通过，T 推断为 string | number",
      "编译通过，T 从第二个实参推断",
      "编译错误，因为 fallback 必须匹配第一个实参推断出的 T"
    ],
    "correctIndex": 3,
    "explanation": "NoInfer 阻止第二个实参影响 T，T 由第一个实参定为 number。随后字符串 \"x\" 无法通过对 NoInfer<number> 的类型检查。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "inference"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "P 的类型是什么？\n\n```\ntype Parse<S> = S extends `${infer A}-${infer B}` ? [A, B] : never;\ntype P = Parse<\"a-1\">;\n```",
    "options": [
      "[\"a\", \"1\"]",
      "[string, string]",
      "[\"a-1\"]",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "模板字面量模式在连字符处拆开 \"a-1\"，把 \"a\" 捕获到 A、\"1\" 捕获到 B。两个捕获都保持源字符串类型的字面量类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "conditional-types"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "V 的类型是什么？\n\n```\ntype Props = { a: { b: number } };\ntype V = Props[\"a\"][\"b\"];\n```",
    "options": [
      "{ b: number }",
      "number",
      "\"b\"",
      "Props"
    ],
    "correctIndex": 1,
    "explanation": "索引访问类型可链式使用：Props[\"a\"] 是 { b: number }，再用 \"b\" 索引它得到 number。这就是从对象类型读出嵌套属性类型的方法。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "object-types",
      "keyof"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "启用 strictPropertyInitialization 时，此类编译时会发生什么？\n\n```\nclass C {\n  x!: string;\n  get() { return this.x.length; }\n}\n```",
    "options": [
      "仍是错误，因为 strict 模式禁止 !",
      "编译通过，但 x 在运行时出错",
      "需要改用构造器参数",
      "编译通过，因为确定赋值断言承诺 x 将在使用前赋值"
    ],
    "correctIndex": 3,
    "explanation": "x!: string 中的 ! 断言确定赋值，满足检查器无法追踪的模式下的 strictPropertyInitialization。没有它该声明就是错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "strict-mode"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "最后一行会发生什么？\n\n```\nclass A {\n  #n = 1;\n}\nconst a = new A();\nconsole.log(a.#n);\n```",
    "options": [
      "打印 1",
      "打印 undefined",
      "编译错误，因为 #n 只能在类体内引用",
      "编译通过，像 TypeScript private 那样绕过隐私"
    ],
    "correctIndex": 2,
    "explanation": "JavaScript 的 # 字段在语法上限定于类体，不像 TypeScript private 只是检查器规则。在类外引用 a.#n 甚至无法解析为字段访问。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "r 的推断类型是什么？\n\n```\ntype F = ((a: string) => string) & ((a: number) => number);\ndeclare const f: F;\nconst r = f(1);\n```",
    "options": [
      "number",
      "string",
      "string | number",
      "void"
    ],
    "correctIndex": 0,
    "explanation": "函数类型求交集把调用签名合并为重载集。用数字调用选数字签名，所以 r 类型为 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "function-types"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "E 的类型是什么？\n\n```\nconst arr = [1, 2] satisfies number[];\ntype E = (typeof arr)[number];\n```",
    "options": [
      "1 | 2",
      "number",
      "number[]",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "satisfies 对照 number[] 检查数组但不改变其推断类型，后者已加宽为 number[]。用 number 索引它因此得 number，而非字面量元素类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Full 的类型是什么？\n\n```\ntype Full<T> = { [K in keyof T]-?: T[K] };\ntype Full = Full<{ a?: string; b?: number }>;\nconst v: Full = { a: \"x\" };\n```",
    "options": [
      "{ a?: string; b?: number }",
      "{ a: string }",
      "{ readonly a: string; readonly b: number }",
      "{ a: string; b: number }"
    ],
    "correctIndex": 3,
    "explanation": "-? 修饰符移除每个映射属性的可选性。于是最后一行在真实代码中是错误，因为 b 必备——这正是该映射类型的目的。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "最后一行会发生什么？\n\n```\ntype Locked<T> = { readonly [K in keyof T]: T[K] };\ntype L = Locked<{ a: number }>;\nconst m: L = { a: 1 };\nm.a = 2;\n```",
    "options": [
      "编译错误，因为 L 中 a 是只读的",
      "编译通过，把 a 改为 2",
      "运行时抛错",
      "编译通过，因为 readonly 只适用于数组"
    ],
    "correctIndex": 0,
    "explanation": "映射类型的 readonly 修饰符让结果每个属性都只读。因此初始化后重新赋值 m.a 是编译错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "R 的类型是什么？\n\n```\ntype ToArr<T> = T extends string ? T[] : never;\ntype R = ToArr<string | number>;\n```",
    "options": [
      "string[] | number[]",
      "string[]",
      "never",
      "(string | number)[]"
    ],
    "correctIndex": 1,
    "explanation": "条件类型对联合分发，因为 T 是裸参数：string 得 string[]，number 得 never，联合结果去掉 never。结果是 string[]。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "unions"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "V 的类型是什么？\n\n```\ntype Prop<T> = T extends { value: infer V } ? V : never;\ntype V = Prop<{ value: boolean }>;\n```",
    "options": [
      "{ value: boolean }",
      "never",
      "unknown",
      "boolean"
    ],
    "correctIndex": 3,
    "explanation": "该模式匹配带 value 属性的对象，并把 V 推断为该属性类型。对于 { value: boolean }，捕获到的类型是 boolean。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "L 的类型是什么？\n\n```\ntype L = Lowercase<\"ON\" | \"Off\">;\n```",
    "options": [
      "\"on\" | \"off\"",
      "\"ON\" | \"Off\"",
      "string",
      "\"on\""
    ],
    "correctIndex": 0,
    "explanation": "Lowercase 是对联合分发的内在字符串处理类型，逐一作用于每个成员。两个字面量都转小写，得到 \"on\" | \"off\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "unions"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "B 的类型是什么？\n\n```\ntype Box<T = number> = { v: T };\ntype B = Box;\n```",
    "options": [
      "{ v: unknown }",
      "{ v: number }",
      "{ v: string }",
      "Box<number> 是错误：缺少参数"
    ],
    "correctIndex": 1,
    "explanation": "泛型类型别名不带参数使用时，未填充参数用其默认值。因此 Box 即 Box<number>，是带数字 v 属性的对象。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "type-aliases"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "R 的类型是什么？\n\n```\nfunction id(n: number) {\n  return n;\n}\ntype R = ReturnType<typeof id>;\n```",
    "options": [
      "typeof id",
      "(n: number) => number",
      "unknown",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "typeof id 读取函数类型，ReturnType 提取其返回标注，此处推断的返回类型是 number。参数类型 number 不属于结果。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "typeof"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "I 的类型是什么？\n\n```\nclass Widget {\n  name = \"\";\n}\ntype I = InstanceType<typeof Widget>;\n```",
    "options": [
      "Widget",
      "typeof Widget",
      "never",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "InstanceType<F> 接收构造器类型并产生其实例类型。作用于 typeof Widget 时解析为 Widget 本身。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "classes"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "made 的推断类型是什么？\n\n```\nclass Animal { name = \"\"; }\nclass Dog extends Animal { bark() { return \"woof\"; } }\nfunction make<T extends abstract new () => Animal>(ctor: T): InstanceType<T> {\n  return new ctor();\n}\nconst made = make(Dog);\n```",
    "options": [
      "Animal",
      "Dog",
      "typeof Dog",
      "abstract new () => Animal"
    ],
    "correctIndex": 1,
    "explanation": "抽象构造签名要求构造器产生 Animal，InstanceType<T> 解析为实际实参的实例类型。传入 Dog 因此得到 Dog。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "abstract-classes",
      "utility-types"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "最后一行会发生什么？\n\n```\nclass A { private x = 1; }\nclass B { private x = 1; }\nconst a: A = new B();\n```",
    "options": [
      "编译通过，因为形状匹配",
      "编译通过，但 x 不可访问",
      "运行时抛错",
      "编译错误，因为私有成员必须来自同一声明"
    ],
    "correctIndex": 3,
    "explanation": "私有成员让类型在兼容性上标称化：B 的 private x 来自不同声明，所以 B 不可赋给 A，尽管形状看起来一样。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "在 strict 模式下编译此代码，内部会发生什么？\n\n```\nclass A { protected x = 1; }\nclass B extends A {\n  read(other: A) { return other.x; }\n}\n```",
    "options": [
      "编译错误，因为子类中通过基类引用访问 protected 不允许",
      "编译通过，返回 1",
      "仅当 other 定型为 any 才编译通过",
      "调用 read 时运行时抛错"
    ],
    "correctIndex": 0,
    "explanation": "子类只能通过定型为自身或其子类的引用访问 protected 成员。other 定型为基类 A 时读取 other.x 被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "启用 noImplicitOverride 时，编译此代码会发生什么？\n\n```\nclass A { run() { return 1; } }\nclass B extends A {\n  run() { return 2; }\n}\n```",
    "options": [
      "正常编译",
      "编译错误，直到 run 标记 override 修饰符",
      "让 run 变为私有",
      "实例化 B 时抛错"
    ],
    "correctIndex": 1,
    "explanation": "noImplicitOverride 要求覆盖基类成员的成员带 override 关键字。没有它，即使签名匹配，覆盖方法也会被报告为错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "compiler-options"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "此代码打印什么？\n\n```\nclass C {\n  accessor count = 5;\n}\nconsole.log(new C().count);\n```",
    "options": [
      "undefined",
      "函数",
      "运行时错误",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "accessor 成员像字段一样由初始化器初始化，用 defineProperty 语义安装。读取实例的 count 得到已初始化的值 5。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "此代码打印什么？\n\n```\nconst C = class {\n  greet() { return \"hi\"; }\n};\nconsole.log(new C().greet());\n```",
    "options": [
      "undefined",
      "编译错误，因为类表达式需要名称",
      "\"hi\"",
      "运行时 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "类表达式求值出绑定到 C 的构造器值，和声明完全一样。实例化并调用 greet 打印 \"hi\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "object-types"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "此声明允许什么？\n\n```\ndeclare global {\n  interface Window {\n    version: string;\n  }\n}\nconst v: string = window.version;\n```",
    "options": [
      "不允许，模块中 declare global 非法",
      "创建名为 version 的局部变量",
      "扩充全局 Window 接口，使 window.version 是已知字符串属性",
      "声明名为 global 的模块"
    ],
    "correctIndex": 2,
    "explanation": "在模块文件中，declare global 在全程序范围内扩充全局声明。此块之后，检查器知道 Window 有 version: string 属性。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "此代码打印什么？\n\n```\nfunction greet() { return \"hi\"; }\nnamespace greet {\n  export const lang = \"en\";\n}\nconsole.log(greet.lang);\n```",
    "options": [
      "\"en\"",
      "undefined",
      "编译错误，因为函数与命名空间不能同名",
      "\"hi\""
    ],
    "correctIndex": 0,
    "explanation": "命名空间可与同名函数合并，把其导出成员附加为函数对象的属性。因此 greet.lang 读到 \"en\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "function-types"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "tsconfig.json 中 baseUrl 为 \".\" 且 paths 为 { \"@lib/*\": [\"src/*\"] } 时，此导入解析到哪里？\n\n```\nimport { util } from \"@lib/util\";\n```",
    "options": [
      "node_modules/@lib/util",
      "当前文件夹根目录",
      "相对于 baseUrl 的 src/util",
      "无法解析，因为 paths 需要绝对 URL"
    ],
    "correctIndex": 2,
    "explanation": "模式 @lib/* 匹配 @lib/util，并把捕获部分代入 src/*，得 src/util。paths 只影响解析，不影响生成的说明符。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "modules"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "skipLibCheck 为 true 时，第三方 .d.ts 文件含类型错误但你的代码通过类型检查，会发生什么？\n\n```\n// tsconfig: { \"compilerOptions\": { \"skipLibCheck\": true } }\nimport { run } from \"legacy-lib\";\nrun();\n```",
    "options": [
      "构建总是因库错误失败",
      "该错误只在运行时报告",
      "仍然不输出，因为 tsc 停了",
      "构建成功，因为声明文件不做类型检查"
    ],
    "correctIndex": 3,
    "explanation": "skipLibCheck 把 .d.ts 文件排除在检查之外，所以库声明内部的错误被忽略。你自己的 .ts 文件仍被完整检查。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "declaration-files"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "启用 strict 时，编译此代码会发生什么？\n\n```\ntry {\n  throw \"boom\";\n} catch (e) {\n  e.toUpperCase();\n}\n```",
    "options": [
      "编译通过，对字符串调用 toUpperCase",
      "编译通过，因为 catch 变量是 any",
      "编译错误，因为 e 是 unknown，未缩小前没有方法",
      "改为运行时抛错"
    ],
    "correctIndex": 2,
    "explanation": "在 strict 下 catch 变量是 unknown（useUnknownInCatchVariables），不是 any。调用方法前必须先缩小，例如 typeof e === \"string\"。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "narrowing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "KEY 声明给 symbol 值什么类型？\n\n```\ndeclare const KEY: unique symbol;\ntype Dict = { [KEY]: string };\n```",
    "options": [
      "symbol",
      "string",
      "unique symbol",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "以 unique symbol 类型声明的 const 具有该唯一 symbol 类型，可用作类型中的计算属性键。普通 symbol 类型太宽泛，无法键定具体对象类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "types",
      "literals"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "v 的推断类型是什么？\n\n```\ntype Cb = () => void;\nconst cb: Cb = () => 42;\nconst v = cb();\n```",
    "options": [
      "42",
      "void",
      "number",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "回调类型声明 void 返回，所以返回 42 的函数被接受，其返回值在类型层被丢弃。因此 v 类型为 void。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "function-types"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "C[\"x\"] 的类型是什么？\n\n```\ntype A = { x: string };\ntype B = { x: \"on\" };\ntype C = A & B;\n```",
    "options": [
      "string",
      "never",
      "string | \"on\"",
      "\"on\""
    ],
    "correctIndex": 3,
    "explanation": "对两个声明求交集会对其 x 属性求交集：string & \"on\" 化简为字面量类型 \"on\"。只有该值满足两侧。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "literals"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "最后一行会发生什么？\n\n```\nconst pair = [\"a\", 1] as const;\npair[0] = \"b\";\n```",
    "options": [
      "编译通过，改变元素",
      "运行时抛错",
      "编译错误，因为 as const 让元组只读",
      "编译通过，因为数组可变"
    ],
    "correctIndex": 2,
    "explanation": "as const 让数组成为只读元组，元素为字面量。之后给 pair[0] 赋值是编译错误，不像可变加宽数组那样。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "types"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "为什么当导出的函数返回未导出类的实例时，声明输出可能因私有名称错误失败？",
    "options": [
      "声明文件根本不能包含类类型",
      "生成的 .d.ts 需要命名未导出的类型，检查器因此报告该名称私有、不可引用",
      "类必须始终是抽象的才能输出",
      "返回类型从不写进声明文件"
    ],
    "correctIndex": 1,
    "explanation": ".d.ts 文件只能引用其导出或导入的名称。当公共签名提到未导出的类时，声明输出无法为它写出有效名称，于是报告私有名称错误。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "classes"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "启用 stripInternal 时，声明输出对带 JSDoc @internal 标签的声明做什么？",
    "options": [
      "把这些声明从生成的 .d.ts 文件中省略",
      "让它们在运行时私有化",
      "删除源文件",
      "在输出中重命名它们"
    ],
    "correctIndex": 0,
    "explanation": "启用 stripInternal 后，标了 @internal 的成员和声明不进入生成的声明文件。它们在 JavaScript 输出和源码中仍存在，只是不在公共类型中。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "declaration-files"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "为什么断言函数必须用简单标识符参数，而不能用解构模式？",
    "options": [
      "模式检查总是更慢",
      "断言函数总共只能有一个参数",
      "所有函数签名都禁止解构",
      "缩小需要命名的引用来施加断言，解构模式并不提供这种引用"
    ],
    "correctIndex": 3,
    "explanation": "断言签名断言关于某个具体引用的事情，例如 asserts value is string。解构参数没有单一引用可缩小，所以断言函数要求普通标识符。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "诸如深度受限的树遍历类型这类有意终止的递归条件类型，通常如何防止无限实例化？",
    "options": [
      "让每一层都使用 any",
      "携带深度计数器，通常是每一层多一个元素的元组，达到上限时停止",
      "禁用结构类型",
      "把整体类型包进 unknown"
    ],
    "correctIndex": 1,
    "explanation": "映射嵌套结构的递归条件类型携带计数元组，每层展开一个元素。元组达到所选长度时，条件返回基例而不再递归。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "conditional-types"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "给变量加标注与用 as 断言其类型，关键区别是什么？",
    "options": [
      "效果完全相同",
      "标注会对照初始值检查，而 as 断言让检查器信任程序员、不做这种检查",
      "as 断言生成运行时转换代码",
      "标注只能用于函数参数"
    ],
    "correctIndex": 1,
    "explanation": "标注声明预期类型，初始值必须可赋给它，不匹配就是错误。as 断言以命令方式绕过该检查，这正是它能藏住真实 bug 的原因。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "types"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "同一作用域中两次声明同名类型别名会怎样？",
    "options": [
      "两个别名像接口一样合并",
      "后一个别名静默胜出",
      "重复标识符错误，不像接口可以合并",
      "两个别名都变成 any"
    ],
    "correctIndex": 2,
    "explanation": "类型别名不能声明合并：同名第二个别名是错误。接口才是设计来在同作用域多个声明间合并的构造。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "interfaces"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "重载函数的哪些签名对调用方可见？",
    "options": [
      "仅实现签名",
      "重载签名，而实现签名本身不能从外部调用",
      "包括实现在内的全部签名",
      "都不可见，完全被抹除"
    ],
    "correctIndex": 1,
    "explanation": "调用方只看到声明的重载签名；实现签名纯粹用来描述函数体。用只匹配实现签名的实参调用是错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "在返回位置，用 satisfies 检查的表达式保持什么类型？",
    "options": [
      "它对照检查的约束类型",
      "unknown",
      "never",
      "其自身窄推断类型，约束仅用于检查"
    ],
    "correctIndex": 3,
    "explanation": "satisfies 对照约束验证表达式，但无论出现在哪里都不改变其类型。因此返回的对象字面量在推断返回类型中保持字面量类型的属性。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "emitDecoratorMetadata 给被装饰类成员的生成 JavaScript 添加什么？",
    "options": [
      "装饰器实参的运行时验证",
      "描述反射类型的 design:type 元数据，可用时通过 Reflect.metadata 存储",
      "每个装饰器一个单独的 .d.ts 文件",
      "自动依赖注入容器"
    ],
    "correctIndex": 1,
    "explanation": "启用 emitDecoratorMetadata 后，编译器从被装饰成员的类型标注生成 __metadata(\"design:type\", ...) 调用。框架通过 Reflect.metadata 填充读取这些元数据。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "declaration-emit"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "tsc --build 处理项目引用时，项目按什么顺序构建？",
    "options": [
      "按依赖顺序，即被引用项目先于引用它们的项目构建",
      "按文件夹名首字母顺序",
      "按逆依赖顺序",
      "所有项目完全并行、无顺序"
    ],
    "correctIndex": 0,
    "explanation": "项目引用构成有向图，构建按拓扑顺序遍历，先构建依赖。引用项目随后就能消费依赖刚构建好的声明。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "为什么 Handler = () => Handler 这类引用自身的类型别名被接受？",
    "options": [
      "自引用别名被 any 替换",
      "该别名仅在成员实际被访问时才检查，推迟递归引用",
      "仅命名空间内被接受",
      "函数类型免于一切检查"
    ],
    "correctIndex": 1,
    "explanation": "成员与返回位置的引用惰性求值，所以递归别名在声明时不需要无限展开。仅当具体使用要求时，检查器才跟随引用。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "type-aliases"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "let arr = [] 然后 arr.push(1)，之后在 .ts 文件中 arr.push(\"two\")，类型如何演化？",
    "options": [
      "从一开始就是 never[]",
      "始终是 any[]，不检查",
      "仅第一次 push 后是 string[]",
      "演化数组类型随每次 push 加宽，最终为 (string | number)[]，后续错误使用会报错"
    ],
    "correctIndex": 3,
    "explanation": "可变绑定中的空数组字面量得到演化类型：push 使其加宽，赋值点按演化的元素类型检查。这正是 push 无关值仍报错的原因。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "type-annotations"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "接口中写作 new (x: number): Foo 的构造签名描述什么？",
    "options": [
      "构造器函数类型，其 new 调用产生 Foo 实例",
      "必须名为 new 的方法",
      "静态属性",
      "返回 Foo 的实例方法"
    ],
    "correctIndex": 0,
    "explanation": "构造签名为构造器值的 new 调用行为定型。接口和类型别名用它抽象地描述工厂与类构造器。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "classes"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "诸如 [x: number, y: number] 的元组类型标签对可赋值性有什么影响？",
    "options": [
      "带标签元组只接受带那些键的对象",
      "标签只是给编辑器和错误信息的文档，不影响可赋值性",
      "标签让元组元素变为可选",
      "标签变为运行时属性名"
    ],
    "correctIndex": 1,
    "explanation": "元组标签为可读性、智能提示和更清晰的错误命名位置。类型层面 [x: number, y: number] 与 [number, number] 是同一元组。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "type-aliases",
      "types"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "对于函数 f(x?: string)，在没有 exactOptionalPropertyTypes 时哪些调用有效？",
    "options": [
      "仅 f()",
      "f(null)",
      "f(0)",
      "f() 和 f(undefined) 都可以"
    ],
    "correctIndex": 3,
    "explanation": "可选参数在函数内类型是 string | undefined。因此省略实参和显式传 undefined 都被接受。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "剩余参数可以出现在参数列表最后一个位置以外吗？",
    "options": [
      "可以，若定型为元组",
      "不可以，剩余参数必须是最后一个参数",
      "仅重载签名中可以",
      "可以，若带默认值"
    ],
    "correctIndex": 1,
    "explanation": "和 JavaScript 一样，剩余参数收集全部剩余实参，其后任何东西都不可能收到值。TypeScript 强制它是最后一个参数。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Array.prototype.forEach 的 thisArg 实参做什么？",
    "options": [
      "它成为回调的第一个实参",
      "检查器忽略它",
      "它为非箭头回调提供看到的 this 值，通过回调 this 参数定型",
      "它设置数组长度"
    ],
    "correctIndex": 2,
    "explanation": "forEach 把 thisArg 作为 this 传给普通函数回调，库类型用回调签名中的 this 参数捕获这一点。箭头函数保持词法 this，所以忽略它。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "callbacks",
      "this-parameter"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "对象类型的索引签名可以使用哪些键类型？",
    "options": [
      "string、number 或 symbol，各自用自己的索引签名声明",
      "仅字符串键",
      "接口中仅数字键",
      "任意对象类型作键"
    ],
    "correctIndex": 0,
    "explanation": "索引签名接受 string、number 和 symbol 键类型，不同种类可以共存。属性必须符合其键种类的签名。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "为什么启用 isolatedModules 时 const 枚举是错误？",
    "options": [
      "const 枚举占用更多内存",
      "模块中普遍禁用枚举",
      "单文件隔离转译无法内联其他文件的 const 枚举值，因此该组合被拒绝",
      "const 枚举需要声明输出"
    ],
    "correctIndex": 2,
    "explanation": "const 枚举没有运行时对象；其使用在编译期被内联。isolatedModules 下一次处理一个文件的转译器缺乏跨文件信息，所以禁止该组合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "compiler-options"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "为什么 never 被称为 TypeScript 类型系统的底类型？",
    "options": [
      "它是每个类型的超类型",
      "它可赋给每个其他类型，而任何非 never 值都不可赋给它",
      "它只出现在返回类型中",
      "它与 unknown 完全相同"
    ],
    "correctIndex": 1,
    "explanation": "never 是万物子类型，因为空值集空地满足任何约束。这也是穷尽 switch 剩余值定型为 never 的原因。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "any-unknown-never",
      "types"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "在 .tsx 文件中，为什么泛型箭头函数通常要写尾随逗号，如 <T,>(x: T) => x？",
    "options": [
      "逗号声明两个类型参数",
      "以 <T> 开头的箭头会被解析为 JSX",
      ".tsx 中箭头函数禁用泛型",
      "逗号启用推断"
    ],
    "correctIndex": 1,
    "explanation": "在 .tsx 文件中，表达式位置的 <T> 会开始一个 JSX 元素，所以裸泛型箭头是语法错误。尾随逗号 <T,> 让解析器意图无歧义。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "function-types"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "如果默认类型参数不满足其参数约束会怎样，如 function f<T extends string = number>() {}？",
    "options": [
      "默认值被静默替换为 string",
      "约束被忽略",
      "编译错误，因为默认值必须满足约束",
      "函数变为非泛型"
    ],
    "correctIndex": 2,
    "explanation": "默认值像其他类型参数一样检查：number 不可赋给 string 约束。在声明处声明这样的默认值会被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "对于类 C，typeof C 表示什么？",
    "options": [
      "C 的实例",
      "C 的构造器函数类型，可用在期望可构造 C 的地方",
      "仅原型对象类型",
      "命名该类的字符串"
    ],
    "correctIndex": 1,
    "explanation": "对类值用 typeof 读取其构造器函数类型，正如 typeof 读取函数值类型。实例类型只写类名，不用 typeof。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "classes"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "keyof 作用于诸如 string[] 的数组类型得到什么？",
    "options": [
      "仅 \"length\"",
      "仅数字索引",
      "number 索引类型",
      "数字索引加上数组方法和属性名，如 \"length\" 和 \"push\""
    ],
    "correctIndex": 3,
    "explanation": "keyof 读取类型全部属性名，包括继承的 Array.prototype 成员。对数组而言即 number 索引签名加上 length、push、map 之类名称。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "types"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "模块文件中用 declare module \"some-lib\" { ... } 扩充已有模块做什么？",
    "options": [
      "给已有模块导出添加声明而不替换其实现",
      "创建全新运行时模块",
      "删除原始导出",
      "让文件成为脚本"
    ],
    "correctIndex": 0,
    "explanation": "模块文件中的 declare module 块做模块扩充：新导出合入命名的已有模块。它添加类型而不提供运行时实现。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "重载解析期间，每个候选签名如何推断类型参数？",
    "options": [
      "仅实现签名贡献推断",
      "在尝试签名之前一次性全局推断",
      "每个重载签名用自身推断尝试，使用第一个接受调用的签名",
      "重载签名不能涉及泛型"
    ],
    "correctIndex": 2,
    "explanation": "检查器按顺序尝试签名，对每个候选独立运行推断。因此后一个签名的推断类型参数可能不同于早先失败的签名。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "generics"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "调用声明了 asserts x is T 返回类型的函数之后，后续代码中检查器如何对待 x？",
    "options": [
      "当作 T 类型，认为函数要么确立了这一点、要么不正常返回",
      "当作 unknown，直到第二次检查",
      "仅函数体内当作 T",
      "当作 any"
    ],
    "correctIndex": 0,
    "explanation": "断言签名告诉检查器：正常返回意味着断言类型成立。这就是断言函数失败时通常抛错而非返回布尔的原因。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "narrowing"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "变量标注为 string | number 并用 \"a\" 初始化时，任何重新赋值之前声明的流类型是什么？",
    "options": [
      "\"a\"",
      "string",
      "联合 string | number，因为标注固定了类型而非仅从初始值推断",
      "unknown"
    ],
    "correctIndex": 2,
    "explanation": "显式标注覆盖声明的推断，所以变量从一开始就由 string | number 约束。控制流缩小可细化读取，但标注仍是声明类型。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "unions"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "一个分支返回 1、另一个分支返回 \"x\" 且无标注的函数的推断返回类型是什么？",
    "options": [
      "number | string",
      "any",
      "1 | \"x\"，仅在 const 上下文",
      "unknown"
    ],
    "correctIndex": 0,
    "explanation": "返回表达式加宽并联合，给出最佳共同返回类型 number | string。标注返回类型是收窄该契约的方式。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "function-types"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "as const 对诸如 { list: [1, 2] } 的嵌套值应用多深？",
    "options": [
      "仅最外层对象变只读",
      "递归应用，让每个嵌套对象和数组只读且具字面量类型",
      "仅影响原始属性",
      "对第一层以下无效"
    ],
    "correctIndex": 2,
    "explanation": "as const 是深层的：嵌套数组变只读元组，嵌套属性保持字面量类型。这种深度是它区别于浅层 Readonly<T> 映射之处。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "type-annotations"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "实例化泛型接口（如 Box<string>）为其成员固定了什么？",
    "options": [
      "什么都不固定，成员在使用处保持泛型",
      "把类型参数在每个成员类型中替换为类型实参",
      "接口变为类",
      "类型参数仅接口被抹除"
    ],
    "correctIndex": 1,
    "explanation": "用 Box<string> 会在整个声明中把 string 代入类型参数。接口中声明的成员 value: T 在该实例化中即 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/interfaces.html",
    "topics": [
      "interfaces",
      "generics"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "为什么在没有缩小情况下读取（只存在于一个联合成员的属性）是错误？",
    "options": [
      "联合根本不能读取属性",
      "其他成员可能没有该属性，所以访问不保证安全",
      "属性必须以 public 访问声明",
      "联合成员必须都是类"
    ],
    "correctIndex": 1,
    "explanation": "联合值可能是缺少该属性的成员，所以检查器拒绝无防护的访问。先缩小可证明出现了哪个成员。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "narrowing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "(A | B) & C 中交集如何对联合分发？",
    "options": [
      "总是坍缩为 never",
      "变成 A | B | C",
      "完全丢弃 C",
      "规范化为 (A & C) | (B & C)"
    ],
    "correctIndex": 3,
    "explanation": "交集如集合代数一样对联合分发：每个联合成员分别与 C 求交。TypeScript 把结果规范化为这些交集的联合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "unions"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "什么让映射类型成为同态的，如 { [K in keyof T]: T[K] }？",
    "options": [
      "对 keyof T 映射，自动保留 T 的 readonly 和可选修饰符",
      "仅用字符串键",
      "在方括号前加 readonly 关键字",
      "对显式字面量联合映射"
    ],
    "correctIndex": 0,
    "explanation": "映射类型直接迭代 keyof T 时，TypeScript 从源复制每个属性修饰符。对手写键联合映射则从头开始。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "keyof"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Omit<T, K> 在概念上如何由其他工具类型构成？",
    "options": [
      "用 Record 移除 K 的 T",
      "Pick<T, Exclude<keyof T, K>>，保留 K 之外每个属性",
      "Partial<T> 减去 K",
      "Extract<T, K>"
    ],
    "correctIndex": 1,
    "explanation": "Omit 先从 keyof T 排除不要的键，再用 Pick 选取剩余属性。输入联合时，该操作通过这些构建块逐成员应用。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "mapped-types"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "被检查类型仍是未解析类型参数时，求值条件类型得到什么？",
    "options": [
      "保持延迟未解析，直到参数以具体类型实例化",
      "立刻解析为真分支",
      "解析为 unknown",
      "写这种类型是错误"
    ],
    "correctIndex": 0,
    "explanation": "条件类型是惰性的：抽象 T 尚无定论，所以类型保持待定。实例化泛型补上缺失事实，求值随之进行。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    "topics": [
      "conditional-types",
      "generics"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "哪些组成类型可以插入模板字面量类型？",
    "options": [
      "仅带 toString 方法的对象",
      "函数类型",
      "string、number、bigint、boolean、null、undefined 的字面量联合",
      "仅无字面量的 string 类型"
    ],
    "correctIndex": 2,
    "explanation": "模板字面量类型在每个插值位置接受原始字面量类型的有限联合，并展开笛卡尔积。对象和函数类型不能出现在这里。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "literals"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "对象类型声明唯一 symbol 键时，keyof 包含什么？",
    "options": [
      "仅字符串键",
      "symbol 键以及任何字符串和数字键",
      "仅数字键",
      "不包括，symbol 键对 keyof 隐藏"
    ],
    "correctIndex": 1,
    "explanation": "keyof 收集每种已声明键类：字符串字面量、数字字面量和唯一 symbol。这也让映射类型能迭代 symbol 键属性。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "types"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "对于保存重载函数的变量，typeof 捕获什么？",
    "options": [
      "仅实现签名",
      "仅第一个重载签名",
      "全部重载签名组合成的可调用类型",
      "最后一个重载的返回类型"
    ],
    "correctIndex": 2,
    "explanation": "typeof 读取变量的值类型，重载函数值携带每个可见签名。因此使用 typeof 保留完整重载集。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "overloads"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "strictNullChecks 下，宽松不等检查 x != null 从联合中移除什么？",
    "options": [
      "仅 null",
      "null 和 undefined 都移除",
      "每个假值",
      "什么都不移除，它不缩小"
    ],
    "correctIndex": 1,
    "explanation": "与 null 的宽松相等同时匹配 null 和 undefined，所以 != null 分支排除两者。这是 strictNullChecks 下可选值的惯用守卫。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "any-unknown-never"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Array.isArray 在真分支把 unknown 值缩小为什么？",
    "options": [
      "string[]",
      "any[]",
      "unknown[]",
      "never"
    ],
    "correctIndex": 1,
    "explanation": "Array.isArray 是内置守卫，真分支把值细化为数组类型。由于守卫本身不知元素类型，结果数组是 any[]。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "type-guards",
      "narrowing"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "为什么判别式属性在每个联合变体上应是必备而非可选？",
    "options": [
      "可选属性根本不能比较",
      "缺失的判别式不提供可靠变体信息，削弱穷尽缩小",
      "判别式必须是私有",
      "可选判别式把联合变成 any"
    ],
    "correctIndex": 1,
    "explanation": "切换或比较必备字面量判别式每分支恰好标识一个变体。可选判别式可能缺失，分支无法以同样方式证明成员归属。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "discriminated-unions",
      "literals"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "静态类成员如何访问？",
    "options": [
      "通过类构造器函数，而非经实例",
      "仅通过实例",
      "仅通过原型链",
      "仅通过 typeof 查询"
    ],
    "correctIndex": 0,
    "explanation": "静态成员活在构造器函数对象本身。实例无法通过属性访问看到它们，这是常见困惑来源。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "旧式参数装饰器接收哪些实参？",
    "options": [
      "仅参数值",
      "整个类实例",
      "目标、属性键和参数索引",
      "不接收任何实参，TypeScript 不能装饰参数"
    ],
    "correctIndex": 2,
    "explanation": "旧式参数装饰器以类原型或构造器为目标、成员名为属性键、参数索引为参数被调用。它们不能直接替换参数值。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/decorators.html",
    "topics": [
      "decorators-ts",
      "classes"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "启用 isolatedModules 时，仅类型再导出必须如何写？",
    "options": [
      "把类型名作为普通值再导出",
      "类型再导出不可能",
      "用 declare module 语法",
      "用 export type，让单文件转译器知道将其抹除"
    ],
    "correctIndex": 3,
    "explanation": "isolatedModules 下转译器无法知道再导出名称是类型还是值。export type 明确标记它可抹除，避免对空对象的运行时再导出。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    "topics": [
      "modules",
      "compiler-options"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": ".d.ts 声明文件作为编译一部分时输出什么 JavaScript？",
    "options": [
      "无，声明文件仅作检查输入、不产生输出",
      "声明的 JavaScript 副本",
      "仅导出的 const 值",
      "同文件重命名为 .js"
    ],
    "correctIndex": 0,
    "explanation": "声明文件只含类型层语句，无运行时代码可输出。它们参与检查与声明输出，但永不生成 JavaScript。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "declaration-emit"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "同名命名空间跨文件合并时，后一个文件能访问哪些成员？",
    "options": [
      "仅导出成员，因为非导出成员留在各自文件部分私有",
      "全部成员，包括非导出",
      "一个都不能，跨文件合并非法",
      "仅无 const 声明的成员"
    ],
    "correctIndex": 0,
    "explanation": "合并的命名空间部分全程序共享导出面，但文件本地成员仍限定于声明它的文件。导出是跨文件可见性边界。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/namespaces.html",
    "topics": [
      "namespaces",
      "modules"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "哪些 tsconfig 字段不通过 extends 继承？",
    "options": [
      "compilerOptions",
      "files、include 和 exclude 字段，它们属于命名它们的扩展配置",
      "references",
      "strict"
    ],
    "correctIndex": 1,
    "explanation": "extends 继承 compilerOptions，但文件选择字段相对于声明它们的配置解释。扩展配置必须写自己的 files 和 include 模式。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "strict 启用的 strictPropertyInitialization 对类属性做何检查？",
    "options": [
      "要求每个属性在声明或构造器中初始化，或用确定赋值断言标记",
      "禁止静态属性",
      "要求每个属性都有 getter",
      "禁用可选属性"
    ],
    "correctIndex": 0,
    "explanation": "启用 strictPropertyInitialization 时，非可选属性必须可证明在构造期间得到值。! 断言是初始化以检查器不可见方式发生时的显式逃逸口。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "classes"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "与 tsc 相比，TypeScript 的仅转译构建工具的决定性局限是什么？",
    "options": [
      "它们检查比 tsc 更严格",
      "它们剥离类型而不做类型检查，类型错误不会让构建失败",
      "它们根本不能输出 JavaScript",
      "它们仅适用于声明文件"
    ],
    "correctIndex": 1,
    "explanation": "仅转译工具逐文件转换语法，不做全程序检查。输出运行相同，但 tsc 会报告的类型错误被默默放过。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "types"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "同时启用 declaration 和 stripInternal 时，此模块生成的 .d.ts 包含什么？\n\n```\n/** @internal */\nexport const hidden = 1;\nexport const shown = 2;\n```",
    "options": [
      "仅 shown 声明；hidden 从 .d.ts 中剥离",
      "两项声明不变",
      "仅 hidden 声明",
      "无声明，输出失败"
    ],
    "correctIndex": 0,
    "explanation": "stripInternal 从声明输出中移除 @internal 标签声明，同时保持 JavaScript 输出不变。因此 .d.ts 的消费者看不到 hidden。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "declaration-files"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "启用声明输出时，编译此代码会怎样？\n\n```\nclass Hidden { value = 1; }\nexport function make() {\n  return new Hidden();\n}\n```",
    "options": [
      "编译通过，Hidden 自动导出",
      "编译通过，.d.ts 中返回类型是 any",
      "失败，因为生成的声明会引用未导出的 Hidden 名称",
      "调用 make 时运行时失败"
    ],
    "correctIndex": 2,
    "explanation": "推断返回类型提到未导出的 Hidden，所以无法为 make 写出有效 .d.ts 签名。声明输出报告私有名称错误。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "classes"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "最后一行会发生什么？\n\n```\nfunction assertNumber(v: unknown): asserts v is number {\n  if (typeof v !== \"number\") throw new Error(\"no\");\n}\nlet x: unknown = 5;\nassertNumber(x);\nconst doubled = x * 2;\n```",
    "options": [
      "编译错误，因为断言不缩小 let 变量",
      "编译通过，但 x 仍是 unknown，所以乘法错误",
      "运行时抛错，因为断言总抛错",
      "编译通过，因为断言调用后 x 缩小为 number"
    ],
    "correctIndex": 3,
    "explanation": "成功的断言调用为同一作用域后续代码缩小实参引用。之后 x 被当作 number，所以乘法通过类型检查。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "assertion-functions",
      "type-guards"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "此代码能编译吗？若能，root.children[0].label 的运行时值是什么？\n\n```\ntype Tree = { label: string; children: Tree[] };\nconst root: Tree = {\n  label: \"root\",\n  children: [{ label: \"leaf\", children: [] }],\n};\n```",
    "options": [
      "编译通过，值为 \"leaf\"",
      "编译错误，因为 Tree 不能引用自身",
      "编译通过，但 label 为 undefined",
      "编译期无限实例化"
    ],
    "correctIndex": 0,
    "explanation": "children 属性惰性地引用回 Tree，所以任意深但有限的树都通过检查。嵌套对象字面量满足形状，叶节点 label 读到 \"leaf\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
    "topics": [
      "recursive-types",
      "interfaces"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "第二次 push 时会发生什么？\n\n```\nconst tools = [];\ntools.push(1);\ntools.push(true);\n```",
    "options": [
      "编译通过，tools 是 any[]",
      "编译通过，因为演化数组接受一切",
      "编译错误，因为第一次 push 后演化元素类型变为 number",
      "第二次 push 时运行时抛错"
    ],
    "correctIndex": 2,
    "explanation": "演化数组随元素 push 加宽，每次 push 按迄今确立的元素类型检查。push 数字后，再 push 布尔就不合适。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "type-annotations"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "r 的推断类型是什么？\n\n```\nfunction pick(x: string): \"s\";\nfunction pick(x: number): \"n\";\nfunction pick(x: string | number): \"s\" | \"n\" {\n  return typeof x === \"string\" ? \"s\" : \"n\";\n}\nconst r = pick(\"a\");\n```",
    "options": [
      "\"s\" | \"n\"",
      "string | number",
      "never",
      "\"s\""
    ],
    "correctIndex": 3,
    "explanation": "字符串重载先尝试并匹配字符串实参，所以结果类型是其声明的 \"s\" 返回。实现签名的联合对调用方不可见。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "此代码编译运行时发生什么？\n\n```\nconst n = \"42\" as number;\nconsole.log(n.toFixed(1));\n```",
    "options": [
      "编译通过，因为 as 断言了类型，然后运行时抛错，因为字符串没有 toFixed 方法",
      "编译错误，因为无关类型间的 as 总被拒绝",
      "打印 \"42.0\"",
      "打印 42"
    ],
    "correctIndex": 0,
    "explanation": "断言覆盖检查器，所以调用通过检查，尽管值运行时真是字符串。由此的 TypeError 正是类型断言所带风险。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "types"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "最后一行会发生什么？\n\n```\ntype Pair = [x: number, y: number];\nconst p: Pair = [1, 2];\nconsole.log(p.x);\n```",
    "options": [
      "打印 1",
      "编译错误，因为元组标签不创建运行时属性",
      "打印 undefined 且编译通过",
      "打印整个元组"
    ],
    "correctIndex": 1,
    "explanation": "标签只存在于类型系统用于文档和诊断。值仍是普通数组，所以 p.x 不是有效属性访问。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "types",
      "type-aliases"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "此代码打印什么？\n\n```\nfunction f(x?: string) {\n  return x;\n}\nconsole.log(f(undefined));\n```",
    "options": [
      "空字符串",
      "null",
      "调用处报告编译错误",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "没有 exactOptionalPropertyTypes 时，可选参数接受显式 undefined 实参。函数返回该 undefined 并被打印。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "optional-parameters",
      "function-types"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "编译此函数声明时发生什么？\n\n```\nfunction f(...args: number[], last: string) {\n  return last;\n}\n```",
    "options": [
      "编译通过，last 收到最后一个实参",
      "仅在无剩余实参调用时编译通过",
      "编译错误，因为剩余参数必须在最后",
      "自动让 last 可选"
    ],
    "correctIndex": 2,
    "explanation": "剩余参数消耗全部剩余实参，所以其后不能有任何参数。无论函数如何调用，该声明都被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "function-types"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "此代码打印什么？\n\n```\nconst d: { [index: number]: string } = [\"a\", \"b\"];\nconsole.log(d[1]);\n```",
    "options": [
      "\"b\"",
      "undefined",
      "编译错误，因为数组不能用数字索引签名",
      "数字 1"
    ],
    "correctIndex": 0,
    "explanation": "数组可赋给数字索引签名类型，索引给出该位置元素。因此 d[1] 是字符串 \"b\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    "topics": [
      "index-signatures",
      "object-types"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "启用 isolatedModules 时，编译此文件会发生什么？\n\n```\nenum Dir { Up, Down }\nconst d = Dir.Up;\n```",
    "options": [
      "编译通过，因为普通枚举输出运行时对象",
      "没问题，但在相同配置下 const enum Dir2 { Up } 会被拒绝",
      "失败，因为枚举需要声明输出",
      "运行时抛错"
    ],
    "correctIndex": 1,
    "explanation": "普通枚举输出真实运行时对象，所以处理孤立文件的转译器可保留它们。const 枚举没有运行时对象、需要内联，这正是 isolatedModules 禁止的。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/enums.html",
    "topics": [
      "enums",
      "modules"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "编译此函数时发生什么？\n\n```\nfunction f(x: \"a\" | \"b\") {\n  if (x === \"a\") return 1;\n  if (x === \"b\") return 2;\n  const check: never = x;\n  return 0;\n}\n```",
    "options": [
      "编译错误，因为 x 不能赋给 never",
      "编译通过，但总返回 0",
      "最后一分支运行时抛错",
      "编译通过，因为两种情况后 x 已缩小为 never"
    ],
    "correctIndex": 3,
    "explanation": "穷尽缩小移除两个字面量情况，剩余流中只剩 never。把该 never 值赋给 never 类型常量是合法的，并证明穷尽。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "any-unknown-never"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "在 .tsx 文件中编译此行会发生什么？\n\n```\nconst id = <T,>(x: T) => x;\nconst n = id(5);\n```",
    "options": [
      "编译为泛型箭头函数，n 是 number",
      "被解析为 JSX 元素并失败",
      "编译错误，因为泛型需要函数声明",
      "编译通过，但 n 是 unknown"
    ],
    "correctIndex": 0,
    "explanation": "<T,> 中的尾随逗号在 .tsx 文件中把泛型箭头与 JSX 区分开。随后推断由实参 5 把 T 定为 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generics",
      "function-types"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "编译此声明时发生什么？\n\n```\nfunction f<T extends string = number>() {\n  return null;\n}\n```",
    "options": [
      "编译通过，省略时 T 默认 number",
      "编译通过，默认值被忽略",
      "编译错误，因为默认 number 不满足 string 约束",
      "每次调用都让 T 变 string"
    ],
    "correctIndex": 2,
    "explanation": "默认类型参数本身必须满足约束，就像显式提供的那样。number 不可赋给 string，所以该声明被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "generics"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "哪次调用能编译？\n\n```\nclass C { value = 1; }\nfunction make(ctor: typeof C) {\n  return new ctor();\n}\nmake(C);\nmake(new C());\n```",
    "options": [
      "两调用都编译",
      "两调用都不编译",
      "仅 make(new C()) 编译",
      "仅 make(C) 编译，因为参数期待构造器类型 typeof C"
    ],
    "correctIndex": 3,
    "explanation": "typeof C 是构造器函数类型，所以类值 C 本身才是吻合的实参。实例不能当构造器类型调用，会被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/typeof-types.html",
    "topics": [
      "typeof",
      "classes"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "哪项描述匹配 keyof string[]？",
    "options": [
      "number 索引签名加上诸如 \"length\"、\"push\"、\"map\" 的数组属性名",
      "仅 \"length\"",
      "仅数字索引",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "keyof 包含继承成员，所以数组贡献 number 索引和 Array.prototype 属性名。仅 \"length\" 会漏掉键集大多数。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "types"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "此赋值发生时会怎样？\n\n```\ntype Copy<T> = { [K in keyof T]: T[K] };\ntype C = Copy<{ readonly a?: number }>;\ndeclare const c: C;\nc.a = 2;\n```",
    "options": [
      "编译通过，把 a 设为 2",
      "编译通过，因为映射类型丢弃 readonly",
      "编译错误，因为同态映射类型保留了 readonly 修饰符",
      "仅 exactOptionalPropertyTypes 下报错"
    ],
    "correctIndex": 2,
    "explanation": "对 keyof T 映射是同态的，从源类型复制 readonly 和可选修饰符。C 中属性 a 仍只读，所以该赋值被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "utility-types"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "编译此代码时发生什么？\n\n```\ntype O = Omit<{ a: number; b: string; c: boolean }, \"b\">;\nconst o: O = { a: 1, c: true };\nconsole.log(o.c);\n```",
    "options": [
      "编译错误，因为 Omit 保留 b 必备",
      "编译通过，打印 undefined",
      "运行时抛错",
      "编译通过，打印 true"
    ],
    "correctIndex": 3,
    "explanation": "Omit 从类型中移除 b 属性，剩下 a 和 c。对象字面量匹配该形状，o.c 读到布尔 true。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "object-types"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "T 的类型是什么？\n\n```\ntype T = `${\"a\" | \"b\"}-${1 | 2}`;\n```",
    "options": [
      "\"a-1\" | \"a-2\" | \"b-1\" | \"b-2\"",
      "\"a-1\" | \"b-2\"",
      "string",
      "\"a\" | \"b\" | 1 | 2"
    ],
    "correctIndex": 0,
    "explanation": "每个插值在其联合上展开，产生前缀与后缀的笛卡尔积。结果字面量联合包含全部四种组合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    "topics": [
      "template-literal-types",
      "unions"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "编译此代码会发生什么？\n\n```\ntype U = { a: string } | { b: number };\ndeclare const u: U;\nconsole.log(u.a);\n```",
    "options": [
      "编译通过，b 变体打印 undefined",
      "编译通过，因为 a 存在于一个成员",
      "编译错误，因为 U 的每个成员不都有 property a",
      "仅 u 是 b 变体时抛 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "联合上的属性访问要求每个成员都有该属性。由于 b 变体没有 a，在缩小 u 之前该访问被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "unions",
      "object-types"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "哪个类型与 T 等价？\n\n```\ntype T = ({ a: string } | { b: number }) & { id: number };\n```",
    "options": [
      "{ a: string; b: number; id: number }",
      "{ id: number }",
      "never",
      "{ a: string; id: number } | { b: number; id: number }"
    ],
    "correctIndex": 3,
    "explanation": "交集对联合分发，把共享的 id 属性与每个变体配对。结果是两个组合对象形状的联合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/advanced-types.html",
    "topics": [
      "intersections",
      "unions"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "/repo 中基础 tsconfig 有 \"include\": [\"src\"]。/repo/app 的子配置 extends 它且不声明自己的 include。子配置默认包含哪些文件？",
    "options": [
      "/repo/app 下全部文件，因为 include 不通过 extends 继承",
      "仅 /repo/src，从基础继承",
      "两文件夹的并集",
      "无文件，编译为空"
    ],
    "correctIndex": 0,
    "explanation": "只有 compilerOptions 通过 extends 继承；files、include、exclude 取自扩展配置。未作声明时，默认是子配置目录下的一切。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "tsconfig",
      "compiler-options"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "启用 strict 模式时，编译此类会发生什么？\n\n```\nclass C {\n  name: string;\n}\n```",
    "options": [
      "编译通过，name 运行时为 undefined",
      "编译通过，因为 strict 允许未初始化属性",
      "编译错误，因为 strictPropertyInitialization 要求初始值、构造器赋值、可选标记或 ! 断言",
      "仅读取 name 时才变编译错误"
    ],
    "correctIndex": 2,
    "explanation": "strictPropertyInitialization 报告构造期间从未可证明被赋值的属性。在 strict 下声明 name: string 且无上述任何修复是错误。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "strict-mode",
      "classes"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "文件有类型错误但语法有效，用仅转译工具而非 tsc 构建，会发生什么？",
    "options": [
      "构建以 tsc 会报告的同一错误失败",
      "输出 JavaScript 但执行总抛错",
      "仅输出声明文件",
      "构建成功并输出 JavaScript，因为不做类型检查"
    ],
    "correctIndex": 3,
    "explanation": "仅转译工具逐语法剥离类型而不检查。真实类型错误因此默默进入输出，不像 tsc 构建会停下并报告。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
    "topics": [
      "build-tools",
      "types"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "rootDir 为 \"src\"、outDir 为 \"dist\" 且 \"declaration\": true 时，src/a/b.ts 产生哪些文件？",
    "options": [
      "dist/a/b.js 和 dist/a/b.d.ts",
      "顶层的 dist/b.js 和 dist/b.d.ts",
      "仅 dist/a/b.d.ts，JavaScript 在源码旁",
      "源码旁的 src/a/b.js"
    ],
    "correctIndex": 0,
    "explanation": "编译器把 rootDir 下文件夹结构对每种输出镜像到 outDir。因此 JavaScript 及其声明文件都落入 dist/a/。",
    "docUrl": "https://www.typescriptlang.org/tsconfig",
    "topics": [
      "declaration-emit",
      "tsconfig"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "v 的推断类型是什么？\n\n```\nconst vals = [];\nvals.push(\"a\");\nconst v = vals[0];\n```",
    "options": [
      "string[]",
      "any",
      "string",
      "never"
    ],
    "correctIndex": 2,
    "explanation": "演化数组类型在 push 后记录 string 为元素类型。因此读取第一个元素在演化流中类型为 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "types"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "toFixed 调用时会发生什么？\n\n```\nlet s: string | number = \"a\";\ns = 1;\ns.toFixed(1);\n```",
    "options": [
      "编译错误，因为 s 声明为 string | number",
      "编译通过，但可能抛错，因为 s 可能是字符串",
      "编译通过，打印 undefined",
      "编译通过，因为赋值在此流点把 s 缩小为 number"
    ],
    "correctIndex": 3,
    "explanation": "赋值缩小在 s = 1 后把 s 的流类型换成 number。因此该方法调用按 number 检查并编译通过。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "inference"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "make 的推断返回类型是什么？\n\n```\nfunction make() {\n  return { mode: \"fast\" } satisfies { mode: string };\n}\n```",
    "options": [
      "{ mode: \"fast\" }",
      "{ mode: string }",
      "unknown",
      "{ mode: string } satisfies { mode: string }"
    ],
    "correctIndex": 0,
    "explanation": "satisfies 对照约束检查字面量而不加宽它，所以推断返回保留字面量 \"fast\" 类型。用标注则会把 mode 加宽为 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "inference"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "此赋值能编译吗？\n\n```\ntype Copy<T> = { [K in keyof T]: T[K] };\ntype C = Copy<{ a?: number }>;\nconst c: C = {};\n```",
    "options": [
      "不能，因为<MASKED_PERSON_002>让每个属性必备",
      "能，因为同态映射类型在 a 上保留可选修饰符",
      "不能，因为 C 只读",
      "能，但仅因其它原因要在 exactOptionalPropertyTypes 关闭时"
    ],
    "correctIndex": 1,
    "explanation": "同态映射类型在对 keyof T 映射时从源复制可选性。C 中属性 a 保持可选，所以空对象是有效 C。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "optional-parameters"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "O 的类型是什么？\n\n```\ntype O = Omit<{ kind: \"a\"; x: number } | { kind: \"b\"; y: number }, \"x\">;\n```",
    "options": [
      "{ kind: \"a\"; x: number } | { kind: \"b\"; y: number }",
      "{ kind: \"a\" | \"b\" }",
      "{ kind: \"a\" }",
      "{ kind: \"a\" } | { kind: \"b\"; y: number }"
    ],
    "correctIndex": 1,
    "explanation": "Omit 即 Pick<T, Exclude<keyof T, K>>；联合的 keyof 只有共同键 \"kind\"，所以 Pick 产生单个对象类型，kind 为 \"a\" | \"b\"，各变体特有属性丢失。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    "topics": [
      "utility-types",
      "unions"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "K 的类型是什么？\n\n```\nclass C {\n  a = 1;\n  b = \"x\";\n}\nconst inst = new C();\ntype K = keyof typeof inst;\n```",
    "options": [
      "\"a\"",
      "\"a\" | \"b\"",
      "never",
      "string"
    ],
    "correctIndex": 1,
    "explanation": "typeof inst 是 C 的实例类型，其属性是 a 和 b。因此 keyof 给出这两属性名的联合。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
    "topics": [
      "keyof",
      "typeof"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "编译此代码会发生什么？\n\n```\nfunction f(x: string): \"s\";\nfunction f(x: number): \"n\";\nfunction f(x: string | number) {\n  return typeof x === \"string\" ? \"s\" : \"n\";\n}\nconst g: (x: string) => \"s\" = f;\nconst r = g(\"a\");\n```",
    "options": [
      "编译通过，r 类型为 \"s\"",
      "编译错误，因为重载函数不能赋值",
      "编译通过，r 类型为 \"s\" | \"n\"",
      "编译通过，但 g 只接受数字"
    ],
    "correctIndex": 0,
    "explanation": "重载函数可赋给其任一组成签名类型，因为其可见签名包含该签名。通过 g 时结果类型是窄的 \"s\" 返回。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "r 的推断类型是什么？\n\n```\ntype V = { a?: { b: string } };\ndeclare const v: V | undefined;\nconst r = v?.a?.b;\n```",
    "options": [
      "string",
      "{ b: string }",
      "never",
      "string | undefined"
    ],
    "correctIndex": 3,
    "explanation": "每个可选链在接收者为空类值时短路为 undefined，属性类型本就包含 undefined。因此最终类型是 string | undefined。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "optional-parameters"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "编译此代码会发生什么？\n\n```\nconst cfg = { port: \"80\" } satisfies { port: number };\n```",
    "options": [
      "编译通过，port 是字符串 \"80\"",
      "运行时抛错，因为 satisfies 转换值",
      "编译错误，因为字符串 port 不满足 number 约束",
      "编译通过，把 port 加宽为 string | number"
    ],
    "correctIndex": 2,
    "explanation": "satisfies 要求表达式可赋给约束类型。字符串 \"80\" 不可赋给 number，所以该声明被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "types"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "D 的类型是什么？\n\n```\ntype D = {\n  [K in \"a\" | \"b\" as K extends \"a\" ? never : K]: number;\n};\n```",
    "options": [
      "{ b: number }",
      "{ a: number; b: number }",
      "{ a: number }",
      "never"
    ],
    "correctIndex": 0,
    "explanation": "把键重映射到 never 会整体丢弃该属性，这是<MASKED_PERSON_002>过滤键的标准惯用法。只有 b 保留，值类型为 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    "topics": [
      "mapped-types",
      "conditional-types"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "编译此代码会发生什么？\n\n```\nfunction get<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nget({ x: 1 }, \"y\");\n```",
    "options": [
      "编译通过，返回 undefined",
      "编译通过，返回 1",
      "运行时抛错",
      "编译错误，因为 \"y\" 不满足 K extends keyof T"
    ],
    "correctIndex": 3,
    "explanation": "约束 K extends keyof T 把键实参限制为对象类型的真实属性。\"y\" 不是 { x: number } 的键，所以该调用被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    "topics": [
      "generic-constraints",
      "keyof"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "编译此代码会发生什么？\n\n```\nclass A {\n  #secret = 1;\n  static isA(v: unknown): v is A {\n    return #secret in v;\n  }\n}\n```",
    "options": [
      "语法错误，因为 #secret 不能出现在 in 表达式中",
      "仅在另一文件创建的实例能通过",
      "编译通过，isA 是对 A 实例的真实品牌检查",
      "总是返回 false，因为私有字段被抹除"
    ],
    "correctIndex": 2,
    "explanation": "类体内 #secret in v 测试私有字段品牌，只有真实 A 实例才带此品牌。因此该谓词可靠地缩小为 A。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "type-guards"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "编译此代码会发生什么？\n\n```\nclass A { protected x = 1; }\nclass B extends A {\n  read(other: B) { return other.x; }\n}\n```",
    "options": [
      "编译通过，因为 other 定型为子类 B",
      "错误，因为 protected 成员不能通过参数读取",
      "仅 other 是 any 才编译通过",
      "调用 read 时运行时抛错"
    ],
    "correctIndex": 0,
    "explanation": "通过定型为访问子类（或其子类型）的引用访问 protected 是允许的。参数定型为 B 满足该规则，不像基类定型参数。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "access-modifiers",
      "classes"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "此代码打印什么？\n\n```\nclass C {\n  static count = 0;\n  static {\n    C.count = 5;\n  }\n}\nconsole.log(C.count);\n```",
    "options": [
      "0",
      "undefined",
      "编译错误，因为静态块不能赋静态成员",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "静态初始化块在类定义时运行一次，在静态字段初始化器之后。它在类可用前把 count 赋为 5。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "types"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "此扩充允许什么？\n\n```\n// in a module file\ndeclare module \"legacy-lib\" {\n  interface Options { strict: boolean }\n}\n```",
    "options": [
      "替换 legacy-lib 实现",
      "创建名为 legacy-lib 的运行时模块",
      "为导入者给已有 legacy-lib 模块类型添加 Options 接口",
      "让 Options 变全局"
    ],
    "correctIndex": 2,
    "explanation": "模块文件内的 declare module 块通过把新声明合入其类型来扩充命名已有模块。导入者随后可从 legacy-lib 使用 Options。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html",
    "topics": [
      "declaration-files",
      "modules"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "根 tsconfig 按 ./app 在先、./core 在后列出 references，且 ./app 依赖 ./core。用 tsc --build 时哪个项目先构建？",
    "options": [
      "./app，因为它列在首位",
      "./core，因为依赖在被依赖者之前构建，与列出顺序无关",
      "两者同时无序开始",
      "都不构建，references 仅建议"
    ],
    "correctIndex": 1,
    "explanation": "构建模式按拓扑遍历引用图，所以 core 在依赖它的 app 之前构建。references 数组的列出顺序不覆盖依赖顺序。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/project-references.html",
    "topics": [
      "project-references",
      "build-tools"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "if 分支内 msg 的类型是什么？\n\n```\nfunction f() {\n  try {\n    throw new Error(\"x\");\n  } catch (e) {\n    if (e instanceof Error) {\n      const msg = e.message;\n      return msg;\n    }\n  }\n}\n```",
    "options": [
      "unknown",
      "any",
      "never",
      "string"
    ],
    "correctIndex": 3,
    "explanation": "strict 下 catch 变量是 unknown，instanceof Error 在分支内把它缩小为 Error。Error 上的 message 属性是 string。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    "topics": [
      "narrowing",
      "strict-mode"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "此代码能编译吗，对象有什么键？\n\n```\nconst KEY = Symbol(\"k\");\ntype Obj = { [KEY]: string };\nconst o: Obj = { [KEY]: \"v\" };\n```",
    "options": [
      "编译通过，o 以 symbol KEY 为键",
      "编译错误，因为计算键需要字符串字面量",
      "编译通过，但键变字符串 \"k\"",
      "仅 KEY 定型 string 才编译"
    ],
    "correctIndex": 0,
    "explanation": "用 Symbol() 初始化的 const 得唯一 symbol 类型，允许用作类型中的计算属性键。对象字面量用同一 symbol 值作运行时键。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    "topics": [
      "literals",
      "index-signatures"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "启用 strictFunctionTypes 时，编译此代码会发生什么？\n\n```\ntype Handler = (e: Event) => void;\nconst h: Handler = (e: MouseEvent) => {};\n```",
    "options": [
      "编译通过，因为 MouseEvent extends Event",
      "编译通过，因为函数参数到处双变",
      "编译错误，因为要求 MouseEvent 的处理函数不能安全接受每个 Event",
      "以普通 Event 调用时运行时抛错"
    ],
    "correctIndex": 2,
    "explanation": "逆变要求源参数类型接受目标可能传入的一切。仅 MouseEvent 处理函数不能接受任意 Event，所以该赋值被拒绝。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "function-types",
      "strict-mode"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "push 时会发生什么？\n\n```\ntype T = [string, ...number[]];\nconst t: T = [\"a\", 1, 2];\nt.push(\"x\");\n```",
    "options": [
      "编译错误，因为尾部必须保持数字",
      "编译通过，t 运行时变为更长元组",
      "立刻运行时抛错",
      "编译通过，但改变第一个元素"
    ],
    "correctIndex": 1,
    "explanation": "元组 push 接受元素类型的联合，这里字符串是头元素类型。因此该调用通过类型检查并在运行时追加 \"x\"。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "rest-parameters",
      "types"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "编译此代码会发生什么？\n\n```\nlet handler!: () => void;\nhandler = () => {};\nhandler();\n```",
    "options": [
      "编译错误，因为 ! 仅用于类属性",
      "编译通过，因为确定赋值断言承诺 handler 在使用前已赋值",
      "编译通过，但 handler 为 undefined 且调用抛错",
      "要求 strictPropertyInitialization 关闭"
    ],
    "correctIndex": 1,
    "explanation": "声明上的确定赋值断言告诉确定赋值分析 handler 会在读取前被赋值。检查器随后接受该调用。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
    "topics": [
      "type-annotations",
      "strict-mode"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "此代码打印什么？\n\n```\nclass C {\n  static value = 10;\n  static {\n    C.value = C.value + 1;\n  }\n}\nconsole.log(C.value);\n```",
    "options": [
      "10",
      "NaN",
      "undefined",
      "11"
    ],
    "correctIndex": 3,
    "explanation": "静态字段初始化器按序运行，随后静态块递增已初始化的值。打印结果因此是 11。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    "topics": [
      "classes",
      "access-modifiers"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "最后一行会发生什么？\n\n```\nfunction f(x: string): string;\nfunction f(x: string, y: number): string;\nfunction f(x: string, y?: number) {\n  return x;\n}\nf(\"a\", 1, 2);\n```",
    "options": [
      "通过实现签名编译通过",
      "因实参过多运行时抛错",
      "编译错误，因为没有重载接受三个实参",
      "编译通过并忽略额外实参"
    ],
    "correctIndex": 2,
    "explanation": "调用方仅按重载签名检查，两者都不接受三个实参。实现签名在调用处不可见，所以该调用是错误。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    "topics": [
      "overloads",
      "function-types"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "P 的类型是什么？\n\n```\nconst cfg = { port: 80 } satisfies { port: number };\ntype P = (typeof cfg)[\"port\"];\n```",
    "options": [
      "number",
      "80 | number",
      "never",
      "80"
    ],
    "correctIndex": 3,
    "explanation": "satisfies 保留对象推断的字面量类型，所以 port 保持字面量类型 80。用 \"port\" 索引 typeof cfg 因此得 80，而非加宽的 number。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
    "topics": [
      "satisfies",
      "typeof"
    ]
  }
];

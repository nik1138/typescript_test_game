// TypeScript questions (zh), from the standalone question bank.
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
    "question": "这段代码中 x 的推断类型是什么？\nconst x = 42;",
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
    "question": "这段代码编译时发生什么？\nlet y = \"hello\";\ny = 5;",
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
    "question": "add 的推断返回类型是什么？\nfunction add(a: number, b: number) {\n  return a + b;\n}",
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
    "question": "这段代码能编译吗？\ninterface Person {\n  name: string;\n  age?: number;\n}\nconst p: Person = { name: \"Ada\" };",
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
    "question": "这段代码编译时发生什么？\ntype ID = string | number;\nconst id: ID = true;",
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
    "question": "这段代码编译时发生什么？\nconst t: [string, number] = [\"a\", 1];\nt[0] = 2;",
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
    "question": "c 的运行时值是什么？\nenum Color { Red, Green }\nconst c: Color = Color.Green;",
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
    "question": "这段代码编译时发生什么？\nlet value: unknown = \"text\";\nvalue.toUpperCase();",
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
    "question": "fail 的推断返回类型是什么？\nfunction fail(): never {\n  throw new Error(\"stop\");\n}",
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
    "question": "f 推断为什么类型？\nconst f: (n: number) => string = (n) => n.toFixed(1);",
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
    "question": "greet 内部 title 的类型是什么？\nfunction greet(name: string, title?: string) {\n  return title + \" \" + name;\n}",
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
    "question": "sum 返回什么值？\nfunction sum(...nums: number[]) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nsum(1, 2, 3);",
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
    "question": "最后一行发生什么？\nfunction pick(x: string): string;\nfunction pick(x: number): number;\nfunction pick(x: any) { return x; }\npick(true);",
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
    "question": "n 的推断类型是什么？\nfunction identity<T>(value: T): T {\n  return value;\n}\nconst n = identity(5);",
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
    "question": "这段代码编译时发生什么？\nfunction len<T extends { length: number }>(x: T) {\n  return x.length;\n}\nlen(3);",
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
    "question": "这段代码编译时发生什么？\ntype A = { id: number };\ntype B = A & { name: string };\nconst b: B = { id: 1 };",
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
    "question": "K 的推断类型是什么？\nconst obj = { kind: \"circle\" as const, r: 2 };\ntype K = typeof obj.kind;",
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
    "question": "这段代码编译时发生什么？\ntype Keys = keyof { a: number; b: string };\nconst k: Keys = \"c\";",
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
    "question": "config 的推断类型是什么？\nconst config = { url: \"/\" } satisfies { url: string };",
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
    "question": "if 分支内部 x 的类型是什么？\nfunction isString(x: unknown): x is string {\n  return typeof x === \"string\";\n}\nif (isString(value)) { value.toUpperCase(); }",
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
    "question": "这段代码中哪个属性允许缩小类型？\ntype Shape =\n  { kind: \"circle\"; r: number } |\n  { kind: \"square\"; s: number };\nfunction area(sh: Shape) {\n  if (sh.kind === \"circle\") return sh.r;\n  return sh.s;\n}",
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
    "question": "typeof 检查后 x 的类型是什么？\ntype NumOrStr = number | string;\nfunction f(x: NumOrStr) {\n  if (typeof x === \"number\") return x.toFixed(1);\n  return x;\n}",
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
    "question": "这段代码编译时发生什么？\ntype Read = Readonly<{ a: number }>;\nconst r: Read = { a: 1 };\nr.a = 2;",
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
    "question": "启用 strictNullChecks 时发生什么？\ntype Maybe = string | undefined;\nfunction f(x: Maybe) {\n  return x.length;\n}",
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
    "question": "这段代码编译时发生什么？\ntype Pair<T> = { first: T; second: T };\nconst p: Pair<string> = { first: \"a\", second: 1 };",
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
    "question": "这段代码编译时发生什么？\ntype Flags = \"on\" | \"off\";\nfunction set(f: Flags) {}\nset(\"maybe\");",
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
    "question": "scores.b 的值是什么？\nconst scores: { [key: string]: number } = { a: 1 };\nscores.b = 2;",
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
    "question": "最后一行发生什么？\nclass C {\n  private x = 1;\n}\nnew C().x;",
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
    "question": "最后一行发生什么？\nabstract class Shape {\n  abstract area(): number;\n}\nnew Shape();",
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
    "question": "R 的推断类型是什么？\ntype Result<T> = T extends string ? \"text\" : \"other\";\ntype R = Result<number>;",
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
    "question": "f 返回什么值？\nfunction f(x: number = 0) {\n  return x;\n}\nf();",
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
    "question": "T 的推断类型是什么？\nconst arr = [1, \"two\"] as const;\ntype T = (typeof arr)[1];",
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
    "question": "这段代码编译时发生什么？\ninterface Box<T> { value: T }\nconst b: Box<number> = { value: \"x\" };",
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
    "question": "编译器对这段代码报告什么？\nlet a: any = 5;\na.foo.bar;",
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
    "question": "f(1, 2, 3) 返回什么值？\ntype Fn = (...args: number[]) => number;\nconst f: Fn = (...args) => args.length;\nf(1, 2, 3);",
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
    "question": "r 的推断类型是什么？\nfunction f(x: string): number;\nfunction f(x: number): string;\nfunction f(x: any) { return x; }\nconst r = f(1);",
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
    "question": "s.size 的值是什么？\nconst s = new Set([1, 2, 2]);\ns.size;",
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
    "question": "这段代码编译时发生什么？\nenum E { A = \"a\", B = \"b\" }\nconst v: E = \"a\";",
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
    "question": "m.x 的推断类型是什么？\ntype M = { [K in \"x\" | \"y\"]?: number };\nconst m: M = {};",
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
    "question": "关于这段代码，哪项正确？\nfunction assertString(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new Error(\"bad\");\n}\nlet v: unknown = \"ok\";\nassertString(v);\nv.toUpperCase();",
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
    "question": "这个声明能编译吗？\ntype Json = string | number | { [key: string]: Json };\nconst j: Json = { a: 1 };",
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
    "question": "v 的推断类型是什么？\nfunction g<T>(arr: T[]): T {\n  return arr[0];\n}\nconst v = g([1, 2]);",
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
    "question": "V 的推断类型是什么？\nconst o = { a: 1, b: \"x\" };\ntype V = (typeof o)[keyof typeof o];",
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
    "question": "m 的推断类型是什么？\nlet n: number | null = null;\nn = 1;\nconst m = n!;",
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
    "question": "这段代码编译时发生什么？\ninterface A { x: number }\ninterface B { y: string }\nconst c: A & B = { x: 1 };",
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
    "question": "cbf 返回什么值？\nfunction cbf(cb: (n: number) => number) {\n  return cb(2);\n}\ncbf((n) => n * 3);",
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
    "question": "运行时发生什么？\nconst obj: Record<string, number> = { a: 1 };\nobj.b.toFixed(1);",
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
    "question": "这段代码编译时发生什么？\nlet x = \"a\" as const;\nx = \"b\";",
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
    "question": "o.f() 返回什么？\nfunction f(this: { n: number }) {\n  return this.n;\n}\nconst o = { n: 3, f };\no.f();",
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
    "question": "S 的推断类型是什么？\ntype S = Exclude<\"a\" | \"b\" | \"c\", \"b\">;",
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
    "question": "v 的推断类型是什么？\nfunction first<T extends { length: number }>(x: T) {\n  return x.length;\n}\nconst v = first([1, 2]);",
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
    "question": "最后一行发生什么？\nfunction f(this: { n: number }) {\n  return this.n;\n}\nf();",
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
    "question": "result 的值是什么？\nconst nums = [1, 2, 3];\nconst result = nums.filter((n) => n > 1).length;",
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
    "question": "y 的推断类型是什么？\ntype Point = { x: number; y?: number };\nconst p: Point = { x: 1 };\nconst y = p.y?.toFixed(1);",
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
    "question": "value 的推断类型是什么？\nconst dict: { [key: string]: number | undefined } = {};\nconst value = dict.missing;",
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
    "question": "ro 包含哪些成员？\ntype M<T> = { readonly [K in keyof T]?: T[K] };\ntype ro = M<{ a: number }>;",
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
    "question": "P 的类型是什么？\ntype Base = { a: number; b?: string };\ntype P = Required<Base>;",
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
    "question": "T 的推断类型是什么？\ntype E<T> = T extends string | number ? T : never;\ntype T = E<boolean>;",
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
    "question": "U 的推断类型是什么？\ntype U = Uppercase<\"on\" | \"off\">;",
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
    "question": "K 的推断类型是什么？\ntype K = keyof { [key: string]: number };",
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
    "question": "T 的推断类型是什么？\nconst cfg = { retries: 3, mode: \"fast\" as const };\ntype T = typeof cfg;",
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
    "question": "最后一行发生什么？\nconst c = { port: 80, host: \"localhost\" } satisfies { port: number };\nc.port = \"80\";",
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
    "question": "最终 return 中 x 的类型是什么？\nfunction f(x: string | number | boolean) {\n  if (typeof x === \"string\" || typeof x === \"number\") return x;\n  return x;\n}",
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
    "question": "这段代码编译时发生什么？\nfunction isArr(x: unknown): x is number[] {\n  return Array.isArray(x) && x.every((n) => typeof n === \"number\");\n}\nlet v: unknown = [\"a\"];\nif (isArr(v)) v[0].toFixed(1);",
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
    "question": "默认分支中 sh 的类型是什么？\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number };\nfunction f(sh: Shape) {\n  switch (sh.kind) {\n    case \"circle\": return sh.r;\n    case \"square\": return sh.s;\n    default: return sh;\n  }\n}",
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
    "question": "最后一行发生什么？\nclass A {\n  protected x = 1;\n}\nconst a = new A();\na.x;",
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
    "question": "调用 run 时发生什么？\nabstract class Base {\n  abstract run(): void;\n  log() { console.log(\"ok\"); }\n}\nclass Impl extends Base {\n  run() { this.log(); }\n}\nnew Impl().run();",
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
    "question": "这个模块导出什么？\nexport const a = 1;\nconst b = 2;\nexport default a;",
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
    "question": "这个声明允许什么？\ndeclare module \"legacy-lib\" {\n  export function run(): void;\n}",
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
    "question": "o.value 等于什么？\nnamespace Utils {\n  export const value = 2;\n}\nconst o = { value: Utils.value };",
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
    "question": "这个配置下发生什么？\nconst x: number = 1;\n{\n  \"compilerOptions\": { \"strict\": true },\n  \"include\": [\"app.ts\"]\n}",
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
    "question": "`strict` 为 true 时发生什么？\nclass C {\n  x: number;\n}",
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
    "question": "`noUnusedLocals` 在此报告什么？\nconst used = 1;\nconst unused = 2;\nconsole.log(used);",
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
    "question": "`emitDeclarationOnly` 为 true 时为此文件生成什么？\nexport const n = 1;",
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
    "question": "被引用构建需要哪个项目设置？\nexport const build = true;\n{\n  \"compilerOptions\": { \"composite\": true }\n}",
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
    "question": "哪个命令增量构建此设置？\nexport const ready = true;\n{\n  \"files\": [],\n  \"references\": [{ \"path\": \"./app\" }]\n}",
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
    "question": "n 的推断类型是什么？\nfunction assertString(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new Error(\"bad\");\n}\nlet v: unknown = \"ok\";\nassertString(v);\nconst n = v.length;",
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
    "question": "node 的推断类型是什么？\ntype Node = { value: number; next?: Node };\nconst node: Node = { value: 1, next: { value: 2 } };",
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
    "question": "pair 推断为什么？\nfunction makePair<T>(a: T, b: T): [T, T] {\n  return [a, b];\n}\nconst pair = makePair(1, 2);",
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
    "question": "n 的上下文类型是什么？\nfunction run(cb: (n: number) => string) {}\nrun((n) => n.toFixed(1));",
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
    "question": "这段代码编译时发生什么？\ntype A = { kind: \"a\"; x: number };\ntype B = { kind: \"b\"; y: number };\nconst c: A & B = { kind: \"a\", x: 1, y: 2 };",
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
    "question": "v 的推断类型是什么？\nlet v = { status: \"ok\" };\nv.status = \"error\";",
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
    "question": "x 的值是什么？\nenum E { A = 1, B = A + 2 }\nconst x: E = E.B;",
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
    "question": "这段代码编译时发生什么？\nfunction exhaustive(x: \"a\" | \"b\"): never {\n  if (x === \"a\") throw new Error(\"a\");\n  if (x === \"b\") throw new Error(\"b\");\n}\nexhaustive(\"a\");",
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
    "question": "handler 的推断类型是什么？\ntype Handler = { (n: number): string };\nconst handler: Handler = (n) => n.toFixed(0);",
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
    "question": "这段代码编译时发生什么？\nfunction f(a?: number, b: number) {\n  return a + b;\n}",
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
    "question": "r 的推断类型是什么？\nfunction f(...rest: [string, number]) {\n  return rest;\n}\nconst r = f(\"a\", 1);",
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
    "question": "最后一行发生什么？\nfunction f(x: string): number;\nfunction f(x: number): string;\nfunction f(x: string | number): string | number {\n  return typeof x === \"string\" ? x.length : String(x);\n}\nconst r = f(true);",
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
    "question": "这段代码编译时发生什么？\ntype P = { x: number };\nconst p: P = { x: 1, y: 2 };",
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
    "question": "这段代码编译时发生什么？\nconst d: { [key: string]: number } = { a: 1 };\nd.b = \"2\";",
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
    "question": "R 的推断类型是什么？\ntype R = Readonly<Pick<{ a: number; b: string }, \"a\">>;",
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
    "question": "M 的推断类型是什么？\ntype M = { [K in \"a\" | \"b\"]: K };",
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
    "question": "U 的推断类型是什么？\ntype Unwrap<T> = T extends Array<infer E> ? E : T;\ntype U = Unwrap<string[]>;",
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
    "question": "P 的推断类型是什么？\ntype P = Capitalize<\"click\" | \"hover\">;",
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
    "question": "c 的推断类型是什么？\nconst c = { a: 1, b: \"x\" } satisfies Record<string, number | string>;",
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
    "question": "检查后 x 的类型是什么？\nfunction f(x: string | null) {\n  if (!x) return;\n  return x.length;\n}",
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
    "question": "这段代码编译时发生什么？\nfunction isDate(x: unknown): x is Date {\n  return x instanceof Date;\n}\nlet v: unknown = new Date();\nif (isDate(v)) v.toISOString();",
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
    "question": "r 的推断类型是什么？\ntype Msg = { type: \"text\"; body: string } | { type: \"image\"; url: string };\nfunction f(m: Msg) {\n  if (m.type === \"image\") return m.url;\n  return m.body;\n}\nconst r = f({ type: \"text\", body: \"hi\" });",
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
    "question": "最后一行发生什么？\nconst obj = {\n  n: 1,\n  get(this: { n: number }) { return this.n; }\n};\nconst get = obj.get;\nget();",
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
    "question": "total 的值是什么？\nfunction apply(cb: (n: number) => number) {\n  return cb(3);\n}\nconst total = apply((n) => n * n) + apply((n) => n + 1);",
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
    "question": "TypeScript 中的装饰器指的是什么？",
    "options": [
      "接口的类型别名",
      "禁用检查的编译器标志",
      "运行时断言库",
      "应用于类或成员以观察、修改或替换它的函数"
    ],
    "correctIndex": 3,
    "explanation": "装饰器是针对类、方法、访问器、字段或参数调用的表达式。它们在声明求值时运行，而非实例创建时。",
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
    "question": "上下文类型指的是什么？",
    "options": [
      "在调用处根据预期函数类型推断参数类型",
      "仅根据初始值推断变量类型",
      "把每个字面量转换为最宽原始类型",
      "根据文件名决定模块解析"
    ],
    "correctIndex": 0,
    "explanation": "函数表达式赋给有类型目标时，其参数从目标取类型。这就是回调参数常无需标注的原因。",
    "docUrl": "https://www.typescriptlang.org/docs/handbook/type-inference.html",
    "topics": [
      "inference",
      "function-types"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "p.name 的推断类型是什么？\nclass P {\n  constructor(public name: string) {}\n}\nconst p = new P(\"Ada\");\np.name;",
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
    "question": "最后一行发生什么？\nclass C {\n  readonly id = 1;\n}\nconst c = new C();\nc.id = 2;",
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
    "question": "最后一行发生什么？\nclass A {\n  private secret = 1;\n}\nconst a = new A();\na.secret;",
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
    "question": "log() 返回什么？\nclass A {\n  protected value = 7;\n}\nclass B extends A {\n  log() { return this.value; }\n}\nconsole.log(new B().log());",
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
    "question": "最后一行发生什么？\nclass A {\n  #count = 3;\n  get() { return this.#count; }\n}\nnew A().get();",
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
    "question": "编译此文件时发生什么？\nabstract class Shape {\n  abstract area(): number;\n}\nconst s = new Shape();",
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
    "question": "这段代码打印什么？\nabstract class Base {\n  abstract run(): number;\n  log() { return this.run(); }\n}\nclass Impl extends Base {\n  run() { return 5; }\n}\nconsole.log(new Impl().log());",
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
    "question": "这段代码记录什么？\nfunction mark(target: Function) { console.log(\"decorated\"); }\n@mark\nclass A {}\nnew A();",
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
    "question": "哪个 tsconfig 更改使此片段能编译？\nfunction sealed(target: Function) { return target; }\n@sealed\nclass A {}",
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
    "question": "运行时 n 的值是什么？\n// a.ts\nexport const n = 2;\n// b.ts\nimport { n } from \"./a\";\nconsole.log(n);",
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
    "question": "answer 的值是什么？\n// a.ts\nexport default 42;\n// b.ts\nimport result from \"./a\";\nconst answer = result;",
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
    "question": "b.ts 中发生什么？\n// a.ts\nexport const one = 1;\n// b.ts\nimport { two } from \"./a\";\nconsole.log(two);",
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
    "question": "value 的推断类型是什么？\ndeclare module \"legacy\" {\n  export function run(): number;\n}\nimport { run } from \"legacy\";\nconst value = run();",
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
    "question": "这个声明允许什么？\ndeclare const VERSION: string;\nconsole.log(VERSION.toUpperCase());",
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
    "question": "这打印什么？\nnamespace Utils {\n  export const double = (n: number) => n * 2;\n}\nconsole.log(Utils.double(3));",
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
    "question": "最后一行发生什么？\nnamespace Utils {\n  const secret = 1;\n  export const get = () => secret;\n}\nUtils.secret;",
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
    "question": "`compilerOptions.strict` 为 true 时此处发生什么？\nlet count: number = null;\nconsole.log(count);",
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
    "question": "子配置 extends 设 strict 为 true 的基配置时，此处发生什么？\nfunction identity(x) {\n  return x;\n}\nidentity(1);",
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
    "question": "启用 noImplicitAny 时哪一行是错误？\nfunction first(x) {\n  return x[0];\n}\nfirst([1]);",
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
    "question": "`target` 设为 ES5 时此行生成的 JavaScript 是什么？\nconst answer: number = 42;",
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
    "question": "`noEmit` 为 true 时编译此文件发生什么？\nexport const port = 8080;",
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
    "question": "`lib` 只设 ES2020 时此处发生什么？\nconst el = document.querySelector(\"p\");",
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
    "question": "`declaration` 为 true 时生成哪个 .d.ts 函数体？\nexport function greet(name: string): string {\n  return \"hi \" + name;\n}",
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
    "question": "`emitDeclarationOnly` 与 `declaration` 同为 true 时生成什么？\nexport const n: number = 1;",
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
    "question": "`composite` 为 true 时若文件不被 include 匹配可能出现什么错误？\nexport const value = 1;",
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
    "question": "根 tsconfig 引用 ./core 的复合项目时，`tsc --build` 做什么？\nimport { helper } from \"./core\";\nhelper();",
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
    "question": "`incremental` 为 true 时构建后会出现什么额外产物？\nexport const ready = true;",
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
    "question": "运行 `tsc --watch` 对此文件做什么？\nexport const value = 1;",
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
    "question": "最后一行 x 的类型是什么？\nfunction assertString(v: unknown): asserts v is string {\n  if (typeof v !== \"string\") throw new Error(\"bad\");\n}\nlet x: unknown = \"ok\";\nassertString(x);\nx.toUpperCase();",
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
    "question": "最后一行报告什么错误？\nfunction assertString(v: unknown): asserts v is string {\n  if (typeof v !== \"string\") throw new Error(\"bad\");\n}\nconst check = assertString;\nlet value: unknown = \"ok\";\ncheck(value);",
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
    "question": "first.value 的推断类型是什么？\ntype Node = { value: number; next: Node | null };\nconst first: Node = { value: 1, next: { value: 2, next: null } };\nfirst.value;",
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
    "question": "哪个值满足 Json？\ntype Json = string | number | boolean | null | Json[] | { [key: string]: Json };",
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
    "question": "tuple 的推断类型是什么？\nconst tuple = [1, \"a\"];",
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
    "question": "最后一行 x 的类型是什么？\nfunction f(x: string | number) {\n  if (typeof x === \"string\") return x.length;\n  return x;\n}",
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
    "question": "K 的类型是什么？\nconst config = { host: \"localhost\", port: 80 };\ntype K = keyof typeof config;",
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
    "question": "copy 的推断类型是什么？\nconst original = { id: 1 };\nconst copy: typeof original = { id: 2 };",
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
    "question": "最后一行发生什么？\nconst settings = { port: 80, host: \"localhost\" } satisfies { port: number };\nsettings.port = \"80\";",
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
    "question": "Result 的类型是什么？\ntype E<T> = T extends string ? \"yes\" : \"no\";\ntype Result = E<\"a\" | 1>;",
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
    "question": "Optional 的类型是什么？\ntype Optional<T> = { [K in keyof T]?: T[K] };\ntype Optional = Optional<{ a: number; b: string }>;",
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
    "question": "Picked 的类型是什么？\ntype Picked = Pick<{ a: number; b: string; c: boolean }, \"a\" | \"c\">;",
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
    "question": "result 的推断类型是什么？\nfunction identity<T>(value: T): T {\n  return value;\n}\nconst result = identity(\"hi\");",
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
    "question": "最后一行发生什么？\nfunction f(x: string): string;\nfunction f(x: number): number;\nfunction f(x: string | number) { return x; }\nf(true);",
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
    "question": "y 的推断类型是什么？\nfunction f(x: number, y?: number) {\n  return y;\n}\nconst y = f(1);",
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
    "question": "total 的推断类型是什么？\nfunction sum(...nums: number[]) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconst total = sum(1, 2, 3);",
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
    "question": "这段代码打印什么？\nenum Color { Red, Green }\nconsole.log(Color.Green);",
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
    "question": "dir 的类型是什么？\nconst dir = \"left\" as const;",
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
    "question": "最后一行 x 有何真？\nfunction fail(): never {\n  throw new Error(\"stop\");\n}\nconst x = fail();",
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
    "question": "返回表达式的推断类型是什么？\nfunction f(value: unknown) {\n  if (typeof value === \"number\") {\n    return value.toFixed(2);\n  }\n}",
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
    "question": "最后一行 shape 的类型是什么？\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number };\nfunction f(shape: Shape) {\n  if (shape.kind === \"circle\") return shape.r;\n  return shape;\n}",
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
    "question": "最后一行发生什么？\ninterface Config {\n  readonly port: number;\n}\nconst c: Config = { port: 80 };\nc.port = 90;",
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
  }
];

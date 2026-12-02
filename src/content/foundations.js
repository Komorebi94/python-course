export const foundations = [
  {
    id: 'basics',
    title: '基础语法',
    icon: 'terminal',
    group: '入门基础',
    description: '理解 Python 如何读取代码，以及名称、缩进和赋值的基本规则。',
    reference: 'lexical_analysis.html',
    topics: [
      ['indentation', '缩进与代码块', 'indentation suite 缩进', '冒号后开始一个复合语句的代码块。同一块内各行的缩进必须一致，通常用 4 个空格。', String.raw`score = 88
if score >= 60:
    print("及格")
    print("继续练习")
print("评分完成")`, '缩进是语法的一部分。混用制表符和空格可能触发 TabError。'],
      ['comments', '注释、编码与文档字符串', '# coding UTF-8 docstring', '被字符串包围的 # 是普通字符，其他位置的 # 引入行注释。模块、函数和类的首条语句若为字符串字面量，会成为文档字符串。源文件默认使用 UTF-8。', String.raw`# 示例：计算矩形面积
def area(width, height):
    """返回矩形面积。"""
    return width * height

print(area.__doc__)`, '需要显式声明源码编码时，在文件第一行或第二行使用编码注释。'],
      ['identifiers', '标识符、关键字与软关键字', 'identifier keyword softkeyword Unicode 保留字 match case type lazy 变量名', '标识符区分大小写，可含 Unicode 字母，下划线可出现在开头，数字可出现在后续位置。关键字不能用作普通名称，软关键字只在指定语法位置有特殊含义。', String.raw`import keyword

print(keyword.kwlist)
print(keyword.softkwlist)
lazy = "普通变量名"
计数 = 2
print(lazy, 计数)`, 'Python 3.15 的软关键字包括 match、case、_、type 和 lazy。标识符在解析时按 NFKC 规范化。'],
      ['continuation', '逻辑行与续行', 'line continuation 换行 分号 逻辑行', '圆括号、方括号和花括号内可直接换行，也允许注释。反斜杠用于显式续行，其后必须立即换行。同一逻辑行可用分号分隔简单语句。', String.raw`total = (
    10 + 20  # 括号内隐式续行
    + 30
)
value = 4 + \
    5
print(total, value)`],
      ['assignment', '赋值、链式与增强赋值', '= += -= *= /= //= %= **= @= <<= >>= &= ^= |= assignment 绑定', '赋值让名称绑定到对象，也可把值写入属性、下标或切片。链式赋值只计算一次右侧。增强赋值只求值一次目标，并可能原地修改对象。', String.raw`x = y = 0
numbers = [1]
alias = numbers
numbers += [2]
print(alias)  # [1, 2]
x += 3
print(x, y)`, '列表的 += 通常原地扩展，整数的 += 会把名称重新绑定到新结果。'],
      ['unpacking', '多目标赋值与星号解包', 'unpack swap * 解构 交换', '赋值右侧先求值，再按目标从左到右赋值。星号目标接收剩余元素组成的列表，每层目标列表最多有一个星号目标。', String.raw`first, *middle, last = [1, 2, 3, 4]
x, y = 10, 20
x, y = y, x
(name, age), active = (("Lin", 21), True)
print(first, middle, last, x, y, name)`],
      ['simple-statements', '表达式语句、del 与 pass', 'statement del pass 删除 占位', '单独写一个表达式会对它求值。del 可删除名称绑定、属性或容器元素。pass 是空操作，可用作待实现代码块的占位。', String.raw`def unfinished():
    pass

items = ["a", "b", "c"]
del items[1:]
label = "临时"
del label
print(items)`, 'del name 解除一个名称的绑定，其他名称仍可引用同一个对象。'],
      ['scopes', '作用域、global 与 nonlocal', 'LEGB global nonlocal scope 作用域 闭包 UnboundLocalError', '普通名称按局部、外层函数、模块全局、内置名称查找。函数内赋值通常创建局部绑定。global 指向模块绑定，nonlocal 指向最近的已有外层函数绑定。', String.raw`total = 0

def make_counter():
    count = 0

    def increment():
        nonlocal count
        global total
        count += 1
        total += 1
        return count

    return increment

counter = make_counter()
print(counter(), counter(), total)`, '方法体中的普通名称查找不会自动读取类命名空间。若同一函数中存在局部赋值，赋值前读取这个名称可能触发 UnboundLocalError。'],
      ['interactive', '脚本、交互模式与表达式输入', 'REPL __main__ compile exec eval single 顶层组件', '脚本按模块执行。交互解释器会显示非 None 的表达式结果。compile 的 exec、single 和 eval 模式分别解析语句序列、交互输入和单个表达式。', String.raw`statement = compile("x = 3", "<example>", "exec")
expression = compile("2 + 3", "<example>", "eval")
print(statement.co_names)
print(expression.co_consts)`],
    ],
  },
  {
    id: 'data',
    title: '数据类型与字面量',
    icon: 'database',
    group: '入门基础',
    description: '从数字、字符串和容器入手，掌握索引、切片与对象引用。',
    reference: 'datamodel.html',
    topics: [
      ['numbers', '整数、浮点数与复数', 'int float complex literals 进制 科学计数法 0b 0o 0x', '整数支持十进制、二进制、八进制和十六进制。浮点数可用科学计数法。虚部后缀是 j 或 J，数字字面量允许在规定位置用下划线分组。', String.raw`values = 1_000, 0b1010, 0o12, 0xA
temperature = -3.5
distance = 2.5e3
z = 2 + 3j
print(values, temperature, distance, z.real, z.imag)`, '负号是独立的一元运算符。float 用二进制近似表示，多数十进制小数会有舍入误差。'],
      ['booleans', 'True、False、None 与特殊单例', 'bool truthy falsy None Ellipsis ... NotImplemented 真值 空值', 'None 常表示缺省或没有结果。空容器、数字零和 None 为假，普通对象默认为真。Ellipsis 可写作三个点，NotImplemented 供运算协议表示未实现。', String.raw`print(bool([]), bool(0), bool("0"))  # False False True
result = None
print(result is None)  # True
print(... is Ellipsis)  # True`],
      ['strings', '字符串字面量、转义与原始字符串', 'str quote raw r string Unicode 三引号 转义', '单引号和双引号都可定义字符串，三引号允许直接包含换行。普通字符串可用反斜杠转义，r 前缀大多保留反斜杠。相邻的同类字符串字面量可以拼接。', String.raw`text = "第一行\n第二行"
path = r"C:\new\text.txt"
poem = """明月
清风"""
label = ("Py" "thon")
print(text, path, poem, label, sep="\n")`, '原始字符串不能以奇数个反斜杠结尾。'],
      ['f-strings', 'f-string 与格式说明符', 'f-string PEP 498 PEP 701 format !r !s !a 格式化', 'f 字符串在大括号中嵌入表达式。感叹号指定转换，冒号后是格式说明，双写大括号可输出字面大括号。表达式后加等号可同时输出源码和值。', String.raw`name, total, width = "Lin", 12.345, 8
print(f"{name!r} | {total:{width}.2f}")
print(f"{total=}")
print(f"{{{name}}}")`, 'f-string 在 3.6 引入，调试用的 = 在 3.8 引入。3.12 起替换字段允许复用外层引号、写注释和使用反斜杠。', '3.8'],
      ['bytes', '字节串、编码与解码', 'bytes bytearray memoryview encode decode b rb', 'b 前缀构造不可变的 bytes。字节串字面量只能直接写 ASCII，其他字节可用转义。str 在编码后得到字节，字节按匹配的编码解码后得到文本。', String.raw`header = b"PY\x00"
payload = "你好".encode("utf-8")
buffer = bytearray(header)
buffer[0] = 112
print(header[0], buffer, payload.decode("utf-8"))`],
      ['lists-tuples', '列表与元组', 'list tuple [] () sequence 列表 元组 容器', '列表是可变序列。元组由逗号构成，不含任何元素时写作 ()，只有一个元素时要保留尾逗号。元组不能替换元素，但仍可引用可变对象。', String.raw`items = ["甲", "乙"]
items.append("丙")
one = ("甲",)
pair = 10, 20
a, b = pair
print(items, one, a, b)`],
      ['mappings-sets', '字典、集合与哈希', 'dict set frozenset hash 字典 映射 集合', '字典把可哈希的键关联到值，迭代保持插入顺序。集合保存互异的可哈希元素，不保证顺序。{} 是空字典，空集合用 set()。', String.raw`counts = {"a": 2, "b": 1}
counts["a"] += 1
labels = {"a", "b", "a"}
frozen = frozenset(labels)
print(counts["a"], "b" in frozen, len(labels))`, '列表不可哈希。元组只有在各元素都可哈希时才能用作字典键。'],
      ['index-slice', '索引、切片与切片赋值', 'index slice [start:stop:step] subscript 负索引', '序列从 0 开始索引，-1 指向最后一项。切片包含起点而排除终点，可省略边界或使用负步长。对列表切片赋值可以一次替换一段内容。', String.raw`items = [0, 1, 2, 3, 4, 5]
print(items[-1], items[1:5:2], items[::-1])
items[1:3] = [10, 20, 30]
print(items)`, '单个索引越界会报 IndexError，普通切片会自动裁剪。切片步长不能为 0。'],
      ['mutability', '对象身份、可变性与浅拷贝', 'identity mutable immutable id copy reference alias 对象 引用', '赋值创建绑定。两个名称可能指向同一个对象。列表的浅拷贝创建外层容器，其中的元素对象仍可共享。', String.raw`original = [[1], [2]]
alias = original
shallow = original[:]
shallow[0].append(9)
print(original)             # [[1, 9], [2]]
print(alias is original)   # True
print(shallow is original) # False`],
      ['input-output', '常用内置函数与类型转换', 'print input type isinstance len int str float list range', 'print 将对象转成文本输出。input 返回字符串。int、float、str、list 等可以把符合要求的值转换为目标类型。isinstance 可判断对象是否属于某类或其子类。', String.raw`raw = "42"
number = int(raw)
print("结果", number, sep=" = ")
print(type(number).__name__, isinstance(number, int))
print(len(list(range(3))))`],
      ['t-strings', 't-string 模板字面量', 't-string PEP 750 Template Interpolation rt tr 字符串模板', 't 前缀构造 Template 对象，保留静态文本和插值结构。可以读取表达式的值、转换标记及格式说明，由调用方决定如何渲染。', String.raw`name, amount = "Ada", 12.5
template = t"{name!r} 支付了 {amount:.2f} 元"
print(template.strings)
print(template.values)
print(template.interpolations[1].format_spec)`, '插值表达式在创建模板时求值，格式说明留给后续处理逻辑。', '3.14'],
      ['frozendict', '不可变字典与自定义哨兵', 'frozendict sentinel PEP 814 PEP 661 字典 哨兵', 'frozendict 是不可变映射，内容可哈希时可用作键。sentinel 创建可用 is 区分的唯一标记，适合把未传参数与显式传入 None 区分开。', String.raw`settings = frozendict({"theme": "light"})
MISSING = sentinel("MISSING")

def choose(value=MISSING):
    return settings["theme"] if value is MISSING else value

print(choose(), choose(None))
print({settings: "profile"}[settings])`, '不可变映射仍可能引用可变值，这时映射本身不可哈希。', '3.15'],
    ],
  },
  {
    id: 'expressions',
    title: '运算符与表达式',
    icon: 'branch',
    group: '入门基础',
    description: '查阅运算符、优先级、比较规则和常用的表达式写法。',
    reference: 'expressions.html',
    topics: [
      ['arithmetic', '算术、取整、取模与幂', '+ - * / // % ** @ arithmetic 整除 矩阵', '除法 / 对内置整数产生浮点数。地板除 // 向下取整，% 是与地板除配合的余数。** 表示幂运算。@ 是矩阵乘法协议运算符。', String.raw`print(7 / 3, 7 // 3, 7 % 3)
print(-7 // 3, -7 % 3)     # -3 2
print(2 ** 3 ** 2)        # 512
print(-2 ** 2, (-2) ** 2) # -4 4`],
      ['bitwise', '位运算与移位', '& | ^ ~ << >> bitwise 二进制 位掩码', '整数的 &、|、^ 分别按位与、或、异或。~x 等于 -x - 1。左移 n 位相当于乘以 2 的 n 次方，右移相当于对该因子向下整除。', String.raw`flags = 0b1010
mask = 0b0010
print(bool(flags & mask))
print(bin(flags | 1), bin(flags ^ mask))
print(1 << 3, -8 >> 2, ~3)`],
      ['comparison', '比较、成员判断与身份判断', '< <= > >= == != is is not in not in comparison 相等', '== 比较值，is 比较对象身份，in 检查成员。比较运算可连写，如 low < x <= high，中间表达式只求值一次。字典的 in 检查键。', String.raw`a = [1, 2]
b = [1, 2]
print(a == b, a is b)                # True False
print(0 < len(a) <= 3)                # True
print(1 in a, "x" not in {"y": 1})   # True True`],
      ['logical', '逻辑运算与短路求值', 'and or not boolean short circuit 布尔', 'and 在左侧为假时返回左侧，否则返回右侧。or 在左侧为真时返回左侧，否则返回右侧。not 返回取反后的布尔值。', String.raw`items = []
label = "" or "默认名称"
print(items and items[0])  # []
print(label, not items)
items = [5]
print(items and items[0])  # 5`],
      ['conditional-expression', '条件表达式', 'ternary x if cond else y 三元', '条件表达式先计算条件，且只计算被选中的分支。它在需要内联得到某个值时尤其简洁。', String.raw`score = 75
status = "通过" if score >= 60 else "重试"
print(status)`],
      ['walrus', '赋值表达式', ':= walrus 海象 命名表达式', ':= 把值绑定给某个名称，并让这个值作为表达式的结果。有些使用位置必须加括号，目标必须是简单名称。', String.raw`words = ["a", "python", "syntax"]
long_words = [word for word in words if (size := len(word)) > 3]
if (count := len(long_words)) > 0:
    print(count, long_words)`, '推导式中的 := 通常绑定在包含该推导式的作用域中。推导式迭代目标不能与 := 的目标冲突。', '3.8'],
      ['primaries', '属性、下标与调用', 'attribute subscription call . [] () * ** primary 求值 order', '点号执行属性访问，方括号执行下标或切片，圆括号调用可调用对象。调用实参可按位置、按关键字传递，也可用 * 和 ** 展开。', String.raw`text = "python"
formatter = text.upper
print(formatter())
values = [3, 1, 2]
print(sorted(values, **{"reverse": True}))
print(*values, sep=" / ")`],
      ['multi-subscript', '多项下标与星号下标', 'subscription tuple __getitem__ __class_getitem__ starred subscript slice 多维下标 PEP 646', '方括号中用逗号分隔多个项时，Python 会把它们组成元组作为一个键传入。每一项可为切片；星号可以把可迭代对象展开到键元组中。', String.raw`class Grid:
    def __getitem__(self, key):
        return key

grid = Grid()
columns = [1, 2]
print(grid[0, 1:3])
print(grid["row", *columns])`, '普通列表只支持整数或切片作为下标。多项下标常见于自定义容器和多维数组。', '3.11'],
      ['precedence', '运算优先级与求值次序', 'precedence associativity order 优先级 结合性', '从高到低依次是原子表达式与括号、主表达式、await、幂、一元运算、乘除取模、加减、移位、位与、位异或、位或、比较、not、and、or、条件表达式、lambda、:=。', String.raw`print(2 + 3 * 4, (2 + 3) * 4)
print(2 ** -2, -2 ** 2)
print(1 | 2 & 4)  # 1
print(False or True and False)`, '常见二元运算按从左到右结合，幂和条件表达式按从右到左结合。通常按从左到右求值，赋值先计算右侧。'],
    ],
  },
]

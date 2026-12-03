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
# 88 满足条件，所以先输出“及格”和“继续练习”，再执行块外的语句。
if score >= 60:
    # 同一缩进的两行只在及格时执行。
    print("及格")
    print("继续练习")
# 退回顶层缩进后，无论是否及格都会执行。
print("评分完成")`, '缩进是语法的一部分。混用制表符和空格可能触发 TabError。'],
      ['comments', '注释、编码与文档字符串', '# coding UTF-8 docstring', '被字符串包围的 # 是普通字符，其他位置的 # 引入行注释。模块、函数和类的首条语句若为字符串字面量，会成为文档字符串。源文件默认使用 UTF-8。', String.raw`# 示例：计算矩形面积
def area(width, height):
    """返回矩形面积。"""
    return width * height

# 函数开头的字符串可以通过 __doc__ 读取。
# 通过函数对象读取文档字符串，这一行会显示“返回矩形面积。”。
print(area.__doc__)`, '需要显式声明源码编码时，在文件第一行或第二行使用编码注释。'],
      ['identifiers', '标识符、关键字与软关键字', 'identifier keyword softkeyword Unicode 保留字 match case type lazy 变量名', '标识符区分大小写，可含 Unicode 字母，下划线可出现在开头，数字可出现在后续位置。关键字不能用作普通名称，软关键字只在指定语法位置有特殊含义。', String.raw`import keyword

# kwlist 列出保留关键字，softkwlist 列出只在特定位置有特殊含义的名称。
print(keyword.kwlist)
print(keyword.softkwlist)
# 软关键字在普通赋值中仍可以作变量名。
lazy = "普通变量名"
计数 = 2
print(lazy, 计数)`, 'Python 3.15 的软关键字包括 match、case、_、type 和 lazy。标识符在解析时按 NFKC 规范化。'],
      ['continuation', '逻辑行与续行', 'line continuation 换行 分号 逻辑行', '圆括号、方括号和花括号内可直接换行，也允许注释。反斜杠用于显式续行，其后必须立即换行。同一逻辑行可用分号分隔简单语句。', String.raw`total = (
    10 + 20  # 括号内隐式续行
    + 30
)
# 反斜杠必须紧贴本行末尾，下一行接着写表达式。
value = 4 + \
    5
# 两处跨行的加法分别算出 60 和 9。
print(total, value)`],
      ['assignment', '赋值、链式与增强赋值', '= += -= *= /= //= %= **= @= <<= >>= &= ^= |= assignment 绑定', '赋值让名称绑定到对象，也可把值写入属性、下标或切片。链式赋值只计算一次右侧。增强赋值只求值一次目标，并可能原地修改对象。', String.raw`x = y = 0
numbers = [1]
alias = numbers
# 列表原地扩展，alias 也能看到新增元素。
numbers += [2]
print(alias)  # [1, 2]
# 整数不可变，只有 x 重新绑定到 3。
x += 3
# y 依然引用初始整数 0，这里输出 3 0。
print(x, y)`, '列表的 += 通常原地扩展，整数的 += 会把名称重新绑定到新结果。'],
      ['unpacking', '多目标赋值与星号解包', 'unpack swap * 解构 交换', '赋值右侧先求值，再按目标从左到右赋值。星号目标接收剩余元素组成的列表，每层目标列表最多有一个星号目标。', String.raw`# 头尾各取一项，星号目标收集中间元素。
first, *middle, last = [1, 2, 3, 4]
x, y = 10, 20
# 先取右侧的旧值，再交换两个名称的绑定。
x, y = y, x
# 先从外层取出二元组和 True，再把二元组拆成 name 和 age。
(name, age), active = (("Lin", 21), True)
print(first, middle, last, x, y, name)`],
      ['simple-statements', '表达式语句、del 与 pass', 'statement del pass 删除 占位', '单独写一个表达式会对它求值。del 可删除名称绑定、属性或容器元素。pass 是空操作，可用作待实现代码块的占位。', String.raw`def unfinished():
    # 函数体不能为空，先用 pass 占位。
    pass

items = ["a", "b", "c"]
# 删除索引 1 起的所有元素，原列表只留下 "a"。
del items[1:]
label = "临时"
# 这里解除 label 的绑定，后续读取它会引发 NameError。
del label
print(items)`, 'del name 解除一个名称的绑定，其他名称仍可引用同一个对象。'],
      ['scopes', '作用域、global 与 nonlocal', 'LEGB global nonlocal scope 作用域 闭包 UnboundLocalError', '普通名称按局部、外层函数、模块全局、内置名称查找。函数内赋值通常创建局部绑定。global 指向模块绑定，nonlocal 指向最近的已有外层函数绑定。', String.raw`# total 记录所有计数器合计被调用了几次。
total = 0

def make_counter():
    # 每个计数器都有自己的 count，记录它被调用了几次。
    count = 0

    def increment():
        # nonlocal 让下面的 += 更新外层函数里的 count。
        nonlocal count
        # global 让下面的 += 更新模块里的 total。
        global total
        # 第一次调用后，两个值都是 1。第二次调用接着这两个值继续加。
        count += 1
        total += 1
        # 返回当前计数器的次数。共享的模块总数可单独通过 total 读取。
        return count

    # 返回的函数仍能访问这次创建的 count，这就是闭包。
    return increment

# 此时得到的是 increment 函数，到下面写 counter() 才开始计数。
counter = make_counter()
# 参数从左到右求值，两次调用后才读取 total，输出 1 2 2。
# 本例执行完后，再新建一个计数器并调用一次。新计数器返回 1，总数会达到 3。
print(counter(), counter(), total)`, '方法体中的普通名称查找不会自动读取类命名空间。若同一函数中存在局部赋值，赋值前读取这个名称可能触发 UnboundLocalError。'],
      ['interactive', '脚本、交互模式与表达式输入', 'REPL __main__ compile exec eval single 顶层组件', '脚本按模块执行。交互解释器会显示非 None 的表达式结果。compile 的 exec、single 和 eval 模式分别解析语句序列、交互输入和单个表达式。', String.raw`# exec 模式接受赋值语句，eval 模式接受单个表达式。
statement = compile("x = 3", "<example>", "exec")
expression = compile("2 + 3", "<example>", "eval")
# compile 只生成代码对象，这里查看其中记录的名称和常量。
print(statement.co_names)
# 编译器把 2 + 3 折叠为常量 5，可在 co_consts 中看到。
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
      ['numbers', '整数、浮点数与复数', 'int float complex literals 进制 科学计数法 0b 0o 0x', '整数支持十进制、二进制、八进制和十六进制。浮点数可用科学计数法。虚部后缀是 j 或 J，数字字面量允许在规定位置用下划线分组。', String.raw`# 后三个字面量分别用二、八、十六进制写出整数 10。
values = 1_000, 0b1010, 0o12, 0xA
temperature = -3.5
# e3 表示乘以 10 的三次方，结果是浮点数 2500.0。
distance = 2.5e3
# j 标记虚数部分，z.real 和 z.imag 分别读出 2.0 和 3.0。
z = 2 + 3j
print(values, temperature, distance, z.real, z.imag)`, '负号是独立的一元运算符。float 用二进制近似表示，多数十进制小数会有舍入误差。'],
      ['booleans', 'True、False、None 与特殊单例', 'bool truthy falsy None Ellipsis ... NotImplemented 真值 空值', 'None 常表示缺省或没有结果。空容器、数字零和 None 为假，普通对象默认为真。Ellipsis 可写作三个点，NotImplemented 供运算协议表示未实现。', String.raw`# 数字 0 为假，非空字符串 "0" 为真。
print(bool([]), bool(0), bool("0"))  # False False True
result = None
# is 检查对象身份，适合判断是否为某个单例。
print(result is None)  # True
# 三个点是 Ellipsis 的字面写法，两边引用同一个对象。
print(... is Ellipsis)  # True`],
      ['strings', '字符串字面量、转义与原始字符串', 'str quote raw r string Unicode 三引号 转义', '单引号和双引号都可定义字符串，三引号允许直接包含换行。普通字符串可用反斜杠转义，r 前缀大多保留反斜杠。相邻的同类字符串字面量可以拼接。', String.raw`# 普通字符串把 \n 解析成换行，原始字符串保留它。
text = "第一行\n第二行"
path = r"C:\new\text.txt"
poem = """明月
清风"""
# 相邻的 "Py" 和 "thon" 会合成一个 "Python"。
label = ("Py" "thon")
print(text, path, poem, label, sep="\n")`, '原始字符串不能以奇数个反斜杠结尾。'],
      ['f-strings', 'f-string 与格式说明符', 'f-string PEP 498 PEP 701 format !r !s !a 格式化', 'f 字符串在大括号中嵌入表达式。感叹号指定转换，冒号后是格式说明，双写大括号可输出字面大括号。表达式后加等号可同时输出源码和值。', String.raw`name, total, width = "Lin", 12.345, 8
# !r 调用 repr，金额至少占 width 个字符，保留两位小数。
print(f"{name!r} | {total:{width}.2f}")
# 等号写在替换字段内会把表达式名一起显示，得到 total=12.345。
print(f"{total=}")
# 两侧各用一对大括号，在名字外输出字面大括号。
print(f"{{{name}}}")`, 'f-string 在 3.6 引入，调试用的 = 在 3.8 引入。3.12 起替换字段允许复用外层引号、写注释和使用反斜杠。', '3.8'],
      ['bytes', '字节串、编码与解码', 'bytes bytearray memoryview encode decode b rb', 'b 前缀构造不可变的 bytes。字节串字面量只能直接写 ASCII，其他字节可用转义。str 在编码后得到字节，字节按匹配的编码解码后得到文本。', String.raw`header = b"PY\x00"
payload = "你好".encode("utf-8")
# 创建可修改的字节副本，原来的 header 仍是不可变字节串。
buffer = bytearray(header)
buffer[0] = 112
# header 的首字节是整数 80，buffer 的首字节改成了小写 p，decode 把字节转回“你好”。
print(header[0], buffer, payload.decode("utf-8"))`],
      ['lists-tuples', '列表与元组', 'list tuple [] () sequence 列表 元组 容器', '列表是可变序列。元组由逗号构成，不含任何元素时写作 ()，只有一个元素时要保留尾逗号。元组不能替换元素，但仍可引用可变对象。', String.raw`items = ["甲", "乙"]
items.append("丙")
# 单元素元组需要尾逗号，多元素元组可省略括号。
one = ("甲",)
pair = 10, 20
a, b = pair
# append 把“丙”加到列表末尾，解包后的 a 和 b 分别是 10、20。
print(items, one, a, b)`],
      ['mappings-sets', '字典、集合与哈希', 'dict set frozenset hash 字典 映射 集合', '字典把可哈希的键关联到值，迭代保持插入顺序。集合保存互异的可哈希元素，不保证顺序。{} 是空字典，空集合用 set()。', String.raw`counts = {"a": 2, "b": 1}
counts["a"] += 1
# 集合自动去重，frozenset 生成不可变集合。
labels = {"a", "b", "a"}
frozen = frozenset(labels)
# a 的计数加到 3，冻结集合含有 b，去重后有两项，所以输出 3 True 2。
print(counts["a"], "b" in frozen, len(labels))`, '列表不可哈希。元组只有在各元素都可哈希时才能用作字典键。'],
      ['index-slice', '索引、切片与切片赋值', 'index slice [start:stop:step] subscript 负索引', '序列从 0 开始索引，-1 指向最后一项。切片包含起点而排除终点，可省略边界或使用负步长。对列表切片赋值可以一次替换一段内容。', String.raw`items = [0, 1, 2, 3, 4, 5]
# 取最后一项、索引 1 和 3 的元素，以及逆序列表。
print(items[-1], items[1:5:2], items[::-1])
# 用三个元素替换索引 1 和 2 的两项，列表会变长。
items[1:3] = [10, 20, 30]
# 索引 3 原来的元素向右移动一格，结果是 [0, 10, 20, 30, 3, 4, 5]。
print(items)`, '单个索引越界会报 IndexError，普通切片会自动裁剪。切片步长不能为 0。'],
      ['mutability', '对象身份、可变性与浅拷贝', 'identity mutable immutable id copy reference alias 对象 引用', '赋值创建绑定。两个名称可能指向同一个对象。列表的浅拷贝创建外层容器，其中的元素对象仍可共享。', String.raw`original = [[1], [2]]
alias = original
# 完整切片新建外层列表，内层两项仍指向 original 里的对象。
shallow = original[:]
# 两个外层列表共享内层列表，修改会反映到 original。
shallow[0].append(9)
print(original)             # [[1, 9], [2]]
print(alias is original)   # True
print(shallow is original) # False`],
      ['input-output', '常用内置函数与类型转换', 'print input type isinstance len int str float list range', 'print 将对象转成文本输出。input 返回字符串。int、float、str、list 等可以把符合要求的值转换为目标类型。isinstance 可判断对象是否属于某类或其子类。', String.raw`raw = "42"
number = int(raw)
print("结果", number, sep=" = ")
# type 给出实际类型，isinstance 判断它是否属于 int，所以输出 int True。
print(type(number).__name__, isinstance(number, int))
# range 产生 0、1、2，转成列表后用 len 统计项数。
print(len(list(range(3))))`],
      ['t-strings', 't-string 模板字面量', 't-string PEP 750 Template Interpolation rt tr 字符串模板', 't 前缀构造 Template 对象，保留静态文本和插值结构。可以读取表达式的值、转换标记及格式说明，由调用方决定如何渲染。', String.raw`name, amount = "Ada", 12.5
# 创建模板时计算插值，静态文本和插值值分别保存。
template = t"{name!r} 支付了 {amount:.2f} 元"
print(template.strings)
# 原始插值值是 ("Ada", 12.5)，引号转换和小数格式留在插值对象上。
print(template.values)
# 第二个插值保留了格式说明 .2f，等待渲染时使用。
print(template.interpolations[1].format_spec)`, '插值表达式在创建模板时求值，格式说明留给后续处理逻辑。', '3.14'],
      ['frozendict', '不可变字典与自定义哨兵', 'frozendict sentinel PEP 814 PEP 661 字典 哨兵', 'frozendict 是不可变映射，内容可哈希时可用作键。sentinel 创建可用 is 区分的唯一标记，适合把未传参数与显式传入 None 区分开。', String.raw`settings = frozendict({"theme": "light"})
MISSING = sentinel("MISSING")

def choose(value=MISSING):
    # 省略参数时才读默认主题，显式传入 None 会保留。
    return settings["theme"] if value is MISSING else value

# 首次调用使用默认主题，第二次显式传入 None，因此先输出 light None。
print(choose(), choose(None))
# 这个映射只包含可哈希的字符串，因此可以作字典键。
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
# 向下取整得到 -3，余数满足 -7 = (-3) * 3 + 2。
print(-7 // 3, -7 % 3)     # -3 2
# 先算 3 ** 2，再算 2 的九次方。
print(2 ** 3 ** 2)        # 512
# 前者给 2 的平方加负号，括号写法先取 -2，再求平方。
print(-2 ** 2, (-2) ** 2) # -4 4`],
      ['bitwise', '位运算与移位', '& | ^ ~ << >> bitwise 二进制 位掩码', '整数的 &、|、^ 分别按位与、或、异或。~x 等于 -x - 1。左移 n 位相当于乘以 2 的 n 次方，右移相当于对该因子向下整除。', String.raw`flags = 0b1010
mask = 0b0010
# 与掩码按位相与，检查从右数第二位是否为 1。
print(bool(flags & mask))
# | 置位，^ 翻转掩码选中的位。
print(bin(flags | 1), bin(flags ^ mask))
# 左移三位得到 8，-8 右移两位得到 -2，按位取反 ~3 得到 -4。
print(1 << 3, -8 >> 2, ~3)`],
      ['comparison', '比较、成员判断与身份判断', '< <= > >= == != is is not in not in comparison 相等', '== 比较值，is 比较对象身份，in 检查成员。比较运算可连写，如 low < x <= high，中间表达式只求值一次。字典的 in 检查键。', String.raw`a = [1, 2]
b = [1, 2]
# 两个列表的元素相等，各自拥有独立的对象身份。
print(a == b, a is b)                # True False
# 链式比较只调用一次 len(a)。
print(0 < len(a) <= 3)                # True
# in 检查列表元素，字典上的 not in 检查键是否缺失。
print(1 in a, "x" not in {"y": 1})   # True True`],
      ['logical', '逻辑运算与短路求值', 'and or not boolean short circuit 布尔', 'and 在左侧为假时返回左侧，否则返回右侧。or 在左侧为真时返回左侧，否则返回右侧。not 返回取反后的布尔值。', String.raw`items = []
# 空字符串为假，所以 or 取右侧的默认名称。
label = "" or "默认名称"
# 空列表为假，and 直接返回它，跳过可能越界的索引。
print(items and items[0])  # []
print(label, not items)
items = [5]
print(items and items[0])  # 5`],
      ['conditional-expression', '条件表达式', 'ternary x if cond else y 三元', '条件表达式先计算条件，且只计算被选中的分支。它在需要内联得到某个值时尤其简洁。', String.raw`score = 75
# 先判断分数，再用选中的结果给 status 赋值。
status = "通过" if score >= 60 else "重试"
# 75 大于 60，这次只计算和输出“通过”。分数低于 60 时才取“重试”。
print(status)`],
      ['walrus', '赋值表达式', ':= walrus 海象 命名表达式', ':= 把值绑定给某个名称，并让这个值作为表达式的结果。有些使用位置必须加括号，目标必须是简单名称。', String.raw`words = ["a", "python", "syntax"]
# := 把当前单词的长度存入 size，同时拿它与 3 比较。
long_words = [word for word in words if (size := len(word)) > 3]
# 保存筛选结果的数量，进入分支后可以直接使用 count。
if (count := len(long_words)) > 0:
    # 长度分别是 1、6、6，筛选后只留下 python 和 syntax，count 为 2。
    print(count, long_words)`, '推导式中的 := 通常绑定在包含该推导式的作用域中。推导式迭代目标不能与 := 的目标冲突。', '3.8'],
      ['primaries', '属性、下标与调用', 'attribute subscription call . [] () * ** primary 求值 order', '点号执行属性访问，方括号执行下标或切片，圆括号调用可调用对象。调用实参可按位置、按关键字传递，也可用 * 和 ** 展开。', String.raw`text = "python"
# 先取得绑定到 text 的方法，再用括号调用。
formatter = text.upper
print(formatter())
values = [3, 1, 2]
# ** 展开为关键字参数，* 将列表元素展开为位置参数。
print(sorted(values, **{"reverse": True}))
# print 收到三个独立的数字，用 sep 将它们连接成 3 / 1 / 2。
print(*values, sep=" / ")`],
      ['multi-subscript', '多项下标与星号下标', 'subscription tuple __getitem__ __class_getitem__ starred subscript slice 多维下标 PEP 646', '方括号中用逗号分隔多个项时，Python 会把它们组成元组作为一个键传入。每一项可为切片；星号可以把可迭代对象展开到键元组中。', String.raw`class Grid:
    def __getitem__(self, key):
        # 原样返回键，方便观察方括号里的内容如何被传入。
        return key

grid = Grid()
columns = [1, 2]
# 第一个键含切片对象，第二个键是 ("row", 1, 2)。
# 1:3 先构造 slice(1, 3, None)，和整数 0 一起放进键元组。
print(grid[0, 1:3])
print(grid["row", *columns])`, '普通列表只支持整数或切片作为下标。多项下标常见于自定义容器和多维数组。', '3.11'],
      ['precedence', '运算优先级与求值次序', 'precedence associativity order 优先级 结合性', '从高到低依次是原子表达式与括号、主表达式、await、幂、一元运算、乘除取模、加减、移位、位与、位异或、位或、比较、not、and、or、条件表达式、lambda、:=。', String.raw`# 括号让 (2 + 3) 先算，左边则先算乘法。
print(2 + 3 * 4, (2 + 3) * 4)
# 负号在幂的右侧属于指数，在左侧作用于幂运算结果。
print(2 ** -2, -2 ** 2)
print(1 | 2 & 4)  # 1
# and 优先结合，先算 True and False，整个表达式得到 False。
print(False or True and False)`, '常见二元运算按从左到右结合，幂和条件表达式按从右到左结合。通常按从左到右求值，赋值先计算右侧。'],
    ],
  },
]

export const foundationVariants = {
  indentation: ['多行代码块与同行简单语句', '同行代码块可包含由分号分隔的简单语句。嵌套 if、for 等复合语句时需要换行并缩进。', String.raw`ready = True
if ready:
    print("准备")
    print("开始")
# 两条简单语句都属于这一行的 if。
if ready: print("准备"); print("开始")

if ready:
    # 内层 if 需要单独换行，它的代码块再多缩进一级。
    if 2 > 1:
        # 外内两层条件都成立，才会输出这一行。
        print("嵌套分支")`],
  comments: ['行尾注释、文档字符串与编码声明', '行注释只留在源码里。函数首句的字符串可由 help() 或 __doc__ 读取。文件首行若是 shebang，编码声明可以写在第二行。', String.raw`#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# 前两行分别选择脚本解释器和声明源码编码。下面的行尾注释只供阅读。
limit = 3  # 允许三次重试

def retries():
    "返回允许的重试次数。"
    return limit

# 这里打印函数的文档字符串。
print(retries.__doc__)`],
  identifiers: ['普通名称、约定与软关键字', '单下划线常用作忽略值或内部名称。match、case、type 和 lazy 在普通赋值位置仍可当变量名。', String.raw`_, total = ("忽略", 42)
_internal = 2
# 在赋值位置，这些软关键字仍然是普通名称。
match, case, type, lazy = range(4)
# range(4) 按顺序给四个名称赋值，所以最后四项是 0、1、2、3。
print(total, _internal, match, case, type, lazy)`],
  continuation: ['括号续行、反斜杠与分号', '表达式可加括号实现隐式续行，避免尾随反斜杠。分号会在同一逻辑行分隔语句。', String.raw`# 括号内的换行仍属于同一个表达式。
a = (
    12
    + 3
)
b = 12 + \
    3
# 一行中的两次赋值由分号分隔。
x = 1; y = 2
# 两种续行都算出 15，输出 True 3，其中 3 来自 x + y。
print(a == b, x + y)`],
  assignment: ['链式赋值、独立赋值与增强赋值', '链式赋值会共享右侧对象。列表的 += 可原地扩展，普通的 + 会创建新列表。', String.raw`# 两个名称共享列表，原地扩展后都能看到新元素。
left = right = []
left += [1]
print(right)  # [1]

# 两个 [] 分别创建列表，接下来 right 读到的是自己的空列表。
left, right = [], []
# + 得到新列表，再把 left 绑定到它。
left = left + [1]
print(right)  # []`],
  unpacking: ['精确匹配、单元素和星号目标', '无星号时，两边元素数必须匹配。星号目标可放在开头、中间或结尾，接收列表。', String.raw`a, b = (1, 2)
[x, y] = (1, 2)
# 尾逗号让 only 成为解包目标，取得列表里的 9。
only, = [9]
# 星号放在哪一边，哪一边就收集剩余项。
*front, end = range(4)
first, *rest = range(4)
# front 收集 [0, 1, 2]，rest 收集 [1, 2, 3]，分别留下边界项 3 和 0。
print(a, b, x, y, only, front, end, first, rest)`],
  'simple-statements': ['空操作、删除元素与删除属性', 'pass 常用于空分支或空类体。Ellipsis 表达式也可填充代码块。del 的行为取决于目标种类。', String.raw`class Pending:
    # 用 pass 定义一个暂时没有内容的类。
    pass

def stub():
    ...

obj = Pending()
obj.note = "临时"
data = {"draft": 1, "published": 2}
# 同一条 del 可以删除一个属性和一项字典键值对。
del obj.note, data["draft"]
# hasattr 返回 False，字典只留下 published 对应的条目。
print(hasattr(obj, "note"), data)`],
  scopes: ['局部状态、闭包状态与模块状态', '普通赋值绑定局部变量。nonlocal 改写外层函数绑定。对外层列表执行 append 属于修改对象，可以直接引用外层名称。', String.raw`state = 10

def local():
    # 这个 state 属于 local() 自己的局部作用域。
    state = 20
    return state

def counter():
    count = 0
    history = []

    def step():
        nonlocal count
        count += 1
        # append 修改列表内容，可以直接使用外层名称。
        history.append(count)
        # 返回当前列表的浅拷贝，后续追加不会影响它。
        return history[:]

    return step

step = counter()
print(local(), state)
# 两次 step 依次返回 [1] 和 [1, 2]。浅拷贝让第一份结果保留了当时的内容。
print(step(), step())`],
  interactive: ['文件、交互输入与单表达式入口', '脚本可包含多条语句。交互模式会回显非 None 的表达式结果。表达式解析模式要求整个输入产生一个表达式。', String.raw`import ast

# 只解析源码，打印三种模式生成的语法树根节点类型。
for source, mode in [("x = 3", "exec"), ("2 + 3", "single"), ("2 + 3", "eval")]:
    # 三种模式的根节点依次是 Module、Interactive 和 Expression。
    print(mode, type(ast.parse(source, mode=mode)).__name__)`],
  numbers: ['数字字面量与构造函数', '不同进制的字面量可表示同一个整数。int(text, base) 用于解析文本。复数可由虚数字面量或 complex 构造。', String.raw`# 三种字面量和按二进制解析的字符串都表示 10。
print(0b1010 == 0o12 == 0xA == int("1010", 2))
print(.5 == 0.5 == 5e-1)
print(3 + 4j == complex(3, 4))
# 下划线方便按组读数字，实际整数值是 1000000。
print(1_000_000)`],
  booleans: ['真值检测与缺省值检测', 'if value 会把空容器和零视为假。value is None 只识别缺省标记，适合保留 0 和空字符串。', String.raw`for value in (None, 0, "", [], 7):
    # 许多值转成布尔值都是 False，只有 None 通过身份检查。
    # repr 会给空字符串显示引号，便于把每行的原值和后面两个判断结果对上。
    print(repr(value), bool(value), value is None)`],
  strings: ['引号组合、隐式拼接与 Unicode 转义', '可选用另一种引号包裹文本。相邻字面量在解析时拼接，变量之间的拼接用加号或 join。', String.raw`first = "I'm learning"
second = 'He said "hi"'
# 相邻字面量合成一个字符串，换行和缩进不进入内容。
joined = (
    "Python "
    "3.15"
)
# 两个 Unicode 转义分别表示“你”和“好”。
escaped = "\u4f60\u597d"
# sep 在各项之间加竖线分隔，最后一项显示字面形式的反斜杠和 n。
print(first, second, joined, escaped, r"\n", sep=" | ")`],
  'f-strings': ['f-string、str.format 与百分号格式化', '三种写法都能控制精度和对齐。f-string 可直接在占位处写表达式。format 与 format_map 适合模板和数据分别准备的场景。', String.raw`name, score = "Lin", 12.345
# 前三种写法都将名字右对齐到五字符宽度，分数保留两位小数。
print(f"{name:>5} {score:.2f}")
print("{:>5} {:.2f}".format(name, score))
print("%5s %.2f" % (name, score))
# format_map 从字典中按占位符名称取值。
# score 按 .1f 保留一位小数，所以第四行是 Lin: 12.3。
print("{name}: {score:.1f}".format_map({"name": name, "score": score}))`],
  bytes: ['字节字面量、编码与缓冲区视图', 'bytes 不可变，bytearray 可原地改写。memoryview 可访问已有缓冲区，修改可写视图会反映到原始数据。', String.raw`print(b"ABC" == "ABC".encode("ascii") == bytes([65, 66, 67]))
data = bytearray(b"ABC")
view = memoryview(data)
# 写入视图会直接修改底层的 data。
view[0] = ord("a")
# ord("a") 得到字节值 97，读回的三个字符就是 aBC。
print(bytes(data), data.decode())`],
  'lists-tuples': ['容器字面量、构造函数与尾逗号', '括号中的单个表达式仍是原值，尾逗号才构成单元素元组。list 和 tuple 可消费迭代对象。', String.raw`print([1, 2] == list((1, 2)))
print((1, 2) == tuple([1, 2]))
# 比较只加括号和带尾逗号时得到的类型。
print(type((1)).__name__, type((1,)).__name__)
# 空列表和空元组显示为 [] 和 ()，最后一个元组收集了 range 的 0、1、2。
print([], (), tuple(range(3)))`],
  'mappings-sets': ['集合运算、字典合并与覆盖次序', '集合可用竖线、交集符号、减号和异或符号运算。字典的 | 和 |= 从 Python 3.9 起可用，冲突时采用右侧值。', String.raw`a, b = {1, 2}, {2, 3}
# 依次得到并集、交集、差集和只出现在一侧的元素。
print(a | b, a & b, a - b, a ^ b)
defaults = dict(theme="dark", size=10)
changes = {"size": 20}
# 右边的 size 覆盖旧值，| 创建新字典，|= 更新原字典。
# 第一次输出的是临时合并结果，下一行使用 |= 把 size=20 写回原字典。
print(defaults | changes)
defaults |= changes
print(defaults)`],
  'index-slice': ['切片对象、逆序与步长删除', 'slice 对象可复用。扩展切片赋值的替换元素数必须与命中项数相同。使用 reversed 可按逆序迭代。', String.raw`items = list(range(6))
selection = slice(1, 5, 2)
print(items[selection] == items[1:5:2])
print(items[::-1] == list(reversed(items)))
# 每隔一项替换，右侧的数量必须与三个命中位置一致。
items[::2] = [10, 20, 30]
# 删掉索引 1、3、5 后，只留下刚才写入偶数索引的 [10, 20, 30]。
del items[1::2]
print(items)`],
  mutability: ['别名、浅拷贝与深拷贝', 'list.copy、完整切片和 list 构造都能浅拷贝列表。deepcopy 会递归复制嵌套列表。', String.raw`from copy import deepcopy

source = [[1]]
alias = source
shallow = source.copy()
deep = deepcopy(source)
# 内层列表的改动会反映到浅拷贝中，深拷贝保留原内容。
source[0].append(2)
# 前两个判断为 True，深拷贝拥有独立的内层列表，内容仍是 [1]。
print(alias is source, shallow[0] is source[0], deep)`],
  'input-output': ['转换类型、指定进制与格式化输出', '数值字符串可按指定进制转换。list、tuple 和 set 会以各自的容器规则消费迭代对象。print 可用 sep 和 end 控制输出。', String.raw`# 以十六进制读入 ff，并在输出项之间放入分隔符。
print(int("ff", 16), float("3.5"), str(42), sep=" | ")
values = [2, 1, 2]
# 元组保留重复项，集合去重后再排序。
# end 取代 print 默认的行尾，使结果在换行前多一个感叹号。
print(tuple(values), sorted(set(values)), end="!\n")`],
  't-strings': ['模板结构、原始模板与相邻拼接', '相邻 t-string 可以合成一个模板。rt 保留文本段中的反斜杠。t-string 与普通字符串需要通过明确的处理步骤组合。', String.raw`value = 42
# 相邻的模板会合并，rt 使 \t 保留为反斜杠和字母 t。
template = (t"编号 " rt"\t{value:03d}")
print(template.strings, template.values)
# 这里只读出规则 03d，渲染器应用规则时才会把 42 补成 042。
print(template.interpolations[0].format_spec)`],
  frozendict: ['空值默认、唯一标记与只读数据', '哨兵可区分调用者传入 None 和省略参数。frozendict 可保存现有映射的不可变快照。', String.raw`unset = sentinel("unset")
options = {"timeout": None}
frozen = frozendict(options)
# 改动原字典后，冻结快照仍保存初始值。
options["timeout"] = 30
# 缺失键返回哨兵，已存在的 timeout 返回 None。
print(frozen.get("missing", unset) is unset)
# 两个身份检查都为 True，可以分别处理缺失和显式空值。
print(frozen.get("timeout", unset) is None)`, '3.15'],
  arithmetic: ['divmod、pow、地板除与矩阵运算符', 'divmod 一次得到商和余数。pow 的三参数形式计算模幂。自定义类型可通过 __matmul__ 支持 @。', String.raw`q, r = divmod(-7, 3)
print(q == -7 // 3, r == -7 % 3)
print(pow(3, 4) == 3**4, pow(3, 4, 7) == 3**4 % 7)

class Row(tuple):
    def __matmul__(self, other):
        # 元素逐对相乘再求和，strict=True 要求两边等长。
        return sum(x * y for x, y in zip(self, other, strict=True))

# @ 调用 Row 的 __matmul__，这里算出 2*4 + 3*5 = 23。
print(Row((2, 3)) @ (4, 5))`],
  bitwise: ['设置、清除、翻转与读取指定位', '掩码可用左移构造。| 设置位，& 配合取反清位，^ 翻转位，右移配合 & 读取位。', String.raw`flags, mask = 0b1010, 1 << 1
# 三个表达式分别设置最低位、清除第二位和翻转第二位。
# 第二位原本是 1，所以清除和翻转恰好在这里都得到二进制 1000。
print(bin(flags | 1), bin(flags & ~mask), bin(flags ^ mask))
# 把第二位移到最低位，然后用 & 1 取出它。
print((flags >> 1) & 1)`],
  comparison: ['链式比较、显式 and 与对象身份', '链式比较只计算中间操作数一次。is 常用于 None 或唯一哨兵，内容比较使用 ==。', String.raw`def measure():
    print("求值")
    return 5

# 链式比较只打印一次“求值”，展开为 and 后打印两次。
print(0 < measure() <= 10)
print(0 < measure() and measure() <= 10)
left = [1]
# left 与自身身份相同，新建列表只需元素相等就能通过 ==。
print(left is left, left == [1], left is None)`],
  logical: ['默认值、布尔转换与 all、any', 'or 会将所有假值视作回退条件。只想处理 None 时，使用显式身份判断。all 和 any 对输入逐项短路。', String.raw`limit = 0
# or 将 0 当作假值，下面的 None 检查保留 0。
print(limit or 10)
print(10 if limit is None else limit)
# all 遇到首个假值就停止，any 遇到首个真值就停止。
print(all([True, 1, "ok"]), any([0, "", "ok"]))
# 空输入中没有假值也没有真值，结果为 True 和 False。
print(all([]), any([]))`],
  'conditional-expression': ['语句分支与表达式分支', '条件表达式返回一个值，其普通 if 对应写法一般在两个分支中给同一名称赋值。', String.raw`score = 59
if score >= 60:
    explicit = "通过"
else:
    explicit = "再试"
# 把两个分支的结果写进一个表达式，再赋给 compact。
compact = "通过" if score >= 60 else "再试"
# 59 让两种写法都选中“再试”，所以比较结果为 True。
print(explicit == compact)`],
  walrus: ['先赋值再判断与在条件中捕获', '已有语句位置时，可先赋值再判断。用 := 写循环时可避免重复获取下一项。语句层单独使用 := 需要括号。', String.raw`values = iter([3, 2, 0, 9])
# 每次判断前取出下一项，遇到 0 时结束循环。
while (item := next(values, 0)) > 0:
    print(item)

values = iter([3, 2, 0, 9])
# 拆开写时，在循环前和每次迭代末尾分别取值。
# 两种写法都输出 3 和 2，读到序列内的 0 后退出，9 留在迭代器中。
item = next(values, 0)
while item > 0:
    print(item)
    item = next(values, 0)`],
  primaries: ['点号、getattr 与可调用对象', '属性名已知时可用点号，属性名来自数据时用 getattr。定义 __call__ 可让实例通过圆括号调用。', String.raw`text = "python"
# 两种方式取得同一个方法，再用括号调用。
print(text.upper() == getattr(text, "upper")())

class Double:
    def __call__(self, n):
        return 2 * n

# 第一对括号创建实例，第二对括号调用实例。
# 实例调用被转交给 __call__，参数 5 对应 n，所以输出 10。
print(Double()(5))`],
  'multi-subscript': ['元组键、逗号下标与展开键', '逗号下标与显式元组键可以传入同一个键。尾逗号会将单个下标转成一元组。', String.raw`data = {(2, 3): "坐标", (2,): "单项"}
parts = [2, 3]
# 前三种写法取键 (2, 3)，最后一种取键 (2,)。
# 展开 parts 会把 2、3 逐项放进下标，最后的 2, 则是单独一个一元组键。
print(data[2, 3], data[(2, 3)], data[*parts], data[2,])`],
  precedence: ['结合方向与显式括号', '幂运算从右结合。比较优先于 not，not 又优先于 and。复杂条件加括号可明确读者应如何分组。', String.raw`print(2 ** 3 ** 2 == 2 ** (3 ** 2))
# 加括号后先算 2 ** 3，再把结果平方，所以输出 64。
print((2 ** 3) ** 2)
print((not 1 == 2) == (not (1 == 2)))
# 左侧为 False 时，and 跳过右侧的除法。
print(False and (1 / 0))`],
}

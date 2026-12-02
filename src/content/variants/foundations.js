export const foundationVariants = {
  indentation: ['多行代码块与同行简单语句', '同行代码块可包含由分号分隔的简单语句。嵌套 if、for 等复合语句时需要换行并缩进。', String.raw`ready = True
if ready:
    print("准备")
    print("开始")
if ready: print("准备"); print("开始")

if ready:
    if 2 > 1:
        print("嵌套分支")`],
  comments: ['行尾注释、文档字符串与编码声明', '行注释只留在源码里。函数首句的字符串可由 help() 或 __doc__ 读取。文件首行若是 shebang，编码声明可以写在第二行。', String.raw`#!/usr/bin/env python3
# -*- coding: utf-8 -*-
limit = 3  # 允许三次重试

def retries():
    "返回允许的重试次数。"
    return limit

print(retries.__doc__)`],
  identifiers: ['普通名称、约定与软关键字', '单下划线常用作忽略值或内部名称。match、case、type 和 lazy 在普通赋值位置仍可当变量名。', String.raw`_, total = ("忽略", 42)
_internal = 2
match, case, type, lazy = range(4)
print(total, _internal, match, case, type, lazy)`],
  continuation: ['括号续行、反斜杠与分号', '表达式可加括号实现隐式续行，避免尾随反斜杠。分号会在同一逻辑行分隔语句。', String.raw`a = (
    12
    + 3
)
b = 12 + \
    3
x = 1; y = 2
print(a == b, x + y)`],
  assignment: ['链式赋值、独立赋值与增强赋值', '链式赋值会共享右侧对象。列表的 += 可原地扩展，普通的 + 会创建新列表。', String.raw`left = right = []
left += [1]
print(right)  # [1]

left, right = [], []
left = left + [1]
print(right)  # []`],
  unpacking: ['精确匹配、单元素和星号目标', '无星号时，两边元素数必须匹配。星号目标可放在开头、中间或结尾，接收列表。', String.raw`a, b = (1, 2)
[x, y] = (1, 2)
only, = [9]
*front, end = range(4)
first, *rest = range(4)
print(a, b, x, y, only, front, end, first, rest)`],
  'simple-statements': ['空操作、删除元素与删除属性', 'pass 常用于空分支或空类体。Ellipsis 表达式也可填充代码块。del 的行为取决于目标种类。', String.raw`class Pending:
    pass

def stub():
    ...

obj = Pending()
obj.note = "临时"
data = {"draft": 1, "published": 2}
del obj.note, data["draft"]
print(hasattr(obj, "note"), data)`],
  scopes: ['局部状态、闭包状态与模块状态', '普通赋值绑定局部变量。nonlocal 改写外层函数绑定。对外层列表执行 append 属于修改对象，可以直接引用外层名称。', String.raw`state = 10

def local():
    state = 20
    return state

def counter():
    count = 0
    history = []

    def step():
        nonlocal count
        count += 1
        history.append(count)
        return history[:]

    return step

step = counter()
print(local(), state)
print(step(), step())`],
  interactive: ['文件、交互输入与单表达式入口', '脚本可包含多条语句。交互模式会回显非 None 的表达式结果。表达式解析模式要求整个输入产生一个表达式。', String.raw`import ast

for source, mode in [("x = 3", "exec"), ("2 + 3", "single"), ("2 + 3", "eval")]:
    print(mode, type(ast.parse(source, mode=mode)).__name__)`],
  numbers: ['数字字面量与构造函数', '不同进制的字面量可表示同一个整数。int(text, base) 用于解析文本。复数可由虚数字面量或 complex 构造。', String.raw`print(0b1010 == 0o12 == 0xA == int("1010", 2))
print(.5 == 0.5 == 5e-1)
print(3 + 4j == complex(3, 4))
print(1_000_000)`],
  booleans: ['真值检测与缺省值检测', 'if value 会把空容器和零视为假。value is None 只识别缺省标记，适合保留 0 和空字符串。', String.raw`for value in (None, 0, "", [], 7):
    print(repr(value), bool(value), value is None)`],
  strings: ['引号组合、隐式拼接与 Unicode 转义', '可选用另一种引号包裹文本。相邻字面量在解析时拼接，变量之间的拼接用加号或 join。', String.raw`first = "I'm learning"
second = 'He said "hi"'
joined = (
    "Python "
    "3.15"
)
escaped = "\u4f60\u597d"
print(first, second, joined, escaped, r"\n", sep=" | ")`],
  'f-strings': ['f-string、str.format 与百分号格式化', '三种写法都能控制精度和对齐。f-string 可直接在占位处写表达式。format 与 format_map 适合模板和数据分别准备的场景。', String.raw`name, score = "Lin", 12.345
print(f"{name:>5} {score:.2f}")
print("{:>5} {:.2f}".format(name, score))
print("%5s %.2f" % (name, score))
print("{name}: {score:.1f}".format_map({"name": name, "score": score}))`],
  bytes: ['字节字面量、编码与缓冲区视图', 'bytes 不可变，bytearray 可原地改写。memoryview 可访问已有缓冲区，修改可写视图会反映到原始数据。', String.raw`print(b"ABC" == "ABC".encode("ascii") == bytes([65, 66, 67]))
data = bytearray(b"ABC")
view = memoryview(data)
view[0] = ord("a")
print(bytes(data), data.decode())`],
  'lists-tuples': ['容器字面量、构造函数与尾逗号', '括号中的单个表达式仍是原值，尾逗号才构成单元素元组。list 和 tuple 可消费迭代对象。', String.raw`print([1, 2] == list((1, 2)))
print((1, 2) == tuple([1, 2]))
print(type((1)).__name__, type((1,)).__name__)
print([], (), tuple(range(3)))`],
  'mappings-sets': ['集合运算、字典合并与覆盖次序', '集合可用竖线、交集符号、减号和异或符号运算。字典的 | 和 |= 从 Python 3.9 起可用，冲突时采用右侧值。', String.raw`a, b = {1, 2}, {2, 3}
print(a | b, a & b, a - b, a ^ b)
defaults = dict(theme="dark", size=10)
changes = {"size": 20}
print(defaults | changes)
defaults |= changes
print(defaults)`],
  'index-slice': ['切片对象、逆序与步长删除', 'slice 对象可复用。扩展切片赋值的替换元素数必须与命中项数相同。使用 reversed 可按逆序迭代。', String.raw`items = list(range(6))
selection = slice(1, 5, 2)
print(items[selection] == items[1:5:2])
print(items[::-1] == list(reversed(items)))
items[::2] = [10, 20, 30]
del items[1::2]
print(items)`],
  mutability: ['别名、浅拷贝与深拷贝', 'list.copy、完整切片和 list 构造都能浅拷贝列表。deepcopy 会递归复制嵌套列表。', String.raw`from copy import deepcopy

source = [[1]]
alias = source
shallow = source.copy()
deep = deepcopy(source)
source[0].append(2)
print(alias is source, shallow[0] is source[0], deep)`],
  'input-output': ['转换类型、指定进制与格式化输出', '数值字符串可按指定进制转换。list、tuple 和 set 会以各自的容器规则消费迭代对象。print 可用 sep 和 end 控制输出。', String.raw`print(int("ff", 16), float("3.5"), str(42), sep=" | ")
values = [2, 1, 2]
print(tuple(values), sorted(set(values)), end="!\n")`],
  't-strings': ['模板结构、原始模板与相邻拼接', '相邻 t-string 可以合成一个模板。rt 保留文本段中的反斜杠。t-string 与普通字符串需要通过明确的处理步骤组合。', String.raw`value = 42
template = (t"编号 " rt"\t{value:03d}")
print(template.strings, template.values)
print(template.interpolations[0].format_spec)`],
  frozendict: ['空值默认、唯一标记与只读数据', '哨兵可区分调用者传入 None 和省略参数。frozendict 可保存现有映射的不可变快照。', String.raw`unset = sentinel("unset")
options = {"timeout": None}
frozen = frozendict(options)
options["timeout"] = 30
print(frozen.get("missing", unset) is unset)
print(frozen.get("timeout", unset) is None)`, '3.15'],
  arithmetic: ['divmod、pow、地板除与矩阵运算符', 'divmod 一次得到商和余数。pow 的三参数形式计算模幂。自定义类型可通过 __matmul__ 支持 @。', String.raw`q, r = divmod(-7, 3)
print(q == -7 // 3, r == -7 % 3)
print(pow(3, 4) == 3**4, pow(3, 4, 7) == 3**4 % 7)

class Row(tuple):
    def __matmul__(self, other):
        return sum(x * y for x, y in zip(self, other, strict=True))

print(Row((2, 3)) @ (4, 5))`],
  bitwise: ['设置、清除、翻转与读取指定位', '掩码可用左移构造。| 设置位，& 配合取反清位，^ 翻转位，右移配合 & 读取位。', String.raw`flags, mask = 0b1010, 1 << 1
print(bin(flags | 1), bin(flags & ~mask), bin(flags ^ mask))
print((flags >> 1) & 1)`],
  comparison: ['链式比较、显式 and 与对象身份', '链式比较只计算中间操作数一次。is 常用于 None 或唯一哨兵，内容比较使用 ==。', String.raw`def measure():
    print("求值")
    return 5

print(0 < measure() <= 10)
print(0 < measure() and measure() <= 10)
left = [1]
print(left is left, left == [1], left is None)`],
  logical: ['默认值、布尔转换与 all、any', 'or 会将所有假值视作回退条件。只想处理 None 时，使用显式身份判断。all 和 any 对输入逐项短路。', String.raw`limit = 0
print(limit or 10)
print(10 if limit is None else limit)
print(all([True, 1, "ok"]), any([0, "", "ok"]))
print(all([]), any([]))`],
  'conditional-expression': ['语句分支与表达式分支', '条件表达式返回一个值，其普通 if 对应写法一般在两个分支中给同一名称赋值。', String.raw`score = 59
if score >= 60:
    explicit = "通过"
else:
    explicit = "再试"
compact = "通过" if score >= 60 else "再试"
print(explicit == compact)`],
  walrus: ['先赋值再判断与在条件中捕获', '已有语句位置时，可先赋值再判断。用 := 写循环时可避免重复获取下一项。语句层单独使用 := 需要括号。', String.raw`values = iter([3, 2, 0, 9])
while (item := next(values, 0)) > 0:
    print(item)

values = iter([3, 2, 0, 9])
item = next(values, 0)
while item > 0:
    print(item)
    item = next(values, 0)`],
  primaries: ['点号、getattr 与可调用对象', '属性名已知时可用点号，属性名来自数据时用 getattr。定义 __call__ 可让实例通过圆括号调用。', String.raw`text = "python"
print(text.upper() == getattr(text, "upper")())

class Double:
    def __call__(self, n):
        return 2 * n

print(Double()(5))`],
  'multi-subscript': ['元组键、逗号下标与展开键', '逗号下标与显式元组键可以传入同一个键。尾逗号会将单个下标转成一元组。', String.raw`data = {(2, 3): "坐标", (2,): "单项"}
parts = [2, 3]
print(data[2, 3], data[(2, 3)], data[*parts], data[2,])`],
  precedence: ['结合方向与显式括号', '幂运算从右结合。比较优先于 not，not 又优先于 and。复杂条件加括号可明确读者应如何分组。', String.raw`print(2 ** 3 ** 2 == 2 ** (3 ** 2))
print((2 ** 3) ** 2)
print((not 1 == 2) == (not (1 == 2)))
print(False and (1 / 0))`],
}

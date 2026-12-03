export const flowVariants = {
  if: ['多分支、独立判断与提前返回', 'elif 链只执行第一个成立的分支。多个独立 if 都有机会执行。函数可用提前返回减少嵌套。', String.raw`def grade(score):
    if score >= 90:
        return "优秀"  # 返回后，本次调用不会继续检查及格线。
    if score >= 60:
        return "通过"
    return "重试"

score = 95
# 两次判断相互独立，95 分会打印两条消息。
if score >= 60:
    print("达到及格线")
if score >= 90:
    print("达到优秀线")
# 函数内先检查优秀线并立刻返回，所以第三行输出“优秀”。
print(grade(score))`],
  for: ['直接遍历、enumerate 与 zip', '需要索引时用 enumerate，需要并行遍历时用 zip。zip 默认截断到最短输入，3.10 起可传 strict=True 检查长度。', String.raw`names = ["Ada", "Lin"]
scores = [90, 95]
for name in names:
    print(name)
# 需要同时输出编号时，可以让 enumerate 从 1 开始计数。
for number, name in enumerate(names, start=1):
    print(number, name)
# zip 按相同位置配对，strict=True 让长度不一致时报错。
for name, score in zip(names, scores, strict=True):
    # 同一位置的姓名和分数配对，Ada 对应 90，Lin 对应 95。
    print(name, score)`],
  while: ['自然结束与带 break 的无限循环', '计数条件放在循环头时，每轮先判断。while True 可在读到结束标记后从循环体内部退出。', String.raw`left = 2
while left:  # 整数 0 的真值是假，减到 0 后自然结束。
    print(left)
    left -= 1

values = iter([2, 1])
while True:
    value = next(values, None)  # 迭代器耗尽后返回结束标记 None。
    # 第一次循环靠条件退出，第二次读到 None 后执行 break，两段都输出 2、1。
    if value is None:
        break
    print(value)`],
  'loop-control': ['循环 else 与 next 默认值', '用于查找首个匹配时，for...else 可区分找到和遍历完毕。next 配合生成器表达式也能实现首项查找。', String.raw`numbers = [2, 4, 7, 9]
for number in numbers:
    if number % 2:
        first = number
        break
else:
    first = None  # 遍历完还没遇到 break，表示没有奇数。

# 只取生成器找到的第一个奇数，耗尽时得到 None。
same = next((number for number in numbers if number % 2), None)
# 两种写法都在 7 停止，后面的 9 无需再检查。
print(first == same, first)`],
  match: ['按值匹配、守卫与普通分支', '布尔值、None 和数字等可直接写为模式。守卫能加入范围和其他表达式条件。只有值判断时也可用 if。', String.raw`status = 204
match status:
    case 200 | 204:
        print("成功")
    # code 先绑定当前状态码，守卫再检查它是否落在 400 到 499。
    case code if 400 <= code < 500:
        print("客户端错误")
    case _:
        print("其他")

# 204 满足上面的字面值模式，也满足下面独立的成员判断，所以“成功”打印两次。
if status in (200, 204):
    print("成功")`],
  patterns: ['字面模式、限定值、捕获与类位置参数', '限定值如 Status.OK 会比较值。裸名称会绑定值。类模式的位置参数按 __match_args__ 映射到属性。', String.raw`from dataclasses import dataclass
from enum import Enum

class Status(Enum):
    OK = "ok"

@dataclass
class Point:
    x: int
    y: int

for item in (Status.OK, Point(0, 3), [2, 4], None):
    match item:
        # 用限定名 Status.OK 匹配该枚举成员。
        case Status.OK:
            print("完成")
        # 数据类的位置模式对应字段顺序，先匹配 x，再提取 y。
        case Point(0, y):
            print(y)
        # [2, 4] 需要恰好两项，x、y 各取一项，pair 同时保留整个列表。
        case [x, y] as pair:
            print(x + y, pair)
        # 裸名称总能匹配，并把当前值绑定给 captured。
        case captured:
            print("其余", captured)`],
  'def-return': ['单值、多个值与提前退出', 'return x, y 返回一个元组，可在调用处解包。无值返回会得到 None，常用于提前结束。', String.raw`def bounds(values):
    if not values:
        return  # 空序列无法取最小值或最大值，这里提前返回 None。
    return min(values), max(values)

# 把返回的二元组拆给 low 和 high。
low, high = bounds([9, 3, 5])
# 3 和 9 来自非空列表的两端。传空列表时走提前返回，因此检查结果为 True。
print(low, high, bounds([]) is None)`],
  parameters: ['五类参数在同一个签名中', '签名可同时包含仅位置、位置或关键字、可变位置、仅关键字及可变关键字参数。*args 的存在已经划出了仅关键字参数。', String.raw`def report(source, /, count=1, *items, prefix="", **meta):
    return source, count, items, prefix, meta

# 2 绑定给 count，"a" 和 "b" 进入 items，owner 进入 meta。
print(report("file", 2, "a", "b", prefix="P", owner="Ada"))
# count 也能按名称传入，items 和 meta 此时为空。
# 第二次调用得到 ("file", 3, (), "Q", {})，两个收集参数分别为空元组和空字典。
print(report("file", count=3, prefix="Q"))`],
  defaults: ['共享默认容器与按调用创建容器', '若默认对象为列表，所有省略该参数的调用共享该列表。None 分支可让每次省略都创建新列表。', String.raw`def shared(value, items=[]):
    # 每次省略 items 时，都向定义函数时创建的同一个列表追加。
    items.append(value)
    return items[:]  # 返回当前内容的副本，保留这一次调用看到的结果。

def separate(value, items=None):
    if items is None:
        items = []  # 每次省略 items 时，都在本次调用中创建新列表。
    items.append(value)
    return items

# 共享版本首次返回 [1]，第二次返回 [1, 2]。独立版本分别返回 [1]、[2]。
print(shared(1), shared(2))
print(separate(1), separate(2))`],
  variadic: ['逐个传参、序列展开与映射展开', '位置参数可用星号展开，关键字可用双星号展开。调用中的键应为字符串，重复的参数会触发 TypeError。', String.raw`def combine(a, b, *, sep="-"):
    return f"{a}{sep}{b}"

print(combine("x", "y", sep="/"))
# 元组展开后按位置绑定 a、b，字典展开后按名称绑定 sep。
print(combine(*("x", "y"), **{"sep": "/"}))
# 字典的键也可以给允许按关键字传入的 a、b 赋值。
# 三次调用最终给 a、b、sep 绑定相同的值，所以都输出 x/y。
print(combine(**{"a": "x", "b": "y"}, sep="/"))`],
  lambda: ['lambda、普通函数与现有取值器', '短排序键可用 lambda，复杂逻辑用 def 便于命名和调试。只取某一项时也可直接用 itemgetter。', String.raw`from operator import itemgetter

pairs = [("a", 2), ("b", 1)]

def key(pair):
    return pair[1]

# 三种写法都提供一个取元组第二项的函数，排序结果相同。
print(sorted(pairs, key=key))
print(sorted(pairs, key=lambda pair: pair[1]))
# 排序键决定次序，结果仍保留完整元组，三次都先输出 ("b", 1)。
print(sorted(pairs, key=itemgetter(1)))`],
  closures: ['工厂函数、默认参数与 partial', '工厂函数让每次调用建立独立绑定。默认参数和 functools.partial 也能固定当时传入的对象。', String.raw`from functools import partial
from operator import mul

def make_multiplier(n):
    return lambda value: n * value

# 工厂调用为每个乘数建立独立绑定，默认参数在创建函数时保存乘数。
functions = [make_multiplier(n) for n in range(3)]
stored = [lambda value, n=n: n * value for n in range(3)]
# partial 先给 mul 传入第一个实参，调用时再传入第二个。
bound = [partial(mul, n) for n in range(3)]
# 每组函数都把输入 10 分别乘以 0、1、2，所以三组结果都是 [0, 10, 20]。
print([[fn(10) for fn in group] for group in (functions, stored, bound)])`],
  decorators: ['@ 装饰、手动包装与带参数的装饰器', '无参数装饰器接收函数。有参数时先调用工厂，得到接收函数的装饰器。手动重新绑定可展示同样的变换。', String.raw`from functools import wraps

def tagged(tag):
    # 先保存 tag，再返回接收待装饰函数的 decorate。
    def decorate(fn):
        @wraps(fn)
        def wrapped():
            return tag + fn()
        return wrapped
    return decorate

@tagged("ID-")
def first():
    return "7"

def second():
    return "7"

# 先调用工厂，再把 second 交给得到的装饰器，等价于使用 @。
second = tagged("ID-")(second)
# 两份包装函数都先取到原函数的 "7"，再拼上相同前缀，比较结果为 True。
print(first() == second())`],
  'function-annotations': ['直接类型、字符串前向引用与运行时校验', '注解可写类型表达式或字符串。想在实际调用时限制值类型，需要显式检查。可用 get_type_hints 解析常见类型提示。', String.raw`from typing import get_type_hints

def twice(value: "int") -> int:
    # 类型检查由这段代码执行，注解本身只提供类型信息。
    if not isinstance(value, int):
        raise TypeError("需要整数")
    return value * 2

# 这里先输出 8，再输出解析后的类型提示，value 和 return 都对应 int 类型。
print(twice(4), get_type_hints(twice))  # 解析字符串注解，得到实际类型。`],
  'list-comprehensions': ['for 累加、列表推导式与 map', '列表推导式适合组合转换和筛选。没有筛选且已有转换函数时，可以用 map，再按需转为列表。', String.raw`numbers = [1, 2, 3]
loop = []
for number in numbers:
    loop.append(number ** 2)
# 推导式直接生成列表，map 则在 list 遍历它时逐项计算。
compact = [number ** 2 for number in numbers]
mapped = list(map(lambda number: number ** 2, numbers))
# 三种写法都按输入顺序得到 [1, 4, 9]。这里比较的是列表内容。
print(loop == compact == mapped)`],
  'dict-set-comprehensions': ['推导式与 dict、set 构造器', '字典可以消费键值对迭代器，集合消费元素迭代器。给字典重复的键时，后出现的值覆盖前面的值。', String.raw`names = ["Ada", "Lin", "ADA"]
# 两种字典写法都以小写形式为键，最后将 ada 映射到 ADA。
lookup = {name.lower(): name for name in names}
pairs = dict((name.lower(), name) for name in names)
# 只需要去重后的小写名字时，可以直接构造集合。
unique = {name.lower() for name in names}
# 字典按键和值比较相等。去重后的集合按字母顺序输出 ['ada', 'lin']。
print(lookup == pairs, sorted(unique))`],
  'nested-comprehensions': ['嵌套循环与二维列表', '连续 for 子句会把结果展平。把内层推导式作为元素表达式，则会保留每组边界。', String.raw`rows = [[1, 2], [3, 4]]
# 连续两个 for 把每个值直接放入同一层列表。
flat = [value * 2 for row in rows for value in row]
# 先为每一行创建子列表，再把子列表放进外层列表。
matrix = [[value * 2 for value in row] for row in rows]
# 两个结果都将元素翻倍，flat 得到 [2, 4, 6, 8]，matrix 保留两行。
print(flat, matrix)`],
  'display-unpacking': ['拼接、展开与多字典合并', '展开可以混合多个来源与单独元素。字典覆盖取决于从左到右的顺序。列表的 extend 则会修改原容器。', String.raw`left, right = [1, 2], [3, 4]
print([*left, *right] == left + right)
# extend 会原地修改列表，这里先复制 left。
copy = left.copy()
copy.extend(right)
# copy 变为 [1, 2, 3, 4]，left 仍可作为独立的原始输入使用。
print(copy, left)
a, b = {"x": 1}, {"x": 2, "y": 3}
# 两种合并写法都采用右侧字典中 x 的值。
print({**a, **b} == (a | b))`],
  'generator-expressions': ['惰性传递、即时容器与重复迭代', '把生成器表达式交给聚合函数可按需计算。需要重复遍历或随机索引时，先构建列表。', String.raw`stream = (n * 2 for n in range(3))
# sum 先耗尽生成器，随后 list 只能得到空列表。
print(sum(stream), list(stream))
# 列表保存了计算结果，求和后仍可再次遍历或按索引读取。
saved = [n * 2 for n in range(3)]
# 列表可反复读取，所以仍能显示 [0, 2, 4]，索引 1 取得 2。
print(sum(saved), list(saved), saved[1])`],
  'comprehension-unpacking': ['3.15 展开式、嵌套 for 与 chain', '对普通序列展平时，星号输出与两级循环结果相同。旧版本仍可使用两级循环或 itertools.chain。', String.raw`from itertools import chain

chunks = [[1, 2], [], [3]]
# 3.15 的星号写法把每个子列表的元素逐项放进结果。
print([*chunk for chunk in chunks])
# 两层 for 和 chain.from_iterable 都能按原顺序遍历子列表。
print([item for chunk in chunks for item in chunk])
# 空子列表直接跨过，三种写法最终都得到 [1, 2, 3]。
print(list(chain.from_iterable(chunks)))`, '3.15'],
}

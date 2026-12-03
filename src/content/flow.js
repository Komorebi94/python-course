export const flow = [
  {
    id: 'control-flow',
    title: '流程控制',
    icon: 'flow',
    group: '编程结构',
    description: '用分支、循环和模式匹配描述程序接下来要做什么。',
    reference: 'compound_stmts.html',
    topics: [
      ['if', 'if、elif 与 else', 'if elif else branch condition 条件 分支', 'if、elif 按顺序检查真值，只执行第一个成立的分支。else 在所有条件都为假时执行，可以省略。', String.raw`score = 83
# 先判断较高的分数线，否则高分也会先命中较低的分数线。
if score >= 90:
    print("优秀")
# 83 未达到 90，于是检查第二条条件，命中后输出“通过”。
elif score >= 60:
    print("通过")
else:
    print("待复习")`],
      ['for', 'for 循环与 range', 'for in range enumerate zip loop 循环 遍历', 'for 获取可迭代对象的元素，逐个绑定给循环目标。range 的停止值不包含在结果中。循环目标也可以用解包模式。', String.raw`for index, name in enumerate(["Ada", "Lin"], start=1):
    # enumerate 每轮返回一对值，这里分别绑定到编号和名字。
    print(index, name)

# 从 5 开始每次减 2，依次得到 5、3、1。
for n in range(5, 0, -2):
    # 结束边界 0 排除在外，递减两步后只走到 1。
    print(n)`],
      ['while', 'while 循环', 'while loop 循环 次数 条件', 'while 在每轮开始前检查条件，条件为假时结束。若开始时条件为假，循环体不会执行。', String.raw`remaining = 3
# 每轮先打印更新前的值，输出顺序是 3、2、1。
while remaining > 0:
    print(remaining)
    # 每轮减 1，下一次检查时达到 0 就结束循环。
    remaining -= 1`],
      ['loop-control', 'break、continue 与循环 else', 'for while else break continue 循环中断', 'break 退出最内层循环，continue 跳到下一轮。循环自然结束时执行 else，break 退出时跳过它。', String.raw`values = [2, 4, 6]
for value in values:
    if value < 4:
        continue  # 跳过本轮剩余语句，检查下一个元素。
    if value % 2:
        print("找到奇数", value)
        break  # 找到奇数就退出，循环的 else 会跳过。
else:
    # 2 被 continue 跳过，4 和 6 都是偶数，for 自然结束后由这里打印结果。
    print("没有奇数")`],
      ['match', 'match、case 与守卫', 'match case guard pattern matching 模式匹配 __match_args__', 'match 按顺序尝试 case。模式匹配成功、并且可选的 if 守卫为真时，执行该分支。下划线匹配任意值且不绑定名称。', String.raw`command = ("move", 2, 3)
match command:
    # 先匹配命令结构并绑定 x、y，再检查坐标是否非负。
    # 当前坐标 2、3 通过守卫，所以执行这个分支。
    case ("move", x, y) if x >= 0 and y >= 0:
        print("移动", x, y)
    case ("stop",):
        print("停止")
    case _:
        # 前面的模式都未通过时，才会执行默认分支。
        print("未知命令")`, '裸名称会捕获匹配值。要比较命名常量，可使用带点号的限定名称。', '3.10'],
      ['patterns', '序列、映射、类与组合模式', 'sequence mapping class OR AS pattern | * ** __match_args__ 模式', '序列模式可用星号接收剩余项，映射模式可用双星号接收剩余键值，类模式可测试类型并提取属性。竖线连接备选模式，as 捕获整个匹配值。', String.raw`from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

# 四个值依次演示类属性、键值对、序列元素和字面值的匹配。
for item in (Point(2, 0), {"kind": "ok", "id": 8}, [1, 2, 3], "exit"):
    match item:
        # 匹配 y 为 0 的 Point，并把 x 属性绑定到变量 x。
        case Point(x=x, y=0):
            print("横坐标", x)
        # extra 收集 kind 之外的键值对。
        case {"kind": "ok", **extra}:
            print(extra)
        # first 接收首项，tail 接收其余元素组成的列表。
        case [first, *tail]:
            print(first, tail)
        # 两个字面值任意一个匹配都成立，action 接收整个值。
        case ("quit" | "exit") as action:
            print(action)`, 'OR 模式的各分支必须绑定同一组名称。str、bytes 和 bytearray 不参与序列模式。', '3.10'],
    ],
  },
  {
    id: 'functions',
    title: '函数与闭包',
    icon: 'function',
    group: '编程结构',
    description: '定义函数、组织参数，并理解闭包和装饰器如何改变调用行为。',
    reference: 'compound_stmts.html#function-definitions',
    topics: [
      ['def-return', 'def、return 与函数对象', 'def return function 函数 返回值', '执行 def 会创建函数并绑定名称，调用时才执行函数体。return 可提前返回结果，省略返回表达式或执行到末尾时得到 None。', String.raw`def divide(numerator, denominator):
    if denominator == 0:
        return None  # 提前退出，避免执行除法。
    return numerator / denominator

# calculate 引用同一个函数，可以用它来调用 divide。
calculate = divide
# 前一次除法返回 3.0，第二次遇到零分母并提前返回 None。
print(calculate(6, 2), calculate(4, 0))`],
      ['parameters', '位置、关键字与专用参数', 'arguments positional-only keyword-only / * 参数 形参 实参', '斜杠前的参数只能按位置传递，星号后的参数只能按关键字传递，中间的参数支持两种形式。调用时按签名绑定实参。', String.raw`def label(name, /, count=1, *, prefix="Py"):
    # 先得到一次 ID:Lin，再按 count 重复，所以这里输出 ID:LinID:Lin。
    return f"{prefix}:{name}" * count

# name 必须按位置传入，count 可按名称传入，prefix 必须按名称传入。
print(label("Lin", count=2, prefix="ID"))`, '自定义函数中使用 / 声明仅位置参数始于 Python 3.8。', '3.8'],
      ['defaults', '默认参数与可变默认值', 'default mutable None 默认值 默认参数', '默认参数在函数定义时求值一次，随后多次调用可以共享同一个默认对象。需要每次都创建新容器时，可以用 None 作为默认值。', String.raw`def collect(value, items=None):
    if items is None:
        items = []  # 在调用时创建列表，两次调用各用一份。
    items.append(value)
    return items

# 两次都省略了 items，各自新建列表，输出 ['a'] ['b']。
print(collect("a"), collect("b"))`],
      ['variadic', '*args、**kwargs 与调用解包', '*args **kwargs unpack variadic 参数展开 不定长', '参数列表中的 *args 收集额外位置实参到元组，**kwargs 收集额外关键字实参到字典。调用处的 * 展开可迭代对象，** 展开键为字符串的映射。', String.raw`def report(title, *values, **options):
    # values 收到元组 (20, 22)，options 收到字典 {"unit": "°C"}。
    print(title, values, options.get("unit", ""))

# 调用时用 * 展开位置实参，用 ** 展开关键字实参。
# 首个位置实参绑定 title，其余两个归入 values，unit 通过 options 取出。
report("温度", *[20, 22], **{"unit": "°C"})`, '同一个形参接收多个实参时会触发 TypeError。调用中重复的关键字同样会报错。'],
      ['lambda', 'lambda 匿名函数', 'lambda anonymous key sorted 匿名函数', 'lambda 参数后接一个表达式，调用时返回该表达式的值。可把它交给需要短函数的 API。', String.raw`records = [("Ada", 86), ("Lin", 95)]
# 用元组的第二项作为排序键，再按分数从高到低排列。
ranked = sorted(records, key=lambda record: record[1], reverse=True)
# 95 的排序键大于 86，所以返回的新列表里 Lin 排在 Ada 前面。
print(ranked)`],
      ['closures', '闭包、延迟绑定与默认值捕获', 'closure late binding free variable 自由变量', '闭包保留对外层变量绑定的访问，调用时读取该绑定的当前值。可用定义时求值的默认参数，把循环中的当前值保存在每个函数中。', String.raw`def make_adder(n):
    # 返回的函数保留了对这次调用中 n 的访问。
    return lambda value: value + n

add_two = make_adder(2)
# late 中的函数在调用时读取同一个 n，此时循环已结束。
late = [lambda: n for n in range(3)]
# 默认值在创建函数时计算，每个函数分别保存当时的 n。
fixed = [lambda n=n: n for n in range(3)]
# n 保存了创建加法器时传入的 2，调用 add_two(5) 得到 7。
print(add_two(5))
# late 的三个函数都读到循环最后留下的 2，fixed 则分别取自己的默认值。
print([fn() for fn in late])   # [2, 2, 2]
print([fn() for fn in fixed])  # [0, 1, 2]`],
      ['decorators', '装饰器与叠加顺序', '@ decorator functools.wraps 装饰器', '函数或类定义前可用 @ 表达式应用装饰器。多个装饰器表达式从上到下求值，再从下到上应用。可用 wraps 保留被包装函数的名称和文档。', String.raw`from functools import wraps

def logged(func):
    @wraps(func)  # 保留原函数的名称和文档字符串等信息。
    def wrapper(*args, **kwargs):
        print("调用", func.__name__)
        # 转交调用参数，并把原函数的返回值传给调用方。
        return func(*args, **kwargs)
    return wrapper

# 定义完成后，名称 square 指向 logged 返回的包装函数。
@logged
def square(number):
    return number ** 2

# 调用 square(4) 先经过 wrapper 输出“调用 square”，再得到原函数算出的 16。
print(square(4))`, '@outer 与 @inner 叠加在同一个定义上时，效果相当于 outer(inner(原对象))。'],
      ['function-annotations', '函数注解与文档字符串', 'annotation -> docstring __annotations__ 函数注解 返回类型', '形参后的冒号和函数签名后的箭头可添加注解。注解可供工具读取，普通函数调用仍按 Python 的运行时语义执行。', String.raw`# 参数后的类型和箭头后的返回类型供工具读取。
def greet(name: str, *, excited: bool = False) -> str:
    """根据人名生成问候语。"""
    # excited 只控制标点。示例显式传入 True，所以问候语以感叹号结尾。
    return f"你好，{name}" + ("！" if excited else "。")

print(greet("Ada", excited=True))
print(greet.__doc__)  # 读取函数开头的文档字符串。`],
    ],
  },
  {
    id: 'collections',
    title: '推导式与解包',
    icon: 'layers',
    group: '编程结构',
    description: '用推导式从已有数据生成集合，用星号展开或合并元素。',
    reference: 'expressions.html#displays-for-lists-sets-and-dictionaries',
    topics: [
      ['list-comprehensions', '列表推导式', 'list comprehension [x for x in] 列表生成式', '依次遍历 for 的输入，用可选的 if 过滤，再计算元素表达式。推导式自己的迭代变量通常不会泄漏到外部。', String.raw`# 先用 if 留下偶数，再计算左侧的平方表达式。
squares = [n * n for n in range(8) if n % 2 == 0]
# range(8) 给出 0 到 7，通过过滤的是 0、2、4、6，所以才会求这四项的平方。
print(squares)  # [0, 4, 16, 36]`],
      ['dict-set-comprehensions', '字典与集合推导式', 'dict set comprehension 字典推导 集合推导', '字典推导式写作 {键: 值 for ...}，遇到相同键时保留最后的值。集合推导式写作 {值 for ...}，结果自然去重。', String.raw`words = ["Ada", "ADA", "Lin"]
# 字典以原单词为键，两个拼写不同的键分别保留。
lengths = {word: len(word) for word in words}
# 集合接收小写形式，Ada 和 ADA 转换后合并为同一项。
names = {word.lower() for word in words}
# 字典保留 3 个原名，集合只有 ada 和 lin，sorted 给集合结果确定的展示顺序。
print(lengths, sorted(names))`],
      ['nested-comprehensions', '多层 for 与条件顺序', 'nested comprehension flatten 嵌套 展开', '连续的 for 子句以从左到右的顺序嵌套。过滤条件也按出现位置运行，可引用它前面的循环目标。', String.raw`rows = [[1, 2], [], [3, 4]]
# 先判断当前行是否为空，再遍历有内容的行。
flat = [value for row in rows if row for value in row]
# x 和 y 都已绑定后，才检查这对值是否满足 x < y。
positive_pairs = [(x, y) for x in range(3) for y in range(3) if x < y]
# 非空行拼成 [1, 2, 3, 4]。满足 x < y 的组合为 (0, 1)、(0, 2)、(1, 2)。
print(flat, positive_pairs)`],
      ['display-unpacking', '容器字面量中的 * 和 **', 'unpacking display PEP 448 merge spread 合并 解包', '列表、元组和集合显示式可用 * 展开可迭代对象。字典显示式可用 ** 展开映射，后出现的同名键覆盖前面的值。', String.raw`left, right = [1, 2], [2, 3]
# 列表按展开顺序保留重复的 2，集合将重复元素合并。
print([0, *left, *right], {*left, *right})
defaults = {"color": "blue", "size": 1}
# 后展开的 size 覆盖默认值，color 仍来自 defaults。
settings = {**defaults, **{"size": 2}}
# 合并结果保留 color="blue"，并把 size 从 1 取代为 2。
print(settings)`, '字典字面量允许同名键覆盖，函数调用中的同名关键字则会报错。'],
      ['generator-expressions', '生成器表达式与惰性迭代', 'generator expression (x for x in) lazy 惰性生成', '生成器表达式按需计算元素。最左侧 for 的输入立即求值并创建迭代器，其余部分随迭代推进。作为函数的唯一非关键字实参时，外层括号通常可省略。', String.raw`squares = (n * n for n in range(4))
# next 取走第一项，后面的 list 从当前位置收集剩余项。
print(next(squares))       # 0
print(list(squares))       # [1, 4, 9]
# 生成器表达式是 sum 的唯一实参时，可以省略它自己的括号。
# 这里重新创建生成器，四个平方相加得到 14。
print(sum(n * n for n in range(4)))`],
      ['comprehension-unpacking', '推导式中的星号展开', 'PEP 798 * ** unpack comprehension flatten 3.15', 'Python 3.15 支持在列表、集合、字典推导式与生成器表达式的输出位置展开元素。多个映射重复写入同名键时，保留最后的值。', String.raw`groups = [[10, 20], [30]]
entries = [{"lang": "en"}, {"lang": "zh", "size": 2}]
# 每轮将当前组的元素逐个放入列表或集合。
print([*group for group in groups])
print({*group for group in groups})
# 将每个映射的键值对写入结果，最后写入的 lang 为 zh。
print({**entry for entry in entries})
# 生成器随迭代逐项产出展开后的值，由 list 收集。
# 先产出第一组的 10、20，再产出第二组的 30，list 收集成一个扁平列表。
print(list((*group for group in groups)))`, '', '3.15'],
    ],
  },
]

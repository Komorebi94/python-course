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
if score >= 90:
    print("优秀")
elif score >= 60:
    print("通过")
else:
    print("待复习")`],
      ['for', 'for 循环与 range', 'for in range enumerate zip loop 循环 遍历', 'for 获取可迭代对象的元素，逐个绑定给循环目标。range 的停止值不包含在结果中。循环目标也可以用解包模式。', String.raw`for index, name in enumerate(["Ada", "Lin"], start=1):
    print(index, name)

for n in range(5, 0, -2):
    print(n)`],
      ['while', 'while 循环', 'while loop 循环 次数 条件', 'while 在每轮开始前检查条件，条件为假时结束。若开始时条件为假，循环体不会执行。', String.raw`remaining = 3
while remaining > 0:
    print(remaining)
    remaining -= 1`],
      ['loop-control', 'break、continue 与循环 else', 'for while else break continue 循环中断', 'break 退出最内层循环，continue 跳到下一轮。循环自然结束时执行 else，break 退出时跳过它。', String.raw`values = [2, 4, 6]
for value in values:
    if value < 4:
        continue
    if value % 2:
        print("找到奇数", value)
        break
else:
    print("没有奇数")`],
      ['match', 'match、case 与守卫', 'match case guard pattern matching 模式匹配 __match_args__', 'match 按顺序尝试 case。模式匹配成功、并且可选的 if 守卫为真时，执行该分支。下划线匹配任意值且不绑定名称。', String.raw`command = ("move", 2, 3)
match command:
    case ("move", x, y) if x >= 0 and y >= 0:
        print("移动", x, y)
    case ("stop",):
        print("停止")
    case _:
        print("未知命令")`, '裸名称会捕获匹配值。要比较命名常量，可使用带点号的限定名称。', '3.10'],
      ['patterns', '序列、映射、类与组合模式', 'sequence mapping class OR AS pattern | * ** __match_args__ 模式', '序列模式可用星号接收剩余项，映射模式可用双星号接收剩余键值，类模式可测试类型并提取属性。竖线连接备选模式，as 捕获整个匹配值。', String.raw`from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

for item in (Point(2, 0), {"kind": "ok", "id": 8}, [1, 2, 3], "exit"):
    match item:
        case Point(x=x, y=0):
            print("横坐标", x)
        case {"kind": "ok", **extra}:
            print(extra)
        case [first, *tail]:
            print(first, tail)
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
        return None
    return numerator / denominator

calculate = divide
print(calculate(6, 2), calculate(4, 0))`],
      ['parameters', '位置、关键字与专用参数', 'arguments positional-only keyword-only / * 参数 形参 实参', '斜杠前的参数只能按位置传递，星号后的参数只能按关键字传递，中间的参数支持两种形式。调用时按签名绑定实参。', String.raw`def label(name, /, count=1, *, prefix="Py"):
    return f"{prefix}:{name}" * count

print(label("Lin", count=2, prefix="ID"))`, '自定义函数中使用 / 声明仅位置参数始于 Python 3.8。', '3.8'],
      ['defaults', '默认参数与可变默认值', 'default mutable None 默认值 默认参数', '默认参数在函数定义时求值一次，随后多次调用可以共享同一个默认对象。需要每次都创建新容器时，可以用 None 作为默认值。', String.raw`def collect(value, items=None):
    if items is None:
        items = []
    items.append(value)
    return items

print(collect("a"), collect("b"))`],
      ['variadic', '*args、**kwargs 与调用解包', '*args **kwargs unpack variadic 参数展开 不定长', '参数列表中的 *args 收集额外位置实参到元组，**kwargs 收集额外关键字实参到字典。调用处的 * 展开可迭代对象，** 展开键为字符串的映射。', String.raw`def report(title, *values, **options):
    print(title, values, options.get("unit", ""))

report("温度", *[20, 22], **{"unit": "°C"})`, '同一个形参接收多个实参时会触发 TypeError。调用中重复的关键字同样会报错。'],
      ['lambda', 'lambda 匿名函数', 'lambda anonymous key sorted 匿名函数', 'lambda 参数后接一个表达式，调用时返回该表达式的值。可把它交给需要短函数的 API。', String.raw`records = [("Ada", 86), ("Lin", 95)]
ranked = sorted(records, key=lambda record: record[1], reverse=True)
print(ranked)`],
      ['closures', '闭包、延迟绑定与默认值捕获', 'closure late binding free variable 自由变量', '闭包保留对外层变量绑定的访问，调用时读取该绑定的当前值。可用定义时求值的默认参数，把循环中的当前值保存在每个函数中。', String.raw`def make_adder(n):
    return lambda value: value + n

add_two = make_adder(2)
late = [lambda: n for n in range(3)]
fixed = [lambda n=n: n for n in range(3)]
print(add_two(5))
print([fn() for fn in late])   # [2, 2, 2]
print([fn() for fn in fixed])  # [0, 1, 2]`],
      ['decorators', '装饰器与叠加顺序', '@ decorator functools.wraps 装饰器', '函数或类定义前可用 @ 表达式应用装饰器。多个装饰器表达式从上到下求值，再从下到上应用。可用 wraps 保留被包装函数的名称和文档。', String.raw`from functools import wraps

def logged(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print("调用", func.__name__)
        return func(*args, **kwargs)
    return wrapper

@logged
def square(number):
    return number ** 2

print(square(4))`, '@outer 与 @inner 叠加在同一个定义上时，效果相当于 outer(inner(原对象))。'],
      ['function-annotations', '函数注解与文档字符串', 'annotation -> docstring __annotations__ 函数注解 返回类型', '形参后的冒号和函数签名后的箭头可添加注解。注解可供工具读取，普通函数调用仍按 Python 的运行时语义执行。', String.raw`def greet(name: str, *, excited: bool = False) -> str:
    """根据人名生成问候语。"""
    return f"你好，{name}" + ("！" if excited else "。")

print(greet("Ada", excited=True))
print(greet.__doc__)`],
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
      ['list-comprehensions', '列表推导式', 'list comprehension [x for x in] 列表生成式', '依次遍历 for 的输入，用可选的 if 过滤，再计算元素表达式。推导式自己的迭代变量通常不会泄漏到外部。', String.raw`squares = [n * n for n in range(8) if n % 2 == 0]
print(squares)  # [0, 4, 16, 36]`],
      ['dict-set-comprehensions', '字典与集合推导式', 'dict set comprehension 字典推导 集合推导', '字典推导式写作 {键: 值 for ...}，遇到相同键时保留最后的值。集合推导式写作 {值 for ...}，结果自然去重。', String.raw`words = ["Ada", "ADA", "Lin"]
lengths = {word: len(word) for word in words}
names = {word.lower() for word in words}
print(lengths, sorted(names))`],
      ['nested-comprehensions', '多层 for 与条件顺序', 'nested comprehension flatten 嵌套 展开', '连续的 for 子句以从左到右的顺序嵌套。过滤条件也按出现位置运行，可引用它前面的循环目标。', String.raw`rows = [[1, 2], [], [3, 4]]
flat = [value for row in rows if row for value in row]
positive_pairs = [(x, y) for x in range(3) for y in range(3) if x < y]
print(flat, positive_pairs)`],
      ['display-unpacking', '容器字面量中的 * 和 **', 'unpacking display PEP 448 merge spread 合并 解包', '列表、元组和集合显示式可用 * 展开可迭代对象。字典显示式可用 ** 展开映射，后出现的同名键覆盖前面的值。', String.raw`left, right = [1, 2], [2, 3]
print([0, *left, *right], {*left, *right})
defaults = {"color": "blue", "size": 1}
settings = {**defaults, **{"size": 2}}
print(settings)`, '字典字面量允许同名键覆盖，函数调用中的同名关键字则会报错。'],
      ['generator-expressions', '生成器表达式与惰性迭代', 'generator expression (x for x in) lazy 惰性生成', '生成器表达式按需计算元素。最左侧 for 的输入立即求值并创建迭代器，其余部分随迭代推进。作为函数的唯一非关键字实参时，外层括号通常可省略。', String.raw`squares = (n * n for n in range(4))
print(next(squares))       # 0
print(list(squares))       # [1, 4, 9]
print(sum(n * n for n in range(4)))`],
      ['comprehension-unpacking', '推导式中的星号展开', 'PEP 798 * ** unpack comprehension flatten 3.15', 'Python 3.15 支持在列表、集合、字典推导式与生成器表达式的输出位置展开元素。多个映射重复写入同名键时，保留最后的值。', String.raw`groups = [[10, 20], [30]]
entries = [{"lang": "en"}, {"lang": "zh", "size": 2}]
print([*group for group in groups])
print({*group for group in groups})
print({**entry for entry in entries})
print(list((*group for group in groups)))`, '', '3.15'],
    ],
  },
]

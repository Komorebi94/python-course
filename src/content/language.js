export const language = [
  {
    id: 'async',
    title: '异步编程',
    icon: 'bolt',
    group: '语言机制',
    description: '了解协程、await、异步迭代以及异步上下文管理器。',
    reference: 'compound_stmts.html#coroutines',
    topics: [
      ['async-await', 'async def、await 与协程', 'async await coroutine asyncio.run awaitable 协程 可等待对象', '调用 async def 函数得到协程对象。await 等待符合可等待协议的对象，并允许当前协程在等待期间暂停。程序入口可用 asyncio.run 启动事件循环。', String.raw`import asyncio

async def greet():
    # sleep(0) 让当前协程暂停一次，给事件循环机会运行其他任务。
    # 协程挂起时事件循环可切换任务，恢复后继续往下执行 return。
    await asyncio.sleep(0)
    return "你好，协程"

# greet() 创建协程，asyncio.run() 执行它并返回结果。
print(asyncio.run(greet()))`, '只调用协程函数不会运行函数体。应等待该协程，或把它调度成任务。'],
      ['tasks', '并发任务与 TaskGroup', 'asyncio TaskGroup create_task gather CancelledError 任务 并发', '直接 await 两次通常顺序执行。asyncio 的 TaskGroup 可调度多项协程，并在离开上下文前等待这些任务结束。', String.raw`import asyncio

async def load(value):
    await asyncio.sleep(0)
    return value * 2

async def main():
    async with asyncio.TaskGroup() as group:
        # 把两个协程都交给事件循环调度，允许它们交替推进。
        first = group.create_task(load(2))
        second = group.create_task(load(3))
    # 正常退出任务组时，两项任务都已完成，可以直接取结果。
    # 两个协程分别得到 4 和 6。这里按变量顺序读取结果，与任务完成先后无关。
    print(first.result(), second.result())

asyncio.run(main())`, 'TaskGroup 的任务发生普通异常时会取消其余任务，退出时以异常组传播相关失败。', '3.11'],
      ['async-iteration', 'async for 与异步迭代协议', 'async for __aiter__ __anext__ StopAsyncIteration aiter anext 异步迭代', 'async for 通过 __aiter__ 得到异步迭代器，再等待其 __anext__。收到 StopAsyncIteration 时结束。异步生成器自动提供该协议。', String.raw`import asyncio

async def source():
    for value in range(3):
        # 每次请求下一项时，生成器可先等待，再产出一个值。
        await asyncio.sleep(0)
        yield value

async def main():
    # async for 会等待每一个值，直到异步生成器耗尽。
    async for value in source():
        # 循环按顺序收到 0、1、2，每次请求都会推进同一个异步生成器。
        print(value)

asyncio.run(main())`],
      ['async-with', 'async with 与异步上下文协议', 'async with __aenter__ __aexit__ asynccontextmanager 异步上下文', 'async with 会等待进入和退出方法，适合获取及释放需要异步操作的资源。也可用 asynccontextmanager 包装异步生成器。', String.raw`import asyncio
from contextlib import asynccontextmanager

@asynccontextmanager
async def channel():
    # 用 sleep(0) 模拟异步打开连接，yield 提供 as 后接收的值。
    await asyncio.sleep(0)
    try:
        yield "连接已打开"
    finally:
        # 离开 async with 时在这里执行异步清理。
        await asyncio.sleep(0)

async def main():
    # 进入时等到生成器 yield，读到“连接已打开”。退出时恢复生成器并等待清理。
    async with channel() as status:
        print(status)

asyncio.run(main())`],
      ['async-comprehensions', '异步推导式与异步生成器表达式', 'async comprehension async generator expression 异步列表推导 异步生成器', '推导式可用 async for 遍历异步数据，也可在表达式中用 await。async def 中出现 yield 会定义异步生成器。', String.raw`import asyncio

async def values():
    for value in range(4):
        yield value

async def main():
    # 逐项等待异步生成器产出数据，收集偶数的平方形成列表。
    print([value ** 2 async for value in values() if value % 2 == 0])
    # 生成器表达式保留迭代过程，由下面的循环逐项取值。
    generator = (value + 1 async for value in values())
    # 推导式先输出 [0, 4]，这个独立生成器再依次输出 1、2、3、4。
    async for value in generator:
        print(value)

asyncio.run(main())`, '异步生成器支持只写 return 结束迭代。带返回值的 return 和 yield from 在异步生成器中是语法错误。'],
    ],
  },
  {
    id: 'imports',
    title: '模块与导入',
    icon: 'package',
    group: '语言机制',
    description: '理解模块、包、相对导入和入口文件，并查阅延迟导入语法。',
    reference: 'import.html',
    topics: [
      ['import', 'import、from 与 as', 'import from as module 导入 模块 别名', 'import 导入模块并绑定名称。from 把指定对象绑定到当前命名空间。as 可重命名绑定。未加 as 的 import a.b 通常把顶层名称 a 绑定到当前作用域。', String.raw`import math
import statistics as stats
from math import sqrt as root

# 通过模块名访问 pi，通过导入时绑定的别名访问 root 和 stats。
print(math.pi)
# root 和 stats.mean 分别给出 81 的平方根 9.0，以及三个数的平均值 3。
print(root(81), stats.mean([1, 3, 5]))`],
      ['packages', '包、相对导入与 __all__', 'package namespace __init__ __all__ from . .. relative 相对导入 星号导入', '普通包通常包含 __init__.py，命名空间包可以跨多个位置。包内 from . 导入自当前包，from .. 导入自上一级包。模块级星号导入可由 __all__ 控制。', String.raw`from collections import (
    Counter,
    deque,
)

# 下方两行展示包内导入的写法，点的个数表示从哪一级包开始。
# 在包内可写 from .helpers import normalize
# 在子包内可写 from ..config import DEFAULTS
# 圆括号让导入清单跨行。Counter 和 deque 都直接绑定到当前模块，使用时无需加包名。
print(Counter("aba"), deque([1, 2]))`, '相对导入依赖包上下文。包内模块可用 python -m 包名.模块名 运行。'],
      ['entrypoint', '模块入口与 __name__', '__main__ __name__ python -m 模块入口 脚本', '模块被导入时，__name__ 通常为模块的限定名。作为程序入口执行时为 __main__。包可提供 __main__.py 以支持 python -m 包名。', String.raw`def main():
    print("执行程序入口")

# 只有本模块作为入口执行时，才会调用 main()。
if __name__ == "__main__":
    # 作为脚本运行时 __name__ 是 "__main__"，因此这里会打印“执行程序入口”。
    main()`],
      ['import-system', '导入缓存、搜索顺序与动态导入', 'sys.modules sys.path sys.meta_path importlib finder loader 搜索 加载', '导入通常先查 sys.modules 缓存，再由查找器定位模块规格，交给加载器执行。路径查找器使用 sys.path 查找顶层模块，通过包的 __path__ 查找子模块。', String.raw`import importlib
import sys

module = importlib.import_module("math")
# 动态导入也会把模块登记在缓存中，因此这里比较的是同一个对象。
print(module is sys.modules["math"])
# 动态导入得到的是模块对象，后续照常通过属性访问其中的 sqrt。
print(module.sqrt(49))`],
      ['future-imports', 'from __future__ 语句', '__future__ annotations future statement 未来语句', 'future 语句可改变当前模块某些语言功能的处理。应放在模块开头，前面只可有模块文档字符串、注释、空行或其他 future 语句。', String.raw`from __future__ import annotations

# 启用 future 注解后，Item 可以在函数定义之后再声明。
def identity(value: Item) -> Item:
    return value

class Item:
    pass

# 读取注解时会看到字符串形式的 Item。
# 这里的参数和返回值注解都保存为 "Item"，运行时工具可再解析它们。
print(identity.__annotations__)`, '此示例的 future 指令会把注解存为字符串。3.14 的默认延迟求值使用另一套机制。'],
      ['lazy-imports', 'lazy import 延迟导入', 'lazy import from PEP 810 软关键字 延迟导入', '在模块顶层给 import 或 from 导入加上 lazy，可将模块加载推迟到该绑定被首次使用。lazy 在其他位置仍可以是普通标识符。', String.raw`lazy import fractions as rational
lazy from decimal import Decimal

# 求值到 rational 和 Decimal 时，才分别触发相应模块的加载。
print(rational.Fraction(1, 3))
# Fraction 保留精确的 1/3，Decimal 用十进制字符串构造，两个小数相加得到 0.3。
print(Decimal("0.1") + Decimal("0.2"))`, '显式延迟导入不能用于星号导入或 __future__ 导入，也不能放在函数、类、try 或 with 中。', '3.15'],
    ],
  },
  {
    id: 'typing',
    title: '类型提示与泛型',
    icon: 'braces',
    group: '语言机制',
    description: '掌握注解、联合类型、泛型参数和现代 type 语句。',
    reference: 'compound_stmts.html#type-parameter-lists',
    topics: [
      ['variable-annotations', '变量注解与泛型容器', 'annotation list[int] dict[str int] PEP 526 PEP 585 标注 类型提示', '变量注解写作 名称: 类型，可同时赋初值。list[int] 等为参数化容器类型，帮助静态工具了解元素类型。普通赋值时解释器不会自动校验这些类型。', String.raw`scores: list[int] = [90, 83]
student: dict[str, int] = {"id": 7, "score": scores[0]}
# 类型参数分别说明列表的元素类型，以及字典的键和值的类型。
# scores[0] 读取首个分数 90，所以字典的两项分别是 id=7 和 score=90。
print(student)`, '局部变量的仅注解语句会让名称成为局部名称，读取前仍需实际赋值。', '3.9'],
      ['unions', '联合类型、None 与可调用类型', 'int | str union Optional Callable typing PEP 604 联合 可选', '竖线能表达多个可能类型。T | None 表示结果可以是 T 或 None。Callable[[输入类型], 返回类型] 描述可调用对象的签名。', String.raw`from collections.abc import Callable

def transform(value: int | str, fn: Callable[[str], str]) -> str | None:
    # 先把输入统一为字符串，再交给接收字符串的回调。
    text = str(value)
    return fn(text) if text else None

# 这里 text 非空，回调 str.upper 返回 PYTHON，空字符串才会走 None 分支。
print(transform("python", str.upper))`, '', '3.10'],
      ['type-parameters', '类型参数、边界与约束', 'def fn[T] class C[T] TypeVar bound constraints PEP 695 泛型', '方括号类型参数可写在函数名、类名或类型别名后。T: Base 声明上界，T: (A, B) 声明一组约束。类型参数可在相应定义的作用域内使用。', String.raw`# 同一个 T 让返回值类型跟随传入列表的元素类型。
def first[T](values: list[T]) -> T:
    return values[0]

class Box[T]:
    def __init__(self, value: T) -> None:
        self.value = value

# 类型检查器把 T 约束为 int 或 str，元组两项使用同一个 T。
def pair[T: (int, str)](value: T) -> tuple[T, T]:
    return value, value

# first 返回字符串 Ada，Box 保留整数 42，pair 返回两个字符串 x。
print(first(["Ada"]), Box[int](42).value, pair("x"))`, '早期版本可组合 typing.TypeVar 和 typing.Generic 表达类似的关系。', '3.12'],
      ['type-alias', 'type 语句与类型别名', 'type TypeAlias TypeAliasType recursive alias PEP 695 类型别名', 'type Alias = 表达式 创建类型别名。别名值延迟求值，可表达递归结构或引用稍后定义的名称。泛型别名也可声明自己的类型参数。', String.raw`type Pair[T] = tuple[T, T]
# Tree 的列表元素也可以是 Tree，因此允许任意层级的嵌套。
type Tree = int | list[Tree]

point: Pair[int] = (2, 3)
tree: Tree = [1, [2, 3]]
# Pair[int] 用于两个整数，Tree 允许整数和嵌套列表。最后一项读取别名自己的名字 Pair。
print(point, tree, Pair.__name__)`, '', '3.12'],
      ['parameter-defaults', '类型参数默认值', 'TypeVar default PEP 696 泛型参数默认值', '泛型参数可用等号声明默认类型。类型检查器在省略且不能从上下文推断该类型参数时使用默认类型。', String.raw`class Result[T = str]:
    def __init__(self, value: T) -> None:
        self.value = value

# 省略 Result 的类型参数且无法推断时，类型检查器默认使用 str。
message: Result = Result("完成")
# 先读取实例保存的文本，再通过 __default__ 查看类型参数声明的默认值 str。
print(message.value, Result.__type_params__[0].__default__)`, '', '3.13'],
      ['variadic-types', '可变类型参数与参数规范', 'TypeVarTuple ParamSpec *Ts **P Callable 泛型 元组 参数规范', '*Ts 捕获一组类型，适合表达可变长度元组。**P 捕获可调用对象的参数规范，可用于保持装饰器前后的调用签名。', String.raw`from collections.abc import Callable

# Ts 保留元组长度和每个位置的类型，并传递给返回值。
def identity[*Ts](value: tuple[*Ts]) -> tuple[*Ts]:
    return value

# P 和 T 分别保留函数的参数签名和返回类型。
def preserve[**P, T](func: Callable[P, T]) -> Callable[P, T]:
    return func

print(identity((1, "a", True)))
# preserve 返回原可调用对象，所以这里仍可用字符串调用 str.upper 并得到 PYTHON。
print(preserve(str.upper)("python"))`, '', '3.12'],
      ['annotation-evaluation', '延迟求值与 annotationlib', 'annotationlib PEP 649 PEP 749 forward reference __annotations__ 延迟注解', '3.14 起，模块、类和函数的注解默认延迟求值。访问 __annotations__ 时可触发求值。annotationlib 能以其他格式读取注解，例如为尚无法解析的名称保留前向引用。', String.raw`from annotationlib import Format, get_annotations

def identity(value: FutureClass) -> FutureClass:
    return value

# FutureClass 尚未定义时，可以先读取注解的字符串表示。
print(get_annotations(identity, format=Format.STRING))

class FutureClass:
    pass

# 类定义完成后，访问 __annotations__ 会得到实际的类对象。
# 类已绑定在模块中，默认读取注解产生的是 FutureClass 本身，身份检查为 True。
print(identity.__annotations__["value"] is FutureClass)`, '类型别名和类型参数的边界等也有各自的惰性求值规则。', '3.14'],
      ['typing-tools', 'Literal、TypedDict、Protocol 与重载', 'typing Literal TypedDict Protocol overload Annotated 类型系统 结构化类型 鸭子类型', 'Literal 指定可用的具体值，TypedDict 描述字典字段，Protocol 描述类型应提供的成员。overload 用多个类型签名描述同一个实际实现。', String.raw`from typing import Literal, Protocol, TypedDict

# Settings 描述字典结构，并把 theme 的值限定为两个字面量。
class Settings(TypedDict):
    theme: Literal["light", "dark"]

# 类型检查器会接受任何提供匹配 label 方法的类型。
class Named(Protocol):
    def label(self) -> str: ...

def read_theme(settings: Settings) -> str:
    return settings["theme"]

# 这里传入普通字典，read_theme 读取其中的 "dark"。TypedDict 提供字段的静态类型约束。
print(read_theme({"theme": "dark"}))`, '这些工具主要供类型检查器使用。TypedDict 的实例在运行时仍是普通字典。'],
      ['typed-dict-extra', 'TypedDict 额外字段与 TypeForm', 'PEP 728 PEP 747 TypedDict closed extra_items TypeForm', '3.15 的 TypedDict 可声明是否允许额外键，或约束额外值的类型。TypeForm[T] 用于标注表示 T 的类型表达式。', String.raw`from typing import TypedDict, TypeForm

# 已声明的 service 字段是字符串，其他字段的值须为整数。
class Metrics(TypedDict, extra_items=int):
    service: str

entry: Metrics = {"service": "api", "requests": 12}
# shape 保存的是类型表达式 list[int]，例如可在函数间传递类型。
shape: TypeForm[list[int]] = list[int]
# requests 是示例里的额外字段，值 12 符合整数规则。shape 的值是列表类型表达式本身。
print(entry, shape)`, '', '3.15'],
    ],
  },
]

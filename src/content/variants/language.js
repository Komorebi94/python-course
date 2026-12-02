export const languageVariants = {
  'async-await': ['等待协程、顺序执行与协程入口', '调用异步函数先创建协程对象。直接 await 会等待它完成。脚本可用 asyncio.run 执行整个顶层协程。', String.raw`import asyncio

async def step(label):
    await asyncio.sleep(0)
    return label

async def main():
    pending = step("一")
    first = await pending
    second = await step("二")
    print(first, second)

asyncio.run(main())`],
  tasks: ['create_task、gather 与 TaskGroup', 'create_task 返回独立任务，需要负责等待。gather 可按输入顺序收集结果。需要统一管理一组任务及失败时的取消时，可用 TaskGroup。', String.raw`import asyncio

async def double(value):
    await asyncio.sleep(0)
    return value * 2

async def main():
    pending = asyncio.create_task(double(3))
    print(await pending)
    print(await asyncio.gather(double(1), double(2)))

asyncio.run(main())`],
  'async-iteration': ['async for 与显式 aiter、anext', 'async for 按需等待每个元素。想单独取一项时，先用 aiter 得到异步迭代器，再 await anext，可传默认值处理耗尽。', String.raw`import asyncio

async def values():
    yield 10
    yield 20

async def main():
    items = aiter(values())
    print(await anext(items))
    async for item in items:
        print(item)
    print(await anext(items, None))

asyncio.run(main())`],
  'async-with': ['异步上下文类与装饰器写法', '类实现 __aenter__ 和 __aexit__ 后可直接交给 async with。异步生成器也能通过 asynccontextmanager 实现同一协议。', String.raw`import asyncio

class Session:
    async def __aenter__(self):
        await asyncio.sleep(0)
        return "已建立"

    async def __aexit__(self, exc_type, exc, tb):
        await asyncio.sleep(0)
        print("已关闭")

async def main():
    async with Session() as state:
        print(state)

asyncio.run(main())`],
  'async-comprehensions': ['异步循环、列表推导式与惰性生成', '异步列表推导式完成后返回列表。异步生成器表达式保留按需消费的过程，可交给 async for。', String.raw`import asyncio

async def values():
    for number in range(3):
        yield number

async def main():
    explicit = []
    async for number in values():
        explicit.append(number * 2)
    compact = [number * 2 async for number in values()]
    stream = (number * 2 async for number in values())
    print(explicit == compact, await anext(stream))

asyncio.run(main())`],
  import: ['模块绑定、别名与直接导入成员', 'import 绑定模块对象，from...import 绑定成员。别名只改变当前命名空间中的名称。', String.raw`import math as m
from math import ceil
from math import (
    floor as down,
    sqrt,
)

print(m.ceil(1.2) == ceil(1.2), down(1.2), sqrt(9))`],
  packages: ['绝对导入与包内相对导入', '绝对路径从顶层包名开始。显式相对导入的一个点表示当前包。标准库包可以演示等价的动态相对导入。', String.raw`from importlib import import_module

absolute = import_module("email.message")
relative = import_module(".message", package="email")
print(absolute is relative)
print(relative.Message.__name__)`],
  entrypoint: ['导入时定义与直接运行入口', 'if __name__ 判断允许模块同时被导入和执行。包可用 __main__.py 提供 python -m 包名 的入口。sys.argv[0] 表示当前入口标识。', String.raw`import sys

def main():
    return "Python 手册"

if __name__ == "__main__":
    print(main(), sys.argv[0])`],
  'import-system': ['静态导入、动态导入与模块缓存', '模块名固定时可写 import。模块名在运行时选择时可用 import_module。普通重复导入通常复用 sys.modules 缓存的对象。', String.raw`import math
import sys
from importlib import import_module

name = "math"
dynamic = import_module(name)
print(dynamic is math is sys.modules[name])`],
  'future-imports': ['默认延迟注解、future 语句与显式字符串', '3.14 起普通注解默认延迟到读取时求值。已有模块使用 future annotations 时取得字符串。也可对单个名称手动写字符串。', String.raw`class Item:
    pass

def regular(value: Item):
    return value

def quoted(value: "Item"):
    return value

print(regular.__annotations__, quoted.__annotations__)`],
  'lazy-imports': ['立即导入、函数内按需加载与 lazy import', 'Python 3.15 的 lazy import 在模块顶层声明，读取名称时解析。旧版本可将普通导入放入函数，让它在函数执行到该行时发生。', String.raw`lazy import statistics as stats

def average(values):
    from statistics import mean
    return mean(values)

print(average([1, 2, 3]), stats.mean([1, 2, 3]))`, '3.15'],
  'variable-annotations': ['仅注解、注解赋值与类型对象', '写出注解可以先声明将来使用的名称。初次读取前仍需要赋值。模块注解可通过模块对象的 __annotations__ 读取。', String.raw`import sys

label: str
history: list[str] = []
label = "Python"
history.append(label)
print(history, sys.modules[__name__].__annotations__)`],
  unions: ['联合运算符与 Optional、Union', '现代类型表达式用 |。旧版代码经常用 typing.Union 与 typing.Optional。Callable 可列出具体参数或用省略号表示参数列表未指定。', String.raw`from typing import Callable, Optional, Union

assert Optional[int] == (int | None)
assert Union[str, int] == (str | int)
converter: Callable[[str], int] = int
print(converter("42"))`],
  'type-parameters': ['内联泛型参数与 TypeVar', '3.12 起可在类名、函数名后声明类型参数。旧写法可用 TypeVar 声明参数，再在泛型类中继承 Generic。', String.raw`from typing import Generic, TypeVar

T = TypeVar("T")

class Classic(Generic[T]):
    def __init__(self, value: T):
        self.value = value

class Modern[T]:
    def __init__(self, value: T):
        self.value = value

print(Classic(7).value, Modern(7).value)`],
  'type-alias': ['普通赋值、TypeAlias 与 type 语句', '普通赋值的右侧立即求值。TypeAlias 是给静态检查器的显式标记。type 语句创建类型别名对象并延迟解析右侧。', String.raw`from typing import TypeAlias

ClassicPoint: TypeAlias = tuple[int, int]
type Point = tuple[int, int]
type Either = str | Later

class Later:
    pass

print(ClassicPoint == Point.__value__, Either.__value__)`],
  'parameter-defaults': ['默认类型参数与显式传入其他类型', '默认参数主要用于静态类型检查。当上下文不给出类型且无法推断时可采用默认值。仍可显式写出其他类型。', String.raw`class Message[T = str]:
    pass

print(Message.__type_params__[0].__default__)
print(Message[str], Message[int])`],
  'variadic-types': ['定长元组、同类型任意长度与类型包', 'tuple[int, str] 描述两个固定位置。tuple[int, ...] 描述任意长度的整数元组。*Ts 保留任意长度及每个位置独立的类型。', String.raw`type Pair = tuple[int, str]
type Ints = tuple[int, ...]
type Shape[*Ts] = tuple[*Ts]

pair: Pair = (1, "a")
sequence: Ints = (1, 2, 3)
shape: Shape[int, str, bool] = (1, "a", True)
print(pair, sequence, shape)`],
  'annotation-evaluation': ['值、字符串与尚未定义的前向引用', 'annotationlib 支持用 VALUE 求实际值，也可用 STRING 读取文字表示。FORWARDREF 会为尚未解析的名称保留前向引用。', String.raw`from annotationlib import Format, get_annotations

def later(value: Planned) -> int:
    return 1

print(get_annotations(later, format=Format.STRING))
print(get_annotations(later, format=Format.FORWARDREF)["value"])

class Planned:
    pass

print(get_annotations(later, format=Format.VALUE)["value"] is Planned)`],
  'typing-tools': ['TypedDict 定义与重载函数声明', 'TypedDict 可用类写法或函数式写法。重载签名服务于类型检查，实际调用走最后提供的实现。', String.raw`from typing import TypedDict, overload

Record = TypedDict("Record", {"name": str})

@overload
def repeat(value: int) -> int: ...

@overload
def repeat(value: str) -> str: ...

def repeat(value):
    return value * 2

record: Record = {"name": "Py"}
print(repeat(3), repeat(record["name"]))`],
  'typed-dict-extra': ['封闭字段、指定额外字段类型与普通字段', '在类型检查中，closed=True 封闭额外键，extra_items=T 允许额外键且限制值类型。运行时值仍是字典。', String.raw`from typing import TypedDict

class Config(TypedDict, closed=True):
    debug: bool

class Counters(TypedDict, extra_items=int):
    name: str

config: Config = {"debug": False}
counts: Counters = {"name": "api", "hits": 3}
print(config, counts)`, '3.15'],
}

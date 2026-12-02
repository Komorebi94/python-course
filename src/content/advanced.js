export const advanced = [
  {
    id: 'classes',
    title: '类与对象',
    icon: 'box',
    group: '进阶主题',
    description: '理解类定义、继承、属性查找和 Python 对象协议。',
    reference: 'datamodel.html#special-method-names',
    topics: [
      ['classes', 'class、实例与 __init__', 'class object self __init__ __new__ 类 构造 实例', 'class 执行类体并创建类对象。调用类通常先由 __new__ 创建实例，再由 __init__ 初始化。实例方法的第一个参数通常命名为 self。', String.raw`class Book:
    category = "教材"

    def __init__(self, title):
        self.title = title

    def label(self):
        return f"{self.category} · {self.title}"

book = Book("Python")
print(book.label())`],
      ['attributes', '实例属性、类属性与名称改写', 'attribute class variable __dict__ __private 双下划线 私有 类变量', '类属性可由实例读取。实例赋值通常写入实例自己的命名空间。类体里的双前导下划线名称会改写为带类名前缀的名称。', String.raw`class Library:
    language = "Python"

    def __init__(self):
        self.books = []
        self.__count = 0

a, b = Library(), Library()
a.books.append("语法手册")
a.language = "中文"
print(a.books, b.books, a.language, b.language)
print(a._Library__count)`, '名称改写用于减少子类命名冲突。类上的可变对象会被实例共享，实例独有的数据适合在 __init__ 中创建。'],
      ['method-types', '实例方法、类方法与静态方法', 'bound method classmethod staticmethod self cls 方法', '实例方法绑定 self，@classmethod 绑定调用它的类，@staticmethod 保留普通函数的调用方式。类方法常用于提供替代构造方式。', String.raw`class Point:
    def __init__(self, x):
        self.x = x

    @classmethod
    def origin(cls):
        return cls(0)

    @staticmethod
    def unit():
        return "px"

print(Point.origin().x, Point.unit())`],
      ['inheritance', '继承、多继承、MRO 与 super', 'inheritance override subclass MRO super C3 继承 多态', '子类可覆写基类方法。多继承使用方法解析顺序（MRO）决定查找顺序。super() 从当前类之后继续沿 MRO 查找。', String.raw`class Base:
    def show(self):
        return ["Base"]

class Left(Base):
    def show(self):
        return ["Left", *super().show()]

class Right(Base):
    def show(self):
        return ["Right", *super().show()]

class Both(Left, Right):
    pass

print(Both().show())`, '在协作式多继承中，各层通常使用兼容的参数签名，并沿 super() 继续传递调用。'],
      ['properties', 'property 与描述符', 'property setter deleter descriptor __get__ __set__ __delete__ 属性', 'property 让方法通过属性读写语法使用。描述符通过 __get__、__set__ 或 __delete__ 定义属性行为，方法和 property 都建立在描述符机制上。', String.raw`class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def fahrenheit(self):
        return self.celsius * 9 / 5 + 32

    @fahrenheit.setter
    def fahrenheit(self, value):
        self.celsius = (value - 32) * 5 / 9

temp = Temperature(0)
print(temp.fahrenheit)
temp.fahrenheit = 212
print(temp.celsius)`, '数据描述符优先于同名实例属性。普通方法属于非数据描述符。'],
      ['dunder', '特殊方法与运算符重载', 'dunder __repr__ __str__ __len__ __bool__ __add__ __eq__ __hash__ __call__ 协议', 'Python 通过特殊方法实现显示、比较、调用、算术、长度和成员判断。隐式调用特殊方法时通常从类型查找。', String.raw`class Vector:
    def __init__(self, x):
        self.x = x

    def __repr__(self):
        return f"Vector({self.x!r})"

    def __add__(self, other):
        if not isinstance(other, Vector):
            return NotImplemented
        return Vector(self.x + other.x)

print(Vector(1) + Vector(2))`, '自定义相等规则时，应保证相等的可哈希对象具有相同哈希值。若比较字段可变，通常应保持实例不可哈希。'],
      ['subscription-protocol', '容器协议与属性钩子', '__getitem__ __setitem__ __delitem__ __contains__ __getattr__ __getattribute__ __setattr__ slice', '下标和切片分别把键和 slice 对象传给容器的下标协议。属性访问由 __getattribute__ 处理，常规查找失败时可由 __getattr__ 提供后备值。', String.raw`class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __getitem__(self, key):
        return self.songs[key]

    def __contains__(self, song):
        return song in self.songs

playlist = Playlist(["a", "b", "c"])
print(playlist[0], playlist[1:], "c" in playlist)`],
      ['slots', '__slots__ 与实例布局', '__slots__ __dict__ slots 实例属性', '__slots__ 声明一组槽位。类及其基类都未给实例提供 __dict__ 时，实例只能写入已声明的属性名。', String.raw`class Point:
    __slots__ = ("x", "y")

    def __init__(self, x, y):
        self.x, self.y = x, y

point = Point(2, 3)
print(point.x, point.y, hasattr(point, "__dict__"))`],
      ['metaclasses', '类的创建、元类与子类钩子', 'metaclass type __prepare__ __new__ __init_subclass__ __set_name__ __mro_entries__ 元类', '类定义先确定基类和元类，再准备命名空间、执行类体并创建类对象。metaclass= 可以选择元类。基类的 __init_subclass__ 能在创建子类时处理配置。', String.raw`class Plugin:
    def __init_subclass__(cls, *, name, **kwargs):
        super().__init_subclass__(**kwargs)
        cls.plugin_name = name

class Formatter(Plugin, name="formatter"):
    pass

print(Formatter.plugin_name, type(Formatter).__name__)`, '元类可提供 __prepare__。type 创建类时会调用描述符的 __set_name__，随后触发基类的 __init_subclass__。'],
      ['class-decorators', '类装饰器与 dataclass', '@dataclass class decorator dataclasses 字段', '类装饰器接收新建的类对象，其结果绑定到类名。标准库的 dataclass 根据带注解的字段生成常用方法。', String.raw`from dataclasses import dataclass, field

@dataclass
class Course:
    title: str
    topics: list = field(default_factory=list)

first = Course("Python")
first.topics.append("函数")
print(first)`, '可变字段的默认值用 default_factory，每个实例会独立创建。'],
    ],
  },
  {
    id: 'exceptions',
    title: '异常与资源管理',
    icon: 'shield',
    group: '进阶主题',
    description: '处理错误、保留异常上下文，并用 with 安全管理资源。',
    reference: 'compound_stmts.html#the-try-statement',
    topics: [
      ['try-except', 'try、except、else 与 finally', 'try except else finally exception 异常 捕获 清理', '异常按顺序匹配 except。try 无异常且正常到达末尾时执行 else。离开 try 结构时执行 finally，包括异常传播和提前返回的情况。', String.raw`for raw in ("42", "oops"):
    try:
        number = int(raw)
    except ValueError as error:
        print(type(error).__name__)
    else:
        print(number)
    finally:
        print("处理结束")`, '3.14 起，return、break 或 continue 若会跳出 finally 块，编译器会发出 SyntaxWarning。'],
      ['raise', 'raise、重新抛出与异常链', 'raise from None cause context traceback 异常链', 'raise 可抛出异常实例或异常类。在处理异常时，裸 raise 重新抛出当前异常。raise X from Y 显式指定原因，from None 抑制默认异常链显示。', String.raw`def parse_port(text):
    try:
        return int(text)
    except ValueError as error:
        raise RuntimeError("端口必须是整数") from error

try:
    parse_port("abc")
except RuntimeError as error:
    print(error, type(error.__cause__).__name__)`],
      ['custom-exceptions', '内置异常与自定义异常', 'Exception BaseException ValueError TypeError AttributeError KeyError IndexError 自定义异常', '多数应用级错误继承 Exception。用自定义子类表达可预期的业务失败，调用者就能仅捕获该类。捕获基类也会匹配它的子类。', String.raw`class InvalidAgeError(ValueError):
    pass

def check_age(age):
    if age < 0:
        raise InvalidAgeError("年龄不能为负数")

try:
    check_age(-1)
except InvalidAgeError as error:
    print(error)`, 'KeyboardInterrupt、SystemExit 等位于 Exception 分支之外。'],
      ['assert', 'assert 断言', 'assert AssertionError -O debug 断言', 'assert 用于检查内部不变量，条件为假时引发 AssertionError。可在逗号后添加诊断消息。', String.raw`def midpoint(left, right):
    assert left <= right, "左右边界顺序错误"
    return (left + right) / 2

print(midpoint(2, 6))`, '优化模式可移除断言。外部输入验证和必须执行的逻辑应使用普通条件语句。'],
      ['with', 'with、as 与多资源上下文', 'with as context manager __enter__ __exit__ 文件 上下文管理器', 'with 调用 __enter__，将其结果绑定给 as 后的目标，并在块结束时调用 __exit__。多个上下文管理器按从左到右进入、从右到左退出。', String.raw`from io import StringIO

with (
    StringIO("Python") as source,
    StringIO() as target,
):
    target.write(source.read())
    print(target.getvalue())

print(source.closed, target.closed)`, '__exit__ 接收异常信息，返回真值可抑制异常。示例使用 3.10 起支持的括号分组写法。', '3.10'],
      ['contextmanager', '自定义上下文管理器', 'contextlib contextmanager yield __enter__ __exit__ 上下文 资源', '类可实现上下文协议。也可以用 contextlib.contextmanager 将单次 yield 的生成器转成上下文管理器，yield 的值交给 as。', String.raw`from contextlib import contextmanager

@contextmanager
def stage(name):
    print("开始", name)
    try:
        yield name
    finally:
        print("结束", name)

with stage("校验") as current:
    print(current)`],
      ['exception-groups', 'ExceptionGroup 与 except*', 'ExceptionGroup BaseExceptionGroup except* PEP 654 add_note 异常组', '异常组可携带多项失败。except* 按类型匹配其中的子组，同一个 try 可有多个匹配分支。未匹配部分继续向外传播。', String.raw`try:
    raise ExceptionGroup("批量校验", [
        ValueError("日期错误"),
        TypeError("格式错误"),
    ])
except* ValueError as group:
    print(group.exceptions[0])
except* TypeError as group:
    print(group.exceptions[0])`, '同一条 try 不能混用 except 和 except*。except* 中不能使用 return、break 或 continue。', '3.11'],
      ['except-without-parens', '多异常的省括号捕获', 'PEP 758 except ValueError TypeError 括号 多异常', '3.14 起，没有 as 绑定的 except 或 except* 可省略多个异常类型外面的括号。使用 as 时仍要加括号。', String.raw`try:
    int("no")
except ValueError, TypeError:
    print("无法转换")`, '', '3.14'],
    ],
  },
  {
    id: 'iterators',
    title: '迭代器与生成器',
    icon: 'repeat',
    group: '进阶主题',
    description: '掌握迭代协议、惰性求值和生成器之间的委托。',
    reference: 'expressions.html#yield-expressions',
    topics: [
      ['iter-next', '可迭代对象与迭代器协议', 'iter next iterable iterator StopIteration __iter__ __next__ 迭代', 'iter 获取迭代器。迭代器的 __next__ 返回下一项，耗尽时抛出 StopIteration。迭代器自身的 __iter__ 返回自己。', String.raw`values = [10, 20]
iterator = iter(values)
print(next(iterator), next(iterator))
print(next(iterator, "结束"))
print(iter(iterator) is iterator)`],
      ['custom-iterator', '自定义迭代器与哨兵迭代', 'iterator protocol iter callable sentinel 自定义 迭代器', '类可以实现 __iter__ 和 __next__。iter(函数, 哨兵) 会反复调用零参数函数，直到返回值等于哨兵。', String.raw`class Countdown:
    def __init__(self, number):
        self.number = number

    def __iter__(self):
        return self

    def __next__(self):
        if self.number <= 0:
            raise StopIteration
        current = self.number
        self.number -= 1
        return current

print(list(Countdown(3)))`],
      ['yield', 'yield 与生成器函数', 'yield generator lazy 生成器 暂停', '含 yield 的普通函数在调用时返回生成器。迭代开始才运行函数体。每次 yield 交出当前值并暂停，下一次迭代从暂停处继续。', String.raw`def countdown(n):
    while n > 0:
        yield n
        n -= 1

print(list(countdown(3)))  # [3, 2, 1]`],
      ['yield-from', 'yield from 与生成器返回值', 'yield from StopIteration.value delegation 委托 子生成器', 'yield from 把产生元素的工作委托给另一个可迭代对象。如果子生成器用 return 返回值，父生成器可以通过 yield from 表达式接收。', String.raw`def inner():
    yield 1
    yield 2
    return "完成"

def outer():
    result = yield from inner()
    yield result

print(list(outer()))`],
      ['generator-methods', 'send、throw 与 close', 'generator send throw close GeneratorExit 双向 生成器', 'send(value) 让暂停的 yield 表达式得到值，throw 在暂停处抛入异常，close 请求结束并触发清理。尚未启动的生成器可先用 next 或 send(None) 推进到第一个 yield。', String.raw`def running_total():
    total = 0
    while True:
        value = yield total
        total += value

accumulator = running_total()
print(next(accumulator))
print(accumulator.send(5), accumulator.send(2))
accumulator.close()`],
    ],
  },
]

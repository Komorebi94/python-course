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
    # 所有实例默认都能读取这个类属性。
    category = "教材"

    def __init__(self, title):
        # 标题保存在当前实例上，每本书可以有自己的标题。
        self.title = title

    def label(self):
        # 从当前实例读取 title，category 则通过实例查找到类属性。
        return f"{self.category} · {self.title}"

book = Book("Python")
print(book.label())`],
      ['attributes', '实例属性、类属性与名称改写', 'attribute class variable __dict__ __private 双下划线 私有 类变量', '类属性可由实例读取。实例赋值通常写入实例自己的命名空间。类体里的双前导下划线名称会改写为带类名前缀的名称。', String.raw`class Library:
    language = "Python"

    def __init__(self):
        # 每次创建实例时都会生成新的列表，两个实例各自保存书目。
        self.books = []
        self.__count = 0

a, b = Library(), Library()
a.books.append("语法手册")
# 在 a 上设置同名属性后，b 仍从类上读取 language。
a.language = "中文"
# a 添加了书并设置语言，b 的书目为空，语言仍沿用类属性 Python。
print(a.books, b.books, a.language, b.language)
# 类体里的 __count 会被改写为 _Library__count。
print(a._Library__count)`, '名称改写用于减少子类命名冲突。类上的可变对象会被实例共享，实例独有的数据适合在 __init__ 中创建。'],
      ['method-types', '实例方法、类方法与静态方法', 'bound method classmethod staticmethod self cls 方法', '实例方法绑定 self，@classmethod 绑定调用它的类，@staticmethod 保留普通函数的调用方式。类方法常用于提供替代构造方式。', String.raw`class Point:
    def __init__(self, x):
        self.x = x

    @classmethod
    def origin(cls):
        # cls 是调用这个方法的类，子类调用时也能构造自己的实例。
        return cls(0)

    @staticmethod
    def unit():
        # 静态方法不会自动接收实例或类。
        return "px"

# origin 调用 Point(0) 得到 x 为 0 的实例，unit 直接返回 "px"。
print(Point.origin().x, Point.unit())`],
      ['inheritance', '继承、多继承、MRO 与 super', 'inheritance override subclass MRO super C3 继承 多态', '子类可覆写基类方法。多继承使用方法解析顺序（MRO）决定查找顺序。super() 从当前类之后继续沿 MRO 查找。', String.raw`class Base:
    def show(self):
        return ["Base"]

class Left(Base):
    def show(self):
        # 对 Both 实例，Left 里的 super() 接下来会找到 Right.show()。
        return ["Left", *super().show()]

class Right(Base):
    def show(self):
        return ["Right", *super().show()]

class Both(Left, Right):
    pass

# 对 Both 的实例，super() 依次沿 Left、Right、Base 的顺序查找。
# 调用从 Left 开始，依次拼出 ["Left", "Right", "Base"]。
print(Both().show())`, '在协作式多继承中，各层通常使用兼容的参数签名，并沿 super() 继续传递调用。'],
      ['properties', 'property 与描述符', 'property setter deleter descriptor __get__ __set__ __delete__ 属性', 'property 让方法通过属性读写语法使用。描述符通过 __get__、__set__ 或 __delete__ 定义属性行为，方法和 property 都建立在描述符机制上。', String.raw`class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def fahrenheit(self):
        # 读取 fahrenheit 时，使用当前摄氏温度即时换算。
        return self.celsius * 9 / 5 + 32

    @fahrenheit.setter
    def fahrenheit(self, value):
        # 给 fahrenheit 赋值时，将新值换算成摄氏温度后保存。
        self.celsius = (value - 32) * 5 / 9

temp = Temperature(0)
print(temp.fahrenheit)
# 前一次读取把 0 摄氏度换算成 32.0 华氏度。这次赋值反向换算。
temp.fahrenheit = 212
# 212 华氏度换算成 100.0 摄氏度，setter 把它保存到了 celsius。
print(temp.celsius)`, '数据描述符优先于同名实例属性。普通方法属于非数据描述符。'],
      ['dunder', '特殊方法与运算符重载', 'dunder __repr__ __str__ __len__ __bool__ __add__ __eq__ __hash__ __call__ 协议', 'Python 通过特殊方法实现显示、比较、调用、算术、长度和成员判断。隐式调用特殊方法时通常从类型查找。', String.raw`class Vector:
    def __init__(self, x):
        self.x = x

    def __repr__(self):
        # !r 使用 x 的 repr 表示，字符串等值的引号也会显示出来。
        return f"Vector({self.x!r})"

    def __add__(self, other):
        if not isinstance(other, Vector):
            # 让 Python 有机会尝试右操作数的反向加法。
            return NotImplemented
        return Vector(self.x + other.x)

# + 先调用 __add__ 得到新向量，print 再显示它的对象表示 Vector(3)。
print(Vector(1) + Vector(2))`, '自定义相等规则时，应保证相等的可哈希对象具有相同哈希值。若比较字段可变，通常应保持实例不可哈希。'],
      ['subscription-protocol', '容器协议与属性钩子', '__getitem__ __setitem__ __delitem__ __contains__ __getattr__ __getattribute__ __setattr__ slice', '下标和切片分别把键和 slice 对象传给容器的下标协议。属性访问由 __getattribute__ 处理，常规查找失败时可由 __getattr__ 提供后备值。', String.raw`class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __getitem__(self, key):
        # 整数下标和切片都直接交给内部列表处理。
        return self.songs[key]

    def __contains__(self, song):
        # Python 用这个方法判断 song in playlist 是否成立。
        return song in self.songs

playlist = Playlist(["a", "b", "c"])
# 第一个下标取 "a"，切片取 ["b", "c"]，成员测试发现 "c" 在列表中。
print(playlist[0], playlist[1:], "c" in playlist)`],
      ['slots', '__slots__ 与实例布局', '__slots__ __dict__ slots 实例属性', '__slots__ 声明一组槽位。类及其基类都未给实例提供 __dict__ 时，实例只能写入已声明的属性名。', String.raw`class Point:
    # 这个类只为 x 和 y 分配槽位，实例没有 __dict__。
    __slots__ = ("x", "y")

    def __init__(self, x, y):
        self.x, self.y = x, y

point = Point(2, 3)
# 两个坐标各自保存在声明过的槽位里，检查实例字典得到 False。
print(point.x, point.y, hasattr(point, "__dict__"))`],
      ['metaclasses', '类的创建、元类与子类钩子', 'metaclass type __prepare__ __new__ __init_subclass__ __set_name__ __mro_entries__ 元类', '类定义先确定基类和元类，再准备命名空间、执行类体并创建类对象。metaclass= 可以选择元类。基类的 __init_subclass__ 能在创建子类时处理配置。', String.raw`class Plugin:
    def __init_subclass__(cls, *, name, **kwargs):
        super().__init_subclass__(**kwargs)
        # cls 是正在创建的子类，name 来自子类定义中的关键字参数。
        cls.plugin_name = name

class Formatter(Plugin, name="formatter"):
    pass

# 定义 Formatter 时钩子已设置 plugin_name，创建这个类所用的元类仍是 type。
print(Formatter.plugin_name, type(Formatter).__name__)`, '元类可提供 __prepare__。type 创建类时会调用描述符的 __set_name__，随后触发基类的 __init_subclass__。'],
      ['class-decorators', '类装饰器与 dataclass', '@dataclass class decorator dataclasses 字段', '类装饰器接收新建的类对象，其结果绑定到类名。标准库的 dataclass 根据带注解的字段生成常用方法。', String.raw`from dataclasses import dataclass, field

@dataclass
class Course:
    title: str
    # 每次构造 Course 时都会调用 list()，为当前实例生成空列表。
    topics: list = field(default_factory=list)

first = Course("Python")
first.topics.append("函数")
# 数据类生成初始化方法和对象表示，所以可用一行创建并直接查看标题、书目字段。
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
    # "42" 会进入 else，"oops" 转换失败后进入 except。
    try:
        number = int(raw)
    except ValueError as error:
        print(type(error).__name__)
    else:
        print(number)
    finally:
        # 两次转换都会执行收尾操作。
        # 每轮先输出 42 或 ValueError，随后都输出“处理结束”。
        print("处理结束")`, '3.14 起，return、break 或 continue 若会跳出 finally 块，编译器会发出 SyntaxWarning。'],
      ['raise', 'raise、重新抛出与异常链', 'raise from None cause context traceback 异常链', 'raise 可抛出异常实例或异常类。在处理异常时，裸 raise 重新抛出当前异常。raise X from Y 显式指定原因，from None 抑制默认异常链显示。', String.raw`def parse_port(text):
    try:
        return int(text)
    except ValueError as error:
        # 用新的错误说明失败原因，并保留原始异常供调用者查看。
        raise RuntimeError("端口必须是整数") from error

try:
    parse_port("abc")
except RuntimeError as error:
    # error 是外层捕获的 RuntimeError，__cause__ 指向 int 转换引发的 ValueError。
    print(error, type(error.__cause__).__name__)`],
      ['custom-exceptions', '内置异常与自定义异常', 'Exception BaseException ValueError TypeError AttributeError KeyError IndexError 自定义异常', '多数应用级错误继承 Exception。用自定义子类表达可预期的业务失败，调用者就能仅捕获该类。捕获基类也会匹配它的子类。', String.raw`class InvalidAgeError(ValueError):
    # 继承 ValueError，并用专门的类型区分年龄校验失败。
    pass

def check_age(age):
    if age < 0:
        raise InvalidAgeError("年龄不能为负数")

try:
    check_age(-1)
except InvalidAgeError as error:
    # 负数输入触发自定义异常，except 只处理这个具体类型并显示附带消息。
    print(error)`, 'KeyboardInterrupt、SystemExit 等位于 Exception 分支之外。'],
      ['assert', 'assert 断言', 'assert AssertionError -O debug 断言', 'assert 用于检查内部不变量，条件为假时引发 AssertionError。可在逗号后添加诊断消息。', String.raw`def midpoint(left, right):
    # 检查调用者约定的边界顺序，条件不满足时附上诊断消息。
    assert left <= right, "左右边界顺序错误"
    return (left + right) / 2

# 2 <= 6 成立，函数继续求平均并输出 4.0。边界倒置则会在断言处失败。
print(midpoint(2, 6))`, '优化模式可移除断言。外部输入验证和必须执行的逻辑应使用普通条件语句。'],
      ['with', 'with、as 与多资源上下文', 'with as context manager __enter__ __exit__ 文件 上下文管理器', 'with 调用 __enter__，将其结果绑定给 as 后的目标，并在块结束时调用 __exit__。多个上下文管理器按从左到右进入、从右到左退出。', String.raw`from io import StringIO

with (
    # 先打开 source，再打开 target。退出时按相反的顺序关闭。
    StringIO("Python") as source,
    StringIO() as target,
):
    # source.read() 取出全部文本，写入 target 后可在关闭前用 getvalue 读回。
    target.write(source.read())
    print(target.getvalue())

# 执行到块外时两个 StringIO 均已退出上下文，closed 都为 True。
print(source.closed, target.closed)`, '__exit__ 接收异常信息，返回真值可抑制异常。示例使用 3.10 起支持的括号分组写法。', '3.10'],
      ['contextmanager', '自定义上下文管理器', 'contextlib contextmanager yield __enter__ __exit__ 上下文 资源', '类可实现上下文协议。也可以用 contextlib.contextmanager 将单次 yield 的生成器转成上下文管理器，yield 的值交给 as。', String.raw`from contextlib import contextmanager

@contextmanager
def stage(name):
    # yield 之前的代码在进入 with 时执行。
    print("开始", name)
    try:
        # yield 的值交给 as 后的变量，函数暂停并让 with 块执行。
        yield name
    finally:
        # 即使 with 块内发生异常，也会执行这里的收尾操作。
        print("结束", name)

with stage("校验") as current:
    # 进入时打印“开始 校验”，这里打印“校验”，离开时再打印“结束 校验”。
    print(current)`],
      ['exception-groups', 'ExceptionGroup 与 except*', 'ExceptionGroup BaseExceptionGroup except* PEP 654 add_note 异常组', '异常组可携带多项失败。except* 按类型匹配其中的子组，同一个 try 可有多个匹配分支。未匹配部分继续向外传播。', String.raw`try:
    raise ExceptionGroup("批量校验", [
        ValueError("日期错误"),
        TypeError("格式错误"),
    ])
# 两个分支各自处理匹配到的子组，因此这里都会执行。
except* ValueError as group:
    print(group.exceptions[0])
except* TypeError as group:
    # 第二个处理器拿到的是只含“格式错误”的子组，日期错误已配给第一个处理器。
    print(group.exceptions[0])`, '同一条 try 不能混用 except 和 except*。except* 中不能使用 return、break 或 continue。', '3.11'],
      ['except-without-parens', '多异常的省括号捕获', 'PEP 758 except ValueError TypeError 括号 多异常', '3.14 起，没有 as 绑定的 except 或 except* 可省略多个异常类型外面的括号。使用 as 时仍要加括号。', String.raw`try:
    int("no")
# Python 3.14 起，未使用 as 时可以直接用逗号列出异常类型。
except ValueError, TypeError:
    # int("no") 触发 ValueError，正好由列出的两个类型中的第一个捕获。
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
# 每次 next 都推进同一个迭代器，再取值时它已耗尽。
print(next(iterator), next(iterator))
# 前两次取走 10 和 20，第三次耗尽，改用提供的默认值。
print(next(iterator, "结束"))
# 对已有迭代器调用 iter 会返回它本身，进度不会重置。
print(iter(iterator) is iterator)`],
      ['custom-iterator', '自定义迭代器与哨兵迭代', 'iterator protocol iter callable sentinel 自定义 迭代器', '类可以实现 __iter__ 和 __next__。iter(函数, 哨兵) 会反复调用零参数函数，直到返回值等于哨兵。', String.raw`class Countdown:
    def __init__(self, number):
        self.number = number

    def __iter__(self):
        return self

    def __next__(self):
        # StopIteration 告诉 list 或 for 已全部取完。
        if self.number <= 0:
            raise StopIteration
        # 先记下当前值，再为下一次调用更新状态。
        current = self.number
        self.number -= 1
        return current

# list 不断取出 3、2、1，随后的 StopIteration 告诉它收集已经完成。
print(list(Countdown(3)))`],
      ['yield', 'yield 与生成器函数', 'yield generator lazy 生成器 暂停', '含 yield 的普通函数在调用时返回生成器。迭代开始才运行函数体。每次 yield 交出当前值并暂停，下一次迭代从暂停处继续。', String.raw`def countdown(n):
    while n > 0:
        # 交出当前值并暂停，下次取值时才继续执行 n -= 1。
        yield n
        n -= 1

# 调用 countdown(3) 先得到生成器。list 开始取值后，函数体才运行。
print(list(countdown(3)))  # [3, 2, 1]`],
      ['yield-from', 'yield from 与生成器返回值', 'yield from StopIteration.value delegation 委托 子生成器', 'yield from 把产生元素的工作委托给另一个可迭代对象。如果子生成器用 return 返回值，父生成器可以通过 yield from 表达式接收。', String.raw`def inner():
    yield 1
    yield 2
    # 这个返回值供外层的 yield from 读取，交给 list 的元素由 yield 决定。
    return "完成"

def outer():
    # 先转发 inner 产生的 1、2，再接收它的返回值 "完成"。
    result = yield from inner()
    # 外层也交出这个返回值，list 才会把它收集进结果。
    yield result

print(list(outer()))`],
      ['generator-methods', 'send、throw 与 close', 'generator send throw close GeneratorExit 双向 生成器', 'send(value) 让暂停的 yield 表达式得到值，throw 在暂停处抛入异常，close 请求结束并触发清理。尚未启动的生成器可先用 next 或 send(None) 推进到第一个 yield。', String.raw`def running_total():
    total = 0
    while True:
        # 交出当前总和。恢复时，send 传入的值成为 yield 表达式的结果。
        value = yield total
        total += value

accumulator = running_total()
# 先运行到第一个 yield，后续才能用 send 传入数值。
print(next(accumulator))
# 初始产出 0。随后 send(5) 恢复并累加到 5，send(2) 再累加到 7。
print(accumulator.send(5), accumulator.send(2))
accumulator.close()`],
    ],
  },
]

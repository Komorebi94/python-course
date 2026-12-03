export const advancedVariants = {
  classes: ['普通类定义、显式基类与实例初始化', '省略基类的类默认继承 object。通过 __init__ 设置实例独有的信息，类体中的默认数据为类属性。', String.raw`class Book:
    # category 存在类上，title 由构造函数保存到各自的实例上。
    category = "书籍"

    def __init__(self, title):
        self.title = title

# 显式写 object，与 Book 省略基类时的默认继承方式相同。
class Note(object):
    pass

# 构造 Book 时设置标题，Note.__base__ 用于检查 Note 的直接基类。
print(Book("Python").title, Book.category, Note.__base__ is object)`],
  attributes: ['共享类属性、实例遮蔽与动态属性', '给实例写同名属性时通常会遮蔽类属性。setattr 和 getattr 可通过字符串名称访问属性。', String.raw`class Counter:
    value = 10

a, b = Counter(), Counter()
# 只在 a 上设置同名属性，b 和 Counter 仍读到原来的 10。
setattr(a, "value", 20)
print(getattr(a, "value"), b.value, Counter.value)
# 删除 a 的实例属性后，a.value 又会从类上查找。
del a.value
# 前三个值依次是 20、10、10。删掉 a 自己的属性之后，最后一行也读到 10。
print(a.value)`],
  'method-types': ['通过类调用、绑定方法与替代构造器', '从实例读取普通方法时会自动绑定实例，也可通过类显式传入实例。类方法会绑定调用时的具体子类。', String.raw`class Item:
    def label(self):
        return type(self).__name__

    @classmethod
    def create(cls):
        return cls()

class Child(Item):
    pass

# 类方法会收到调用它的 Child，创建的也就是 Child 实例。
item = Child.create()
# 取出绑定方法后，即使另存为变量，调用时仍会自动传入 item。
bound = item.label
# 两种调用都把 Child 实例传给 self，bound.__self__ 可直接查到它。
print(bound(), Item.label(item), bound.__self__ is item)`],
  inheritance: ['直接调用基类与沿 MRO 调用', '点名 Base.method(self) 固定了目标。super().method() 会沿 MRO 查找下一个实现，在协作式多继承中通常使用 super。', String.raw`class Base:
    def label(self):
        return "base"

class Mixin(Base):
    def label(self):
        return "mix " + super().label()

class Child(Mixin):
    def label(self):
        return "child " + super().label()

obj = Child()
# obj.label() 沿继承顺序调用，Base.label(obj) 直接执行基类实现。
print(obj.label(), Base.label(obj))
# __mro__ 列出 Python 查找方法的顺序，依次经过 Child、Mixin、Base、object。
print([cls.__name__ for cls in Child.__mro__])`],
  properties: ['只读属性、property 构造与被描述符管理的值', '可用 @property 创建只读计算属性，也可把已有 getter 和 setter 传给 property。访问实例属性会触发相应方法。', String.raw`class Size:
    def __init__(self, width):
        self._width = width

    @property
    def doubled(self):
        # doubled 只有 getter，读取时根据最新的 _width 计算。
        return self._width * 2

    def read(self):
        return self._width

    def write(self, value):
        self._width = value

    # 读取 width 会调用 read，给 width 赋值会调用 write。
    width = property(read, write)

size = Size(2)
size.width = 3
# 赋值后两个属性读取同一个 _width。width 得到 3，doubled 把它乘以 2。
print(size.width, size.doubled)`],
  dunder: ['正向、反向与原地运算协议', '左操作数返回 NotImplemented 时，Python 可尝试右操作数的反向方法。原地方法缺失时，+= 可以退回普通加法并重新绑定。', String.raw`class Amount:
    def __init__(self, value):
        self.value = value

    def __add__(self, other):
        if isinstance(other, int):
            return Amount(self.value + other)
        return NotImplemented

    # 让 2 + amount 也能复用与 amount + 2 相同的计算。
    __radd__ = __add__

amount = Amount(3)
print((amount + 2).value, (2 + amount).value)
original = amount
# 这里会退回普通加法，amount 指向新对象，original 仍指向旧对象。
amount += 4
# 前面的左右加法都得到 5。增强赋值后两个对象分别保存 7 和 3。
print(amount.value, original.value)`],
  'subscription-protocol': ['整数键、slice 对象与后备属性', '下标接收原始键。访问不存在的属性时可由 __getattr__ 响应，无对应值时应抛出 AttributeError。', String.raw`class Record:
    def __getitem__(self, key):
        # record[1:6:2] 会传入 slice(1, 6, 2)，可以分别读取三个部分。
        if isinstance(key, slice):
            return key.start, key.stop, key.step
        return key

    def __getattr__(self, name):
        # 常规查找失败后，只为 label 提供默认值，其余名称照常报错。
        if name == "label":
            return "后备值"
        raise AttributeError(name)

record = Record()
print(record[2], record[1:6:2], record.label)
# unknown 找不到时抛出 AttributeError，hasattr 捕获它并返回 False。
print(hasattr(record, "unknown"))`],
  slots: ['单槽、普通实例字典与显式开放属性', '__slots__ 可写成字符串或名称序列。加入 __dict__ 后仍可写入未声明的实例属性。子类可有自己的槽。', String.raw`class Compact:
    __slots__ = "value"

class Flexible(Compact):
    # 子类增加实例字典，未声明的 note 会放在这里。
    __slots__ = ("__dict__",)

value = Flexible()
value.value = 1
value.note = "额外属性"
# value 使用继承来的槽位。vars 读取实例字典，里面只有 note。
print(value.value, vars(value))`],
  metaclasses: ['元类关键字与子类初始化钩子', '元类可控制类对象的创建。只需要给每个子类登记信息时，也可在基类实现 __init_subclass__。', String.raw`class Tag(type):
    def __new__(meta, name, bases, namespace, **kwargs):
        # 在类对象创建前，将 category 加入类体生成的命名空间。
        namespace["category"] = name.lower()
        return super().__new__(meta, name, bases, namespace, **kwargs)

class Entry(metaclass=Tag):
    pass

# Tag 在创建类时填入小写类名，输出 entry True。
print(Entry.category, type(Entry) is Tag)`],
  'class-decorators': ['普通数据类、冻结数据类与槽字段', 'dataclass 可生成初始化和比较方法。frozen=True 禁止常规字段赋值，slots=True 允许数据类创建槽。冻结并不递归冻结字段对象。', String.raw`from dataclasses import dataclass

# frozen 禁止常规字段赋值，slots 让字段使用槽位存储。
@dataclass(frozen=True, slots=True)
class Coordinate:
    x: int
    y: int = 0

a = Coordinate(2)
# 省略 y 时补入默认值 0，数据类按字段比较，前两个对象相等。
print(a, a == Coordinate(x=2, y=0), hasattr(a, "__dict__"))`],
  'try-except': ['单一处理器、异常元组与仅清理', '可用一个处理器捕获多类异常。只需要收尾时可用 try...finally。else 适合放成功后才运行的逻辑。', String.raw`for candidate in ("3", "x", None):
    try:
        value = int(candidate)
    except (TypeError, ValueError):
        # None 和 "x" 引发不同类型的异常，由同一个分支处理。
        print("无效", candidate)
    else:
        print("有效", value)

# 这里只有收尾操作，若 try 内出现异常，清理后会继续向外传播。
try:
    # 这部分在前面的循环已经结束后执行，先输出“工作”，再输出“清理”。
    print("工作")
finally:
    print("清理")`],
  raise: ['裸 raise、显式原因与 from None', '裸 raise 保留当前异常。from error 会记录显式原因。from None 可以隐藏输出中默认显示的上下文链。', String.raw`try:
    try:
        int("x")
    except ValueError:
        # 隐藏回溯中自动显示的异常上下文。
        raise RuntimeError("输入无效") from None
except RuntimeError as error:
    # from None 让显式原因显示为 None，并把 __suppress_context__ 设为 True。
    print(error, error.__cause__, error.__suppress_context__)

try:
    try:
        raise ValueError("原始错误")
    except ValueError:
        # 裸 raise 重新抛出正在处理的 ValueError。
        raise
except ValueError as error:
    # 裸 raise 保留原异常，外层收到的消息仍是“原始错误”。
    print(error)`],
  'custom-exceptions': ['单类捕获、父类捕获与结构化字段', '自定义异常可以携带错误字段。捕获父类型会包括派生异常，多个分支时应把具体类型放前面。', String.raw`class ValidationError(ValueError):
    def __init__(self, field):
        # 保存可供调用者读取的字段名，并让父类保存错误消息。
        self.field = field
        super().__init__(f"{field} 无效")

try:
    raise ValidationError("age")
except ValidationError as error:
    # field 提供可供程序使用的字段名，str(error) 提供给人看的完整消息。
    print(error.field, str(error))`],
  assert: ['带消息的断言与显式参数校验', '断言适合内部不变量，优化模式可能跳过。业务校验需要使用普通 if 并显式抛出异常。', String.raw`def half(quantity):
    # 参数校验必须在优化模式下也照常执行，因此使用 if。
    if quantity < 0:
        raise ValueError("数量不能为负")
    result = quantity / 2
    # 断言用来检查计算结果是否符合内部约定。
    assert result <= quantity, "结果应小于等于原值"
    return result

# 8 通过参数校验，计算出的 4.0 满足内部约定，所以正常返回。
print(half(8))`],
  with: ['嵌套 with、逗号分隔与分组 with', '多个上下文管理器的进入和退出顺序与嵌套块一致。需要换行时可以用括号分组。', String.raw`from io import StringIO

with StringIO("input") as source:
    with StringIO() as target:
        target.write(source.read())
        print(target.getvalue())

# 逗号写法与上面的嵌套写法一样，先打开 source，先关闭 target。
with StringIO("input") as source, StringIO() as target:
    target.write(source.read())
    # 两次都用新的内存输入和输出流，写入后各打印一次 input。
    print(target.getvalue())`],
  contextmanager: ['类协议与生成器写法', '类用于保存可复用的状态或定制 __exit__ 行为。只需单次进入、退出时，可以用 contextmanager 包装一段 try...finally。', String.raw`class Resource:
    def __enter__(self):
        # with ... as status 中的 status 会收到这个返回值。
        return "已打开"

    def __exit__(self, exc_type, exc, traceback):
        print("关闭")
        # 返回 False 时，with 块内发生的异常会继续向外传播。
        return False

with Resource() as status:
    # __enter__ 的返回值先被打印，块结束时 __exit__ 再打印“关闭”。
    print(status)`],
  'exception-groups': ['按小组处理与手动拆分', 'except* 会按类型拆分异常组。需要把两部分交给其他逻辑时，可用 split 显式取得匹配组和剩余组。', String.raw`group = ExceptionGroup("验证", [ValueError("值"), TypeError("类型")])
# matched 包含匹配的 ValueError，remaining 保留其余的 TypeError。
matched, remaining = group.split(ValueError)
# split 返回两个可分别处理的子组，因此这里能单独检查各自的异常元组。
print(matched.exceptions, remaining.exceptions)`],
  'except-without-parens': ['带括号、无括号与 as 绑定', '3.14 起，无 as 的多类型处理器可以去掉括号。有 as 绑定时要保留括号。带括号写法也可用于旧版 Python。', String.raw`try:
    int("x")
# 这里没有 as，Python 3.14 起允许省略括号。
except ValueError, TypeError:
    print("捕获")

try:
    int(None)
# 绑定异常实例给 error 时，多个异常类型仍须放在括号里。
except (ValueError, TypeError) as error:
    # int(None) 由于入参类型引发 TypeError，这次可通过 error 读到具体类型。
    print(type(error).__name__)`],
  'iter-next': ['自动迭代与显式 next', 'for 隐式调用迭代协议，直到 StopIteration。单独取值时可用 next(iterator, default) 在耗尽时返回默认值。', String.raw`for item in [1, 2]:
    print(item)
iterator = iter([1, 2])
# 前两次取完元素，第三次到达末尾并返回指定的默认值。
# 这里先取出 1、2，再返回“结束”，与上面的 for 各自使用独立迭代过程。
print(next(iterator), next(iterator), next(iterator, "结束"))`],
  'custom-iterator': ['类迭代器、生成器与可调用对象迭代', '需要保留独立实例状态时可写迭代器类。只需描述产生值的过程时，生成器或 iter(callable, sentinel) 通常更短。', String.raw`def countdown(n):
    yield from range(n, 0, -1)

source = iter([3, 2, 1, 0, 99])
print(list(countdown(3)))
# 反复调用 __next__，遇到哨兵 0 时停止，结果也不会包含 0。
# 两种写法都输出 [3, 2, 1]。哨兵写法在遇到 0 时停止，99 仍未被取用。
print(list(iter(source.__next__, 0)))`],
  yield: ['单个 yield、循环 yield 与预先构建列表', 'yield 延迟产生元素。函数也可一次性返回列表，适合后续要索引或重复遍历的结果。', String.raw`def stream():
    # 每次只交出一项，下次迭代从上一次暂停的位置恢复。
    yield "a"
    yield "b"
    for number in range(2):
        yield number

# 列表会在这一行立即展开 range 并存好所有元素。
items = ["a", "b", *range(2)]
# list 消费生成器的四项，得到 ["a", "b", 0, 1]，与提前构造的列表相同。
print(list(stream()) == items)`],
  'yield-from': ['委托与普通逐项转发', '只转发元素时两种写法可得到相同序列。yield from 还处理返回值和 send、throw、close 的协议转发。', String.raw`def delegate(values):
    # 将取值交给 values。下方的 loop 则显式逐项取值和转发。
    yield from values

def loop(values):
    for item in values:
        yield item

items = (1, 2, 3)
# 这里的输入是普通元组，两种转发都按 1、2、3 的次序产出元素。
print(list(delegate(items)) == list(loop(items)))`],
  'generator-methods': ['发送值、注入异常与显式关闭', '第一次 send 必须传 None 来启动生成器。生成器可捕获 throw 注入的异常，close 时 finally 可执行清理。', String.raw`def receiver():
    try:
        try:
            value = yield "已就绪"
            yield value
        except ValueError:
            yield "已处理"
    finally:
        print("清理")

gen = receiver()
# 第一次 send(None) 运行到首个 yield，下一次 send(7) 将 7 交给 value。
print(gen.send(None), gen.send(7))
# 在当前暂停点抛入异常，生成器会进入 ValueError 分支。
print(gen.throw(ValueError("无效")))
# 即使生成器仍停在 yield，关闭时也会执行 finally。
# 到这里依次收到“已就绪”、7 和“已处理”，最后 close 触发“清理”。
gen.close()`],
}

export const tips = {
  id: 'tips',
  title: '实用技巧',
  icon: 'bolt',
  group: '学以致用',
  description: '用短小的代码解决日常问题，并提前避开容易忽略的行为差异。',
  reference: 'https://docs.python.org/3.15/tutorial/datastructures.html',
  topics: [
    ['safe-lookup', '给字典取值并保留有效假值', 'dict get 缺省 默认值 哨兵 False 0 空字符串 字典取值', '用 dict.get(key, default) 获取缺省值。使用 or 兜底还会覆盖 0、False 和空字符串。如果 None 也是合法值，可以使用独立哨兵判断键是否缺失。', String.raw`settings = {"retries": 0, "note": None}
missing = object()
print(settings.get("retries", 3))
print(settings.get("retries") or 3)
print(settings.get("note", missing) is None)
print(settings.get("unknown", missing) is missing)`],
    ['dedup', '去重时保留原顺序', '去重 顺序 dict.fromkeys set dedup unique unhashable', '对可哈希元素，用 dict.fromkeys 一次遍历即可按首次出现的顺序去重。set 也能去重，输出顺序由集合决定。', String.raw`names = ["Lin", "Ada", "Lin", "Bo", "Ada"]
ordered = list(dict.fromkeys(names))
print(ordered)
print(sorted(set(names)))`, '列表、字典本身不可哈希。可以按业务键去重，或者把内容转换为可哈希的表示。'],
    ['stable-sort', '按多列排序并保留同分顺序', 'sort sorted key stable 多字段 稳定排序 排序规则 reverse', '用元组作为排序键可以依次比较多列。数字列可用负号实现降序。Python 排序稳定，键完全相同的元素保持原相对顺序。', String.raw`rows = [("B", 80, "Ada"), ("A", 95, "Lin"), ("A", 95, "Bo"), ("A", 82, "Qi")]
result = sorted(rows, key=lambda row: (row[0], -row[1]))
print(result)
print(rows)`, 'sorted 返回新列表，list.sort 在原列表上排序并返回 None。'],
    ['filter-in-place', '筛选列表时避免跳过元素', '遍历 删除 列表 筛选 filter slice 原地 修改', '遍历时直接删当前列表元素可能让后续元素移动并被跳过。可先构建筛选结果。需要保留原列表身份时再通过完整切片覆盖内容。', String.raw`values = [1, 2, 2, 3]
view = values
values[:] = [value for value in values if value != 2]
print(values, view is values)`],
    ['container-aliases', '二维列表与字典值的共享陷阱', '二维列表 [[]] * n dict.fromkeys 可变共享 alias', '序列乘法重复引用现有元素。要给每行创建独立列表，可以把创建动作放进推导式。字典的 fromkeys 也会把同一个值对象分配给所有键。', String.raw`shared = [[]] * 3
separate = [[] for _ in range(3)]
shared[0].append(1)
separate[0].append(1)
buckets = {key: [] for key in "ab"}
buckets["a"].append(1)
print(shared, separate, buckets)`],
    ['group-and-count', '按键分组与统计频次', 'defaultdict Counter groupby setdefault 分组 计数 频次', '字典可用列表聚合同一键下的数据。defaultdict(list) 在读到缺失键时创建列表，Counter 直接统计可哈希元素的频次。', String.raw`from collections import Counter, defaultdict

records = [("A", "Lin"), ("B", "Qi"), ("A", "Ada")]
groups = defaultdict(list)
for key, name in records:
    groups[key].append(name)
print(dict(groups))
print(Counter(key for key, _ in records).most_common())`, '使用 defaultdict 的方括号读取缺失键会创建条目，get 方法仍沿用普通字典的行为。'],
    ['adjacent-pairs', '检查并行输入与相邻元素', 'zip strict pairwise itertools 相邻 成对 比较 等长', '并行输入理应等长时，用 zip(strict=True) 让长度不匹配显式报错。比较前后相邻项时，可用 itertools.pairwise，无需先切片复制。', String.raw`from itertools import pairwise

print(list(zip(["Lin", "Ada"], [90, 95], strict=True)))
readings = [10, 12, 11, 15]
print([current - previous for previous, current in pairwise(readings)])`, 'zip 和 pairwise 都返回迭代器，错误与计算在迭代时发生。', '3.10'],
    ['safe-file-io', '指定文件编码和换行行为', 'pathlib open encoding newline 文件 with utf-8 读写', '使用 with 自动关闭文件。文本读写显式指定编码，避免在不同版本和环境下得到不同结果。Path.read_text 和 write_text 适合一次性读写小文件。', String.raw`from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / "lesson.txt"
    path.write_text("Python\n语法\n", encoding="utf-8")
    with path.open(encoding="utf-8") as source:
        print([line.rstrip("\n") for line in source])`, '处理大文件时逐行迭代。去掉换行时用 rstrip("\\n") 可保留行尾空格。'],
    ['first-match', '查找第一个符合条件的元素', 'next any all 首个 匹配 短路 生成器 查找', '只需要第一项时，把生成器表达式交给 next 并提供缺省值。仅判断是否存在时，用 any 提前结束遍历。', String.raw`names = ["Lin", "Ada", "Bo"]
first = next((name for name in names if name.startswith("A")), None)
exists = any(name.startswith("A") for name in names)
print(first, exists)`],
    ['casefold', '规范化文本后再比较', 'casefold strip unicode normalize 文本 不区分大小写 空白', '去掉外围空白后，casefold 比 lower 更适合进行 Unicode 不区分大小写比较。立刻展示经过规范化的值时，应根据场景保留原文。', String.raw`first = " Straße "
second = "STRASSE"
print(first.strip().casefold() == second.strip().casefold())
print(first.strip().lower() == second.strip().lower())`],
    ['precise-decimals', '选用 Decimal 或浮点近似比较', 'Decimal math.isclose 浮点 精度 小数 近似比较', '用十进制字符串构造 Decimal 以准确表达给定小数。对测量值等浮点数，按业务允许的误差使用 math.isclose。', String.raw`from decimal import Decimal
from math import isclose

print(0.1 + 0.2 == 0.3)
print(isclose(0.1 + 0.2, 0.3))
total = Decimal("0.10") + Decimal("0.20")
print(total == Decimal("0.30"), total)`],
    ['unpack-records', '在循环中直接解包记录', 'items enumerate 解包 遍历字典 多列 循环', '遍历字典的 items 可同时拿到键和值。循环目标可以递归解包，配合 enumerate 同时拿到展示序号。', String.raw`scores = {"Lin": (90, 94), "Ada": (92, 96)}
for rank, (name, (before, after)) in enumerate(scores.items(), start=1):
    print(f"{rank}. {name}: {after - before:+d}")`],
    ['readable-messages', '用 repr 和 f-string 查看不可见字符', 'repr !r = debug 调试 不可见字符 空格 换行', '打印用户输入或文件行时，用 repr 或 f-string 的 !r 查看换行、制表符和外围引号。用等号能同时输出表达式的名字和值。', String.raw`line = "  Python\t\n"
print(repr(line))
print(f"{line!r}")
print(f"{line=}")
print(f"{len(line)=}")`, '', '3.8'],
  ],
}

# Python 语法手册

一本可以在浏览器里运行示例的中文 Python 3.15 语法手册。全书共 13 章、106 个知识点，从数据类型、流程控制和函数讲到生成器、异步编程与泛型，最后一章收录日常编程技巧。[在线阅读](https://komorebi94.github.io/python-course/)

## 如何使用

- **查语法**　按 `/`、`Ctrl+K` 或 `⌘K` 打开搜索。输入中文术语、英文关键字或代码片段，即可跳到对应知识点。
- **比较写法**　打开「列表推导式」，展开「写法对照」，可以看到如何用 `for` 循环、列表推导式和 `map` 分别求出一组数的平方。[查看列表推导式示例](https://komorebi94.github.io/python-course/#collections/list-comprehensions)
- **运行示例**　点击代码块上的「运行」，即可在下方查看输出。浏览器通过 Pyodide 运行 Python 3.14。需要 Python 3.15 的示例会显示版本提示，可点击「复制代码」后在本地 Python 3.15 环境运行。

## 本地启动

本地开发建议使用 Node.js 22.x（22.12 起）和 npm。在仓库根目录安装依赖并启动开发服务器。

```sh
npm ci
npm run dev
```

打开终端显示的本地地址，在首页运行 `hello.py`。看到 `你好，Python！` 表示浏览器内的 Python 环境已就绪。

## 测试与发布

| 命令 | 用途 |
| --- | --- |
| `npm test` | 检查课程条目、搜索、版本提示和 Python 示例运行器 |
| `npm run build` | 生成静态站点到 `dist/`，其中包含浏览器所需的 Python 运行时 |
| `npm run preview` | 在本地预览上一步生成的站点 |

推送到 `main` 时，GitHub Actions 会安装依赖、运行测试并构建站点，成功后发布到 GitHub Pages。[部署工作流](.github/workflows/pages.yml)

## 维护课程内容

章节正文和主示例放在 [src/content/](src/content/)，「写法对照」按知识点 ID 放在 [src/content/variants/](src/content/variants/)。新增语法知识点时，在对应章节添加条目，用相同 ID 添加对照示例，再运行 `npm test`。章节顺序和搜索索引在 [src/content/index.js](src/content/index.js) 中统一生成。

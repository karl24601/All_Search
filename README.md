# 全搜 All Search

搜索引擎快捷跳转，支持任意网站展示。

本项目修改自 [all-search/all-search](https://github.com/all-search/all-search)，使用 GPL-3.0 许可证。

## 功能

- 鼠标悬停页面边缘展开搜索菜单，可沿用当前网页的检索词，也可直接输入关键词。
- 支持一般搜索和英语、日语、德语词典切换，可自定义网站、分类、排序与外观。
- 配置保存在本地，支持设为默认、恢复默认及 TXT 清单导出；另提供 macOS PopClip 插件。

## 默认网站

内置 130 个搜索入口，分为两个模式：

| 模式 | 分类 | 入口 |
| --- | --- | ---: |
| 一般 | 搜索、资源、视频、音乐、图片、社交、购物、知识、图书、论文 | 80 |
| 外语 | 英语、日语、德语 | 50 |

涵盖 Google、Bing、Wikipedia、WorldCat、中国知网、JSTOR、Oxford、Weblio、Duden 等网站。默认清单可以在设置中查看和编辑，用户的自定义清单优先于内置清单。

## 安装

- 浏览器：安装支持用户脚本的管理器，然后[安装全搜脚本](https://raw.githubusercontent.com/karl24601/All_Search/main/AllSearch.user.js)；已安装的用户可覆盖原脚本。
- macOS：下载仓库后，双击 `全搜.popclipext` 安装 PopClip 插件。插件的两个菜单可分别导入脚本导出的 TXT 清单。

## 维护

使用 Node.js 18 或更新版本，运行 `node 维护/build-plugin.cjs` 同步插件，运行 `node 维护/test.cjs` 检查。

站点图标来源见 `维护/图标来源.txt`，各站点图标归其各自权利人所有。

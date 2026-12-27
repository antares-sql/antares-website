---
title: 图表
fullTitle: 查询结果图表
author: Fabio Di Stasio
description: 使用 Antares SQL 将查询结果转换为折线图、柱状图、散点图、饼图或单个大数字，无需导出或电子表格：图表直接使用已加载的行。
head:
   title: 查询结果图表 | Antares SQL
---

Antares 可以将查询结果绘制成**图表**：折线、柱状图、散点图、饼图或单个大数字。图表是网格旁已有行数据的另一种视图；在两者之间切换不会再次运行查询，所有内容都保留在你的电脑上。

图表适用于：

- 查看随时间变化的趋势，例如每天的订单或每月的注册量；
- 比较类别，例如按国家统计的收入或按状态统计的工单；
- 快速查看每天都会查询的某个数值。

## 创建第一个图表

1. 打开查询标签页，并编写返回标签和数字的查询，例如：

   ```sql
   SELECT category, COUNT(*) AS products
   FROM products
   GROUP BY category
   ORDER BY products DESC;
   ```

2. 运行查询，然后点击结果上方位于 **Grid** 旁边的 **Chart**。
3. Antares 会根据列推荐图表，此处为按类别绘制柱状图。可在图表上方工具栏中修改类型、列或选项。

点击 **Grid** 可返回表格视图。标签页会记住你所在的视图。

![以柱状图显示的查询结果](/images/docs/chart-bar.webp){width="1920" height="1200"}

## 指南

- [创建图表](/zh/docs/charts/create/)：图表类型、坐标轴、按列生成系列、堆叠图、水平柱状图和缩放。
- [保存和共享图表](/zh/docs/charts/save-share/)：标签页、笔记和 `.sql` 文件可保存图表；复制或保存为图片。

## 注意事项

- **聚合在 SQL 中完成**：图表直接绘制查询返回的行；可使用 `GROUP BY`、`SUM()`、`COUNT()` 和 `ORDER BY` 进行整理。
- **最多绘制前 1,000 行**：图表最多使用结果中的前 1,000 行；结果超过该数量时，图表上方会显示提示。
- **适用于所有引擎**：图表在 MySQL、MariaDB、PostgreSQL、SQLite、Firebird SQL、SQL Server 和 DuckDB 上的工作方式相同。
- **AI 智能体**可以为查询标签页设置图表，而且不会看到数据值；详见[保存和共享](/zh/docs/charts/save-share/#ai-智能体)。

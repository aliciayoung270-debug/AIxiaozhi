# 全局视觉改版 · Operate

覆盖首页、技能库、运营中心、定时任务、个人页和设置页。用户于 2026-11-17 明确更换全局视觉，并确认浅色白色、冷灰、蓝色强调。采用代码构建；DESIGN_SYSTEM.md 始终是唯一规范入口。

## Direction contract
THESIS: 电商运营的清晰工作台；让提问、查看预警和管理任务成为第一视觉信息。
OWN-WORLD: 白色工作面、冷灰蓝导航、钴蓝动作与选中态，统一无衬线字体、12px 面板圆角、轻边框和清晰状态色。
STORY: 保留全部业务内容与已有导航；先识别任务，再选择模板或直接输入问题，进入分析流程。
FIRST VIEWPORT: 左侧共享导航，右侧细顶栏；问候和提问框左对齐，分类标签位于提问框下，三列模板紧随其后。运营中心保持筛选、统计、图表、表格的既有工作顺序。
FORM: seed:3be74235fa96dc52；第 5 个工作方向为“分析工作台”，服从用户已确认的浅色蓝灰约束。在线参考服务不可达，本次无外部候选或质量参考板。
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Motion thesis
模板带入输入框时，短暂蓝色边框反馈并保持键盘焦点，表达从模板到提问的关系。标签内容更换用短交叉淡入，抽屉沿原空间关系滑入，导航切换保留外壳连续性。只在状态变化时运行动效，不增加循环装饰。减少动态效果时取消位移，保留即时的颜色与状态反馈。

## Constraints
不推送、不发布、不引入框架。历史 backups 不修改。设计参数集中于 shared.css，导航集中于 sidebar.js。本文是本轮工作记录，不另立设计规则。

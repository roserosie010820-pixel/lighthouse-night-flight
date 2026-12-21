# 夜航灯塔 Lighthouse Run

一个单文件、离线可玩的 Canvas 2D 夜航飞行游戏，入口是 [`game/index.html`](game/index.html)。页面无外部依赖，直接用浏览器打开即可运行。

## 玩法

- 按住空格、鼠标左键或触摸画面中部：飞机下压俯冲；松开：拉升。
- 先穿过金色目标环，随即在 2.2 秒内穿过紧随其后的青色环，完成「双环连穿」，得双倍分并累积连击；只穿金环漏青环只得基础分并断连击。
- 侧风阵风会提前 0.8 秒在左下仪表预警，阵风把飞机横向推偏，用 A/D、左右方向键或点按屏幕左/右区修正航线。
- 撞海面或漏掉金环会失速坠落；死亡后单触画面即可重开。右下仪表显示高度、速度、航向；顶部显示分数、连击、双环连穿次数与历史最佳。

画面为夜航主题：深蓝夜空与星月、海面月光光带与透视网格、礁石海岸、旋转光束的红白灯塔（光束扫到飞机时照亮机身）、发光的金/青双环与穿环粒子。前 3 秒生成靠近航线的保底大环，之后环渐窄、速度渐升、阵风渐强。

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/roserosie010820-pixel/lighthouse-night-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/roserosie010820-pixel/lighthouse-night-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

Built for the [make.fun bounty](https://make.fun/bounty/best-flight-game-20261220-1200). Run: open `game/index.html` in a browser.

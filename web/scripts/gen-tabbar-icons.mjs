// 生成微信原生 TabBar 图标：从 lucide-static 取 SVG，染成灰/绿两色，渲染为 81x81 PNG。
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
import path from 'node:path'

const ICONS = {
  home: 'home',            // 首页
  tea: 'leaf',             // 识茶（茶叶）
  book: 'graduation-cap',  // 学院
  user: 'user',            // 我的
}
const SIZE = 81
const OUT_DIR = path.resolve('src/static/tabbar')
const LUCIDE_DIR = path.resolve('node_modules/lucide-static/icons')

const COLORS = {
  normal: '#8a8a8a',   // 未选中（与 pages.json color 一致）
  active: '#1a9d6b',   // 选中（与 pages.json selectedColor 一致）
}

mkdirSync(OUT_DIR, { recursive: true })

for (const [key, name] of Object.entries(ICONS)) {
  const svgPath = path.join(LUCIDE_DIR, `${name}.svg`)
  let svg = readFileSync(svgPath, 'utf8')
  // lucide 用 stroke="currentColor"，替换为目标描边色
  svg = svg.replace(/stroke="currentColor"/g, 'stroke="__COLOR__"')

  for (const [state, color] of Object.entries(COLORS)) {
    const colored = svg.replace(/__COLOR__/g, color)
    const resvg = new Resvg(colored, {
      fitTo: { mode: 'width', value: SIZE },
      backgroundColor: 'transparent',
    })
    const png = resvg.render().asPng()
    const fileName = state === 'active' ? `${key}-active.png` : `${key}.png`
    writeFileSync(path.join(OUT_DIR, fileName), png)
    console.log(`✓ ${fileName}  (${name}.svg -> ${color})`)
  }
}
console.log('\n图标已生成至', OUT_DIR)

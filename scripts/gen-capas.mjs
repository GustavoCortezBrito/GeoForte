// Gera as capas desenhadas do blog (public/images/blog/<slug>.svg): esquemas técnicos na
// linguagem do site, para os posts sem foto que mostre o assunto. São ilustrações
// esquemáticas, sem escala. Rodar à mão depois de mudar: node scripts/gen-capas.mjs
//
// Área segura: o essencial fica em x 240–1360 e y 130–770 (a capa é recortada em 4:3 no
// destaque e em 16:7 no artigo), longe do canto inferior esquerdo (etiqueta da categoria).
import { promises as fs } from 'node:fs'
import path from 'node:path'

const C = {
  bg: '#22252A', paper: '#FAFAF8', ink2: '#A8ADB6', steel: '#7C838E', steelDark: '#555B66',
  concrete: '#C9CCD1', concreteShade: '#A2A8B0', orange: '#EF6C1A', data: '#D25A0E', water: '#6AA5E0',
  soil1: '#4A4234', soil2: '#3B352A', soil3: '#554A38', rock: '#474B53', slurry: '#7A6E55',
}

const defs = `<defs>
<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.4" fill="${C.paper}" fill-opacity=".22"/><circle cx="16" cy="16" r="1.6" fill="${C.paper}" fill-opacity=".16"/></pattern>
<pattern id="lines" width="30" height="16" patternUnits="userSpaceOnUse"><path d="M0 8H18" stroke="${C.paper}" stroke-opacity=".18" stroke-width="2.4"/></pattern>
<pattern id="diag" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V24" stroke="${C.paper}" stroke-opacity=".15" stroke-width="3"/></pattern>
<pattern id="cross" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M6 6l12 12M18 6L6 18" stroke="${C.paper}" stroke-opacity=".17" stroke-width="2.2"/></pattern>
<pattern id="gravel" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="5" cy="6" r="3.4" fill="${C.bg}" fill-opacity=".45"/><circle cx="15" cy="15" r="2.6" fill="${C.bg}" fill-opacity=".4"/></pattern>
<pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="${C.paper}" stroke-opacity=".05" stroke-width="2"/></pattern>
</defs>`

const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`
const line = (x1, y1, x2, y2, color = C.paper, w = 6, extra = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${w}" fill="none" ${extra}/>`
const poly = (pts, fill, extra = '') => `<polygon points="${pts}" fill="${fill}" ${extra}/>`
const path_ = (d, color = C.paper, w = 6, fill = 'none', extra = '') => `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="${fill}" ${extra}/>`
const circle = (cx, cy, r, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`

/** Camada de solo: cor chapada mais hachura. `top` é um trecho de path ou uma altura. */
const layer = (y, h, fill, pattern, x = 0, w = 1600) => rect(x, y, w, h, fill) + rect(x, y, w, h, `url(#${pattern})`) + line(x, y, x + w, y, C.paper, 2, 'stroke-opacity=".3" stroke-dasharray="14 12"')
const ground = (y, x1 = 0, x2 = 1600) => line(x1, y, x2, y, C.paper, 6)

function arrow(x1, y1, x2, y2, color = C.paper, w = 6, head = 20) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const p = (d, s) => `${x2 - Math.cos(a - s) * d},${y2 - Math.sin(a - s) * d}`
  return line(x1, y1, x2 - Math.cos(a) * head * 0.6, y2 - Math.sin(a) * head * 0.6, color, w) + poly(`${x2},${y2} ${p(head, 0.5)} ${p(head, -0.5)}`, color)
}
/** Estaca com ponta. */
const pile = (cx, top, bottom, w, fill = C.orange) => poly(`${cx - w / 2},${top} ${cx + w / 2},${top} ${cx + w / 2},${bottom - w * 0.7} ${cx},${bottom} ${cx - w / 2},${bottom - w * 0.7}`, fill)
/** Marcador de nível d'água. */
const waterLevel = (y, x1, x2, mx) => line(x1, y, x2, y, C.water, 4, 'stroke-dasharray="26 14"') + poly(`${mx - 18},${y - 26} ${mx + 18},${y - 26} ${mx},${y - 2}`, C.water)

const covers = {
  'sondagem-spt-antes-do-projeto-de-fundacao': () => {
    let s = layer(360, 130, C.soil1, 'dots') + layer(490, 150, C.soil2, 'lines') + layer(640, 130, C.soil3, 'dots') + layer(770, 130, C.rock, 'diag') + ground(360)
    // tripé, roldana e corda
    s += line(430, 360, 620, 120, C.concrete, 14) + line(810, 360, 620, 120, C.concrete, 14) + line(560, 360, 620, 120, C.steel, 10)
    s += circle(620, 124, 24, C.bg, `stroke="${C.paper}" stroke-width="7"`)
    s += line(644, 124, 644, 190, C.paper, 4) + line(596, 124, 470, 318, C.paper, 3, 'stroke-opacity=".6"')
    // martelo, cabeça de bater e hastes
    s += rect(614, 190, 60, 82, C.orange) + arrow(720, 190, 720, 292, C.orange, 7, 24)
    s += rect(626, 306, 36, 18, C.paper) + line(644, 272, 644, 700, C.concrete, 12)
    s += rect(610, 360, 10, 340, C.paper, 'fill-opacity=".35"') + rect(668, 360, 10, 340, C.paper, 'fill-opacity=".35"')
    // amostrador
    s += rect(628, 660, 32, 66, C.paper) + poly('628,726 660,726 644,748', C.paper)
    // resistência por profundidade
    s += line(980, 360, 980, 770, C.paper, 5)
    ;[70, 120, 95, 160, 210, 280, 350].forEach((v, i) => { s += rect(984, 380 + i * 56, v, 30, C.data) })
    s += waterLevel(556, 0, 590, 300)
    return s
  },

  'sondagem-rotativa-e-mista': () => {
    let s = layer(260, 190, C.soil1, 'dots') + layer(450, 150, C.soil2, 'lines') + layer(600, 300, C.rock, 'diag') + ground(260)
    // matacão isolado no meio do solo
    s += path_('M330 505c20-62 110-72 156-34 34 30 28 82-24 98-62 18-150-6-132-64z', C.paper, 5, C.rock)
    s += path_('M360 498l40 22 22-14M430 545l34-24', C.paper, 3, 'none', 'stroke-opacity=".55"')
    // furo, haste e coroa
    s += rect(588, 260, 84, 450, C.bg) + line(630, 150, 630, 660, C.concrete, 22) + rect(596, 652, 68, 46, C.orange)
    ;[600, 622, 644].forEach((x) => { s += rect(x, 698, 16, 16, C.paper) })
    // sonda e sentido de rotação
    s += rect(570, 140, 120, 62, C.steel) + line(520, 260, 590, 150, C.concrete, 10) + line(740, 260, 670, 150, C.concrete, 10)
    s += path_('M548 232a86 30 0 0 0 164 0', C.orange, 7) + poly('712,214 730,246 696,242', C.orange)
    // caixa de testemunhos
    s += rect(860, 300, 480, 350, C.bg, `stroke="${C.paper}" stroke-width="8"`)
    const rows = [[150, 92, 70, 96], [60, 52, 118, 66, 104], [210, 188], [96, 150, 40, 110]]
    rows.forEach((row, r) => {
      let x = 884
      row.forEach((w, i) => { const y = 322 + r * 80; s += rect(x, y, w, 52, (r + i) % 3 === 0 ? C.concreteShade : C.concrete, 'rx="9"') + rect(x, y, w, 52, 'url(#gravel)', 'rx="9"'); x += w + 12 })
      if (r < 3) s += line(860, 388 + r * 80, 1340, 388 + r * 80, C.paper, 4, 'stroke-opacity=".6"')
    })
    return s
  },

  'estaca-franki-base-alargada': () => {
    let s = layer(260, 200, C.soil1, 'dots') + layer(460, 180, C.soil2, 'lines') + layer(640, 260, C.soil3, 'cross') + ground(260)
    const tube = (cx, top, bottom) => line(cx - 46, top, cx - 46, bottom, C.concrete, 12) + line(cx + 46, top, cx + 46, bottom, C.concrete, 12)
    // 1. cravação com a bucha na ponta
    s += rect(380, 150, 80, 430, C.bg) + rect(386, 524, 68, 56, C.orange) + rect(386, 524, 68, 56, 'url(#gravel)') + tube(420, 150, 580)
    s += rect(400, 300, 40, 150, C.paper) + arrow(300, 200, 300, 420, C.orange, 8, 28)
    // 2. base sendo formada
    s += rect(760, 150, 80, 520, C.bg) + path_('M754 668c-70 6-80 96 46 100 126-4 116-94 46-100z', C.orange, 0, C.orange) + tube(800, 150, 668)
    s += rect(780, 450, 40, 150, C.paper) + arrow(800, 610, 800, 704, C.paper, 8, 26)
    s += arrow(698, 718, 626, 718, C.paper, 7, 24) + arrow(902, 718, 974, 718, C.paper, 7, 24)
    // 3. fuste concretado e tubo saindo
    s += rect(1134, 260, 92, 410, C.concrete) + path_('M1134 660c-76 8-90 106 46 110 136-4 122-102 46-110z', C.orange, 0, C.orange)
    ;[1158, 1180, 1202].forEach((x) => { s += line(x, 190, x, 660, C.steelDark, 5) })
    for (let y = 300; y < 660; y += 60) s += line(1154, y, 1206, y, C.steelDark, 4)
    s += tube(1180, 130, 400) + arrow(1300, 400, 1300, 190, C.orange, 8, 28)
    return s
  },

  'estaca-escavada-quando-usar': () => {
    let s = layer(250, 190, C.soil1, 'dots') + layer(440, 190, C.soil2, 'lines') + layer(630, 270, C.soil3, 'cross') + ground(250)
    // furo com lama, concreto subindo do fundo e tubo
    s += rect(640, 250, 240, 520, C.slurry) + rect(640, 560, 240, 210, C.concrete) + rect(640, 560, 240, 210, 'url(#gravel)')
    s += line(640, 215, 640, 360, C.paper, 12) + line(880, 215, 880, 360, C.paper, 12)
    ;[668, 702, 818, 852].forEach((x) => { s += line(x, 200, x, 740, C.orange, 7) })
    for (let y = 300; y <= 720; y += 70) s += line(668, y, 702, y, C.orange, 5) + line(818, y, 852, y, C.orange, 5)
    s += rect(738, 150, 44, 560, C.steel) + poly('700,140 820,140 782,196 738,196', C.paper)
    s += arrow(760, 640, 760, 730, C.paper, 7) + arrow(718, 548, 718, 470, C.paper, 6) + arrow(802, 548, 802, 470, C.paper, 6)
    // caçamba ao lado
    s += line(1130, 130, 1130, 240, C.concrete, 14) + path_('M1062 240h136v140l-26 34h-84l-26-34z', C.paper, 7, C.steelDark)
    ;[1076, 1108, 1140, 1172].forEach((x) => { s += poly(`${x},414 ${x + 22},414 ${x + 11},448`, C.paper) })
    s += line(1062, 288, 1198, 288, C.paper, 4)
    s += waterLevel(500, 880, 1600, 1000)
    return s
  },

  'estacas-pre-moldadas-de-concreto': () => {
    let s = layer(470, 130, C.soil1, 'dots') + layer(600, 150, C.soil2, 'lines') + layer(750, 150, C.soil3, 'cross') + ground(470)
    // torre, martelo e peça sendo cravada
    s += line(930, 90, 930, 470, C.steel, 18) + line(1040, 470, 934, 190, C.steel, 10)
    s += rect(804, 130, 92, 108, C.steelDark, `stroke="${C.paper}" stroke-width="6"`) + rect(814, 250, 72, 26, C.paper)
    ;[[760, 252, 714, 232], [758, 282, 708, 282], [940, 262, 986, 242]].forEach((p) => { s += line(...p, C.orange, 8) })
    s += rect(818, 276, 64, 250, C.concrete) + rect(818, 526, 64, 190, C.concrete) + poly('818,716 882,716 850,768', C.concrete)
    s += rect(808, 510, 84, 32, C.orange)
    s += line(836, 290, 836, 700, C.concreteShade, 4) + line(864, 290, 864, 700, C.concreteShade, 4)
    // peças estocadas, com a seção à vista
    ;[[300, 400], [420, 400], [360, 330]].forEach(([x, y]) => {
      s += rect(x, y, 108, 68, C.concrete, `stroke="${C.bg}" stroke-width="5"`)
      ;[[22, 18], [86, 18], [22, 50], [86, 50]].forEach(([dx, dy]) => { s += circle(x + dx, y + dy, 7, C.orange) })
    })
    return s
  },

  'controle-do-concreto-em-estacas': () => {
    let s = ground(690, 240, 1360)
    // cone de abatimento retirado (contorno) e concreto abatido
    s += path_('M390 690L452 300h96l62 390', C.paper, 5, 'none', 'stroke-dasharray="20 14" stroke-opacity=".8"')
    s += path_('M334 690c20-70 52-160 94-208 26-30 118-34 150-2 44 46 74 142 90 210z', C.concrete, 0, C.concrete)
    s += path_('M334 690c20-70 52-160 94-208 26-30 118-34 150-2 44 46 74 142 90 210z', C.concrete, 0, 'url(#gravel)')
    s += line(360, 300, 700, 300, C.orange, 10) + arrow(690, 380, 690, 306, C.orange, 7) + arrow(690, 390, 690, 458, C.orange, 7) + line(560, 464, 716, 464, C.paper, 4, 'stroke-dasharray="12 10"')
    // corpos de prova e prensa
    const cp = (x) => rect(x, 520, 104, 170, C.concrete) + rect(x, 520, 104, 170, 'url(#gravel)') + `<ellipse cx="${x + 52}" cy="520" rx="52" ry="14" fill="${C.paper}"/>`
    s += cp(820) + cp(950)
    s += rect(1120, 250, 26, 440, C.steel) + rect(1314, 250, 26, 440, C.steel) + rect(1100, 230, 260, 46, C.steel)
    s += rect(1206, 276, 48, 150, C.paper) + rect(1160, 426, 140, 34, C.paper) + cp(1178)
    s += rect(1160, 460, 140, 46, C.bg) + rect(1160, 484, 140, 26, C.paper) + arrow(1230, 300, 1230, 420, C.orange, 10, 30)
    s += path_('M1214 526l26 46-22 34 30 50-8 34', C.orange, 7)
    return s
  },

  'prova-de-carga-em-estacas': () => {
    let s = layer(500, 140, C.soil1, 'dots') + layer(640, 260, C.soil2, 'lines') + ground(500)
    // estacas de reação, tirantes e viga
    ;[400, 960].forEach((x) => { s += pile(x, 500, 800, 54, C.concreteShade) + line(x, 262, x, 510, C.paper, 10) + rect(x - 34, 226, 68, 22, C.paper) })
    s += rect(350, 248, 660, 74, C.steel) + line(350, 266, 1010, 266, C.paper, 4) + line(350, 304, 1010, 304, C.paper, 4)
    // estaca ensaiada e macaco
    s += pile(680, 478, 800, 76) + rect(630, 452, 100, 28, C.paper) + rect(644, 396, 72, 56, C.orange) + rect(662, 322, 36, 74, C.paper)
    s += arrow(760, 340, 760, 450, C.orange, 8, 26) + arrow(560, 450, 560, 340, C.paper, 6, 22)
    // viga de referência e relógios comparadores
    s += line(300, 430, 590, 430, C.concrete, 7) + line(770, 430, 880, 430, C.concrete, 7) + line(300, 430, 300, 500, C.concrete, 7) + line(880, 430, 880, 500, C.concrete, 7)
    ;[590, 770].forEach((x) => { s += circle(x, 430, 30, C.bg, `stroke="${C.paper}" stroke-width="6"`) + line(x, 430, x + 16, 414, C.orange, 5) + line(x, 460, x, 474, C.paper, 5) + line(x, 474, x < 680 ? 630 : 730, 474, C.paper, 5) })
    // curva carga x recalque
    s += line(1090, 170, 1090, 430, C.paper, 6) + line(1090, 170, 1360, 170, C.paper, 6)
    for (let i = 1; i < 4; i++) s += line(1090, 170 + i * 66, 1360, 170 + i * 66, C.paper, 2, 'stroke-opacity=".2"')
    s += path_('M1090 170C1180 188 1262 222 1296 290C1320 340 1330 378 1338 412', C.data, 10)
    ;[[1090, 170], [1167, 187], [1244, 219], [1296, 290], [1338, 412]].forEach(([x, y]) => { s += circle(x, y, 11, C.data) })
    return s
  },

  'recalque-o-que-e-e-quando-preocupa': () => {
    let s = layer(560, 90, C.soil1, 'dots') + poly('0,650 640,650 1600,650 1600,820 1100,820 640,700 0,700', C.soil2) + poly('0,650 1600,650 1600,820 1100,820 640,700 0,700', 'url(#lines)')
    s += poly('0,700 640,700 1100,820 1600,820 1600,900 0,900', C.rock) + poly('0,700 640,700 1100,820 1600,820 1600,900 0,900', 'url(#diag)') + ground(560)
    // posição original e prédio girado
    s += rect(560, 170, 430, 390, 'none', `stroke="${C.paper}" stroke-width="5" stroke-dasharray="18 14" stroke-opacity=".55"`)
    let b = rect(560, 170, 430, 390, C.steelDark, `stroke="${C.paper}" stroke-width="7"`)
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) b += rect(596 + c * 100, 204 + r * 88, 58, 50, C.bg, `stroke="${C.concrete}" stroke-width="4"`)
    b += rect(572, 560, 96, 44, C.concrete) + rect(882, 560, 96, 44, C.concrete)
    b += path_('M884 262l-34 40 12 30-50 52 10 28-44 46', C.orange, 9) + path_('M978 340l-30 34 10 26-38 44', C.orange, 7)
    s += `<g transform="rotate(5 560 560)">${b}</g>`
    s += arrow(520, 470, 520, 540, C.paper, 7) + arrow(1130, 450, 1130, 625, C.orange, 11, 34)
    s += line(1010, 560, 1200, 560, C.paper, 4, 'stroke-dasharray="12 10"') + line(1010, 625, 1200, 625, C.orange, 4, 'stroke-dasharray="12 10"')
    return s
  },

  'fundacao-rasa-ou-profunda': () => {
    // esquerda: solo bom perto da superfície; direita: camada mole sobre solo resistente
    let s = layer(330, 230, C.soil3, 'cross', 0, 790) + layer(560, 340, C.soil1, 'dots', 0, 790)
    s += layer(330, 300, C.soil2, 'lines', 810, 790) + layer(630, 270, C.soil3, 'cross', 810, 790)
    s += ground(330, 0, 790) + ground(330, 810, 1600) + line(800, 130, 800, 900, C.paper, 4, 'stroke-opacity=".5"')
    // sapata
    s += rect(486, 150, 68, 250, C.concrete) + poly('490,400 550,400 660,440 660,478 380,478 380,440', C.orange)
    ;[420, 480, 540, 600].forEach((x) => { s += arrow(x, 486, x, 548, C.paper, 6) })
    s += path_('M380 480c-10 190 290 190 280 0', C.paper, 4, 'none', 'stroke-dasharray="14 12" stroke-opacity=".7"')
    // estaca com bloco
    s += rect(1046, 150, 68, 190, C.concrete) + rect(990, 340, 180, 62, C.concreteShade) + pile(1080, 402, 765, 66)
    ;[450, 520, 590, 660].forEach((y) => { s += arrow(1000, y + 40, 1000, y - 6, C.paper, 5, 18) + arrow(1160, y + 40, 1160, y - 6, C.paper, 5, 18) })
    s += arrow(1080, 856, 1080, 778, C.paper, 7, 24)
    return s
  },

  'melhoramento-de-solo': () => {
    let s = layer(420, 300, C.soil2, 'lines') + layer(720, 180, C.rock, 'diag') + ground(420)
    // aterro de sobrecarga
    s += poly('360,420 520,270 1160,270 1320,420', C.soil3) + poly('360,420 520,270 1160,270 1320,420', 'url(#dots)') + path_('M360 420L520 270H1160L1320 420', C.paper, 6)
    ;[600, 720, 840, 960, 1080].forEach((x) => { s += arrow(x, 160, x, 252, C.paper, 7, 24) })
    // colunas granulares até a camada firme, com a água saindo
    ;[450, 625, 800, 975, 1150].forEach((x) => {
      s += rect(x - 34, 422, 68, 328, C.orange) + rect(x - 34, 422, 68, 328, 'url(#gravel)')
      s += arrow(x, 640, x, 470, C.water, 8, 26)
    })
    ;[537, 712, 887, 1062].forEach((x) => { s += arrow(x + 40, 580, x - 38, 580, C.water, 5, 18) })
    s += waterLevel(486, 0, 380, 300)
    return s
  },

  'quanto-custa-uma-fundacao': () => {
    let s = ''
    // planta: blocos e estacas (quantidade)
    ;[330, 560].forEach((x) => [200, 420, 640].forEach((y, j) => {
      s += line(x + 65, y + 65, x + 295, y + 65, C.paper, 2, 'stroke-opacity=".25"')
      const n = j === 1 ? 4 : 2
      s += rect(x, y, 140, n === 4 ? 140 : 90, 'none', `stroke="${C.paper}" stroke-width="6"`)
      const pts = n === 4 ? [[38, 38], [102, 38], [38, 102], [102, 102]] : [[38, 45], [102, 45]]
      pts.forEach(([dx, dy]) => { s += circle(x + dx, y + dy, 24, C.orange) })
    }))
    s += line(330, 150, 700, 150, C.paper, 4) + line(330, 132, 330, 168, C.paper, 4) + line(700, 132, 700, 168, C.paper, 4)
    // corte: comprimento e diâmetro no solo
    s += layer(260, 220, C.soil1, 'dots', 840, 640) + layer(480, 180, C.soil2, 'lines', 840, 640) + layer(660, 120, C.soil3, 'cross', 840, 640) + ground(260, 840, 1480)
    s += pile(1080, 220, 750, 120)
    s += arrow(1240, 500, 1240, 262, C.paper, 6) + arrow(1240, 500, 1240, 748, C.paper, 6) + line(1150, 262, 1270, 262, C.paper, 4) + line(1100, 748, 1270, 748, C.paper, 4)
    s += arrow(1080, 160, 1022, 160, C.paper, 6, 18) + arrow(1080, 160, 1138, 160, C.paper, 6, 18) + line(1020, 135, 1020, 215, C.paper, 4) + line(1140, 135, 1140, 215, C.paper, 4)
    return s
  },
}

const out = path.resolve('public/images/blog')
await fs.mkdir(out, { recursive: true })
for (const [slug, draw] of Object.entries(covers)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">${defs}${rect(0, 0, 1600, 900, C.bg)}${rect(0, 0, 1600, 900, 'url(#grid)')}${draw()}</svg>\n`
  await fs.writeFile(path.join(out, `${slug}.svg`), svg)
}
console.log(`gen-capas: ${Object.keys(covers).length} capas em public/images/blog`)

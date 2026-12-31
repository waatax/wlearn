// 在專案根目錄執行。需 Node 22 以上及 d3-geo 3.1.1。
// 第一個參數可傳入已下載的 Natural Earth 5.1.2 國界檔。
import { readFileSync, writeFileSync } from 'node:fs';
import { geoMercator, geoPath } from 'd3-geo';

const source = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_countries.geojson';
const { features } = process.argv[2] ? JSON.parse(readFileSync(process.argv[2])) : await (await fetch(source)).json();
const file = 'public/polyglot/world.json';
const world = JSON.parse(readFileSync(file));
const { terr } = world;
const width = 1000;
// 球面麥卡托以東經 150 度為中央經線，只平移圖磚接縫，不改變比例。
const projection = geoMercator().rotate([-150, 0]).scale(width / (2 * Math.PI)).translate([500, 500]);
const path = geoPath(projection).digits(1);
const round = n => Math.round(n * 10) / 10;
const box = ([west, north, east, south]) => {
    const [x, y] = projection([west, north]);
    const [right, bottom] = projection([east, south]);
    return [x, y, right - x, bottom - y].map(round);
};
// 只裁切檢視範圍，保留北極圈島嶼與南端有人居住的地區。
const top = projection([0, 84.5])[1];
world.view = [0, round(top), width, round(projection([0, -60])[1] - top)];
world.regions = Object.fromEntries(Object.entries({
    easia: [94, 55, 149, -12], sasia: [45, 56, 100, 4],
    europe: [-25, 72, 46, 34], africa: [-24, 41, 65, -36],
    namerica: [-170, 73, -51, 14], latam: [-119, 34, -32, -57],
    oceania: [109, 5, -167, -49],
}).map(([id, coords]) => [id, box(coords)]));
world.bg = [];
const seen = new Set();
for (const feature of features) {
    const p = feature.properties;
    if (p.ISO_A2_EH === 'AQ') continue;
    const id = p.ISO_A2_EH;
    const d = path(feature);
    if (!terr[id]) {
        world.bg.push(d);
        continue;
    }
    const t = terr[id];
    if (seen.has(id)) {
        t.d += d;
        continue;
    }
    seen.add(id);
    // 俄羅斯原始標籤靠近歐洲，移至本土中部以利聚焦。
    const point = id === 'RU' ? [97, 63] : [p.LABEL_X, p.LABEL_Y];
    [t.x, t.y] = projection(point).map(round);
    t.d = d;
}
for (const [id, t] of Object.entries(terr)) {
    if (t.x === undefined) continue;
    if (!seen.has(id) || !t.d || !Number.isFinite(t.x + t.y) || t.y < top || t.y > top + world.view[3]) throw Error(id);
}
writeFileSync(file, JSON.stringify(world));

// 从旧版自包含 HTML 中抽取 DATA 数组，转成系统数据文件
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');

function pick(html, re) {
  const m = html.match(re);
  if (!m) throw new Error('未匹配到: ' + re);
  return m[1];
}

function convert(src, outName, meta) {
  const html = fs.readFileSync(path.join(root, src), 'utf8');
  const dataBody = pick(html, /const DATA = \[([\s\S]*?)\n\];/);
  const types = pick(html, /const TYPES=\[([^\]]*)\];/);
  const cores = pick(html, /const CORES=\[([^\]]*)\];/);
  const rfs = pick(html, /const RFS=\[([^\]]*)\];/);
  const regions = (html.match(/const REGIONS=\[([^\]]*)\];/) || [,''])[1];

  const out = `// 由 _tools/extract.js 从 ${src} 自动抽取，${new Date().toISOString().slice(0,10)}
window.QDATA = window.QDATA || {};
window.QDATA.${outName} = {
  title: ${JSON.stringify(meta.title)},
  desc: ${JSON.stringify(meta.desc)},
  icon: ${JSON.stringify(meta.icon)},
  facets: [
    { key: 't', label: '类型', values: [${types}] },
    { key: 'c', label: '内核', values: [${cores}] },
    { key: 'r', label: '射频', values: [${rfs}] },${regions ? `
    { key: 'region', label: '地区', values: [${regions}] },` : ''}
  ],
  searchKeys: ['v','e','s','m','f'],
  items: [${dataBody}
  ]
};
`;
  fs.writeFileSync(path.join(root, 'data', outName + '.js'), out, 'utf8');
  const count = (dataBody.match(/\{v:/g) || []).length;
  console.log(`${outName}: 抽取 ${count} 条 -> data/${outName}.js`);
}

convert('arm_mcu_vendors.html', 'mcu_cn', {
  title: '国产 MCU / SoC 厂商', icon: '🇨🇳',
  desc: '中国大陆厂商，覆盖 Cortex-M/A、RISC-V、Xtensa、自研核的 MCU、无线 SoC、车规 SoC 与 CPU IP'
});
convert('global_chip_vendors.html', 'mcu_global', {
  title: '境外 MCU / SoC 厂商', icon: '🌍',
  desc: '中国大陆以外主要厂商（含中国台湾地区企业），覆盖 Cortex-M/A、Neoverse、RISC-V 与自研核'
});

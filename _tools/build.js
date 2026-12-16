// 从 JSON 数据源生成 data/bundle.js，供 file:// 双击打开时降级使用
// 用法: node _tools/build.js
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const dataDir = path.join(root, 'data');

const jsonFiles = fs.readdirSync(dataDir).filter(f => f.endsWith('.json')).sort();
if (!jsonFiles.length) throw new Error('data/ 下没有 JSON 文件');

let out = '// 由 _tools/build.js 从 JSON 数据源自动生成，请勿手工编辑\n';
out += 'window.QDATA = window.QDATA || {};\n';

jsonFiles.forEach(f => {
  const id = f.replace(/\.json$/, '');
  const json = fs.readFileSync(path.join(dataDir, f), 'utf8').trim();
  // 校验 JSON 合法
  JSON.parse(json);
  if (id === 'catalog') {
    out += `window.QCATALOG = ${json};\n`;
  } else {
    out += `window.QDATA[${JSON.stringify(id)}] = ${json};\n`;
  }
  console.log('打包', f, '->', id);
});

fs.writeFileSync(path.join(dataDir, 'bundle.js'), out, 'utf8');
console.log('生成 data/bundle.js', (out.length / 1024).toFixed(1) + ' KB');

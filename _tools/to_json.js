// 将 data/*.js 中的 window 对象序列化为标准 JSON，作为唯一数据源
// 用法: node _tools/to_json.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '..');
const dataDir = path.join(root, 'data');
const legacyDir = path.join(__dirname, 'legacy');

const ctx = { window: {}, console };
vm.createContext(ctx);

fs.readdirSync(legacyDir)
  .filter(f => f.endsWith('.js'))
  .sort()
  .forEach(f => {
    const code = fs.readFileSync(path.join(legacyDir, f), 'utf8');
    vm.runInContext(code, ctx, { filename: f });
    console.log('读取', f);
  });

function write(name, obj) {
  const out = path.join(dataDir, name + '.json');
  fs.writeFileSync(out, JSON.stringify(obj, null, 2) + '\n', 'utf8');
  console.log('生成', path.relative(root, out), Array.isArray(obj) ? obj.length + ' 条' : '');
}

if (ctx.window.QCATALOG) write('catalog', ctx.window.QCATALOG);
Object.entries(ctx.window.QDATA || {}).forEach(([id, v]) => write(id, v));

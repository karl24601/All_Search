// 修改 AllSearch.user.js 之后运行 node 维护/build-plugin.cjs，再运行 node 维护/test.cjs。
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const src = read(path.join(root, 'AllSearch.user.js'));
const file = path.join(root,'全搜.popclipext','Config.js');
const plugin = read(file);
// 仅复制显式共享区。移动浏览器内部函数或更改注释不会影响插件。
const begin = '  // BEGIN SHARED\n';
const end = '  // END SHARED';
const start = src.indexOf(begin);
const finish = src.indexOf(end);
if (start < 0 || finish <= start || start !== src.lastIndexOf(begin) || finish !== src.lastIndexOf(end)) {
  throw Error('全搜共享区标记缺失、重复或顺序错误');
}
const shared = '// 由 AllSearch.user.js 生成，修改后请重新同步。\n' +
  src.slice(start + begin.length, finish).trimEnd();
const block = /\/\/ BEGIN AllSearch\n[\s\S]*?\/\/ END AllSearch/;
if (!block.test(plugin)) throw Error('未找到插件同步区');
const result = plugin.replace(block, () => '// BEGIN AllSearch\n'+shared+'\n// END AllSearch');
if (process.argv.includes('--check') || require.main !== module) {
  if (result !== plugin) throw Error('插件未同步，请运行 node 维护/build-plugin.cjs');
} else if (result !== plugin) fs.writeFileSync(file, result);

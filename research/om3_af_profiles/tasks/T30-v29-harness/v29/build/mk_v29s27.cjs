// Thirty-ninth step: the AF Button page's extra candidate texts are an exact literal list: the two added rows' labels
// and the Position Link row's value with the link Off (dev run d16: '@A040@AF Target Mode', 'AF-ON Position Link',
// 'Off'). The check is exact set equality, not a substring match.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["          ok('v29', 'literal: the extra texts are the added rows (' + check.extra.join(', ') + ')', !!extra && extra.every((t) => check.extra.some((x) => t.includes(x))), { extra });",
   "          ok('v29', 'literal: the extra texts are exactly ' + JSON.stringify(check.extra), !!extra && same([...new Set(extra)].sort(), [...check.extra].sort()), { extra });"],
]);
edit('plan_v16.mjs', [
  ["...refT('afbutton', 'stockSubset', ['AF Target Mode', 'AF-ON Position Link'])", "...refT('afbutton', 'stockSubset', ['@A040@AF Target Mode', 'AF-ON Position Link', 'Off'])"],
]);
console.log('ok');

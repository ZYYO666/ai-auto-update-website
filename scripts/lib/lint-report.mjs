export function fail(label, problems) {
  console.error(`[${label}] 失败，共 ${problems.length} 个问题：`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

export function pass(label, lines = []) {
  console.log(`[${label}] 通过`);
  for (const line of lines) console.log(`  - ${line}`);
}

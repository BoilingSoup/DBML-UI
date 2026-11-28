//! Probe: what does THEIR engine's interpreted Table carry as `indexes`
//! for the demo's ground_stations? Settles whether the hover card's
//! second "(id, channel)" bullet is the interpret-time composite-pk
//! synthesis (interpret.ts:84) or client-side ref-derived entries.
//!
//!   npx tsx idxprobe.ts <file.dbml>
import { readFileSync } from 'node:fs';
import {
  Compiler, Filepath, MemoryProjectLayout,
} from '../upstream/dbml/packages/dbml-parse/src/index.js';

const path = process.argv[2];
const content = readFileSync(path, 'utf8');
const layout = new MemoryProjectLayout();
const compiler = new Compiler(layout);
const fp = Filepath.from('/corpus/demo.dbml');
layout.setSource(fp, content);
const db: any = compiler.interpretFile(fp).getValue();
for (const t of db.tables ?? []) {
  console.log(`--- ${t.name}`);
  for (const ix of t.indexes ?? []) {
    console.log(JSON.stringify({
      name: ix.name ?? null,
      pk: ix.pk ?? false,
      unique: ix.unique ?? false,
      columns: (ix.columns ?? []).map((c: any) => ({
        value: c.value,
        type: c.type ?? null,
        sortOrder: c.sortOrder ?? null,
      })),
      synthetic: ix.token?.start?.offset === -1,
    }));
  }
}

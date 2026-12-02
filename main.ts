// u-agentfid001-where-the-gps-finally-gives-up-907f5e62: one GPS line, written to entry.txt.
import * as fs from 'node:fs';
import * as path from 'node:path';

const line = "For the last four miles, I have been making up turns because I genuinely do not know where you went.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const filePath = path.join(outputDir, 'entry.txt');

fs.writeFileSync(filePath, line, 'utf8');

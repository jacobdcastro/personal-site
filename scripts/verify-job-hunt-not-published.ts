import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

// post-build guard: job-hunt/ must never land in dist/client or public output.
const root = join(import.meta.dirname, "..");
const roots = [join(root, "dist", "client"), join(root, "public")];
const banned = "job-hunt";

function walk(dir: string): string[] {
	if (!statSync(dir, { throwIfNoEntry: false })?.isDirectory()) {
		return [];
	}
	const hits: string[] = [];
	for (const name of readdirSync(dir)) {
		const path = join(dir, name);
		if (name === banned || path.includes(`${banned}/`) || path.includes(`${banned}\\`)) {
			hits.push(path);
			continue;
		}
		const st = statSync(path);
		if (st.isDirectory()) {
			hits.push(...walk(path));
		}
	}
	return hits;
}

const violations = roots.flatMap((dir) => walk(dir));
if (violations.length > 0) {
	console.error("job-hunt material must not be published:");
	for (const path of violations) {
		console.error(`  ${path}`);
	}
	process.exit(1);
}

console.log("verified: no job-hunt paths in dist/client or public");
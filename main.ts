import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Hot Honey Butter Toast

1 thick slice of white bread, 1 tbsp salted butter, 1 tbsp honey, a pinch of chilli flakes, a pinch of flaky sea salt.

1. Spread the butter thickly on one side of the bread. 2. Toast butter-side up in a hot dry pan over medium-high heat for 2-3 minutes, until golden and crisp at the edges. 3. Drizzle the honey over the hot toast so it melts into the crumb. 4. Scatter the chilli flakes and sea salt on top.

Sweet, salty, gently fiery - crunchy outside, buttery-soft inside. Eat it at once, standing in the kitchen, honey still warm.
`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");

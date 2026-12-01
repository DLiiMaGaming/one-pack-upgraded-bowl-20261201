import { mkdirSync, writeFileSync } from "node:fs";

// One Pack, One Seriously Upgraded Bowl — make.fun entry.
// Writes a single upgraded instant-noodle recipe (1 pack) to /output/entry.txt.
const entry = `Miso-Lime Chicken Noodles, one pack.

1 pack instant noodles + seasoning sachet.
BROTH: 1 tsp miso, 1 tsp sesame oil, 1/2 tsp chilli crisp, 1 tsp lime juice.
PROTEIN: 80 g chicken thigh, sliced thin.
VEG: 40 g spinach, 3 spring onions, 30 g bean sprouts.
EGG: 1. TOPPINGS: 1 tsp sesame seeds, 1 tsp fried shallots.

1. Boil 500 ml water on high; stir in seasoning, miso, chilli crisp, 30 seconds.
2. Add chicken; simmer medium heat 2 minutes.
3. Add noodles, cook 2 minutes. Add spinach and sprouts, cook 30 seconds.
4. Crack egg in the centre, lid on, medium-low 2 minutes, white set, yolk runny.
5. Off heat, stir in sesame oil and lime juice. Top with onions, seeds, shallots.

VARIATIONS: Peanut: swap miso for 1 tbsp peanut butter + 1/2 tsp chilli crisp. Veggie: swap chicken for 100 g tofu + 1 tsp soy sauce.

TIPS: Cook noodles 30 seconds under pack time; they finish in the broth, not soggy. Lime and oil go in off heat so brightness survives. Taste first — miso + sachet is salty enough.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`Wrote entry.txt (${entry.length} characters)`);

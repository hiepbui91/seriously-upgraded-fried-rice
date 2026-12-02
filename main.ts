import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Golden Chilli-Honey Fried Rice: turmeric-gold grains, honey-chilli
// glaze, charred sweetcorn and crispy-edged egg — the upgrade is the
// sauce (fish sauce + lime + honey + chilli + turmeric, no soy at all)
// plus a screaming-hot wok and a 60-second untouched char.
const RECIPE =
  "Golden Chilli-Honey Fried Rice (serves 2). Sauce: 1 tbsp fish sauce, 1 tbsp lime juice, 1 tbsp honey, 1 tsp chilli flakes, 1 tsp ground turmeric. Protein: 200 g chicken thigh, diced. Veg: 100 g charred sweetcorn, 80 g peas, 3 spring onions, sliced. Egg: 2 eggs. Aromatics: 3 garlic cloves, 1 tbsp grated ginger, 2 shallots, sliced. Heat a wok on high until smoking, add 1 tbsp oil and fry the chicken 4 minutes until golden; set aside. Fry shallots, garlic and ginger 30 seconds. Push aside, scramble the eggs 1 minute, then add 400 g cold day-old rice; pour the sauce around the wok's hot edge so it sizzles and caramelises, then toss 2 minutes on high. Fold in the corn, peas and chicken; fry 2 more minutes. Finish with spring onions. Variations: swap the chicken for prawns or crispy tofu; stir in kimchi for tang. Tips: use cold day-old rice; keep the wok screaming hot and never crowd it; let the rice sit untouched 60 seconds so the grains char instead of steaming.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = RECIPE + "\n";
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} is outside 1..1000`);
}
if (!RECIPE.trim()) {
  throw new Error("entry text must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);

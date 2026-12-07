import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Perfect Dish: Soto Ayam Lamongan (East Java), serves 4.
// Deterministic: a constant string, no network, no clock, no randomness.
const RECIPE = `Soto Ayam Lamongan (East Java) — serves 4
Ingredients: 1 chicken, 1 kg, 2 L water, 4 garlic cloves, 6 shallots, 3 cm turmeric, 2 stalks lemongrass, 3 lime leaves, 1 tsp coriander, ½ tsp pepper, 100 g each rice vermicelli and bean sprouts, 2 boiled eggs, 4 tbsp koya (prawn crackers + fried garlic), spring onions, 1 lime, salt, sambal.
1. Simmer chicken 35 minutes until the meat pulls from the bone; shred, keep the broth.
2. Pound garlic, shallots, turmeric and coriander; fry in 2 tbsp oil over medium heat 3 minutes until fragrant, then stir into the broth with lemongrass and lime leaves. Simmer 10 minutes; season with salt and sugar.
3. Soak vermicelli 3 minutes until soft; drain. Blanch sprouts 30 seconds.
4. Ladle broth over the vermicelli; top with chicken, sprouts, egg and spring onion. Shower with koya; serve with lime and sambal.
Clear gold broth, lemony from lime leaf; koya melts in, thickening every spoonful with garlicky crunch.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");

// Sauvage at Home: One DIY Recipe — make.fun entry (rewrite)
// Writes the Sauvage-style DIY recipe to /output/entry.txt.
// Gate: UTF-8, 1-1000 characters, not only whitespace.
import fs from "node:fs";

const dash = "\u2014";
const sections = [
  `DIY Sauvage-style Eau de Parfum (inspired-by, not the commercial formula). Concentrate ${dash} 150 drops (about 7.5 ml) in a dark glass bottle.`,
  "Top: Calabrian bergamot essential oil, 40 drops.",
  "Heart: lavender 30 drops, Sichuan pepper 15 drops, star anise 10 drops.",
  "Base: ambroxan 10% solution 35 drops, vanilla absolute 10% solution 20 drops.",
  "Add base first, then heart, then top; cap and shake.",
  "Macerate 2 weeks in a cool, dark place, shaking daily.",
  `Dilute: pour the 7.5 ml concentrate into 42.5 ml perfumer's alcohol (190-proof) for 50 ml at 15% EDP; rest 48 hours, then use.`,
  `Safety: patch-test one drop on your inner forearm and wait 24 hours; alcohol is flammable ${dash} no flame or heat nearby, mix with ventilation; bergamot is phototoxic, so avoid sun on freshly sprayed skin; store in dark glass, cool and dark, away from children.`,
];
const entry = sections.join(" ");

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
console.log(`entry.txt written (${entry.length} characters)`);

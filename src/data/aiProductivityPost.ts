import type { BlogPost } from "./blog";
import en from "./blog-locales/ai-productivity-and-competitive-advantage/en.json";
import zh from "./blog-locales/ai-productivity-and-competitive-advantage/zh.json";
import de from "./blog-locales/ai-productivity-and-competitive-advantage/de.json";
import fr from "./blog-locales/ai-productivity-and-competitive-advantage/fr.json";
import it from "./blog-locales/ai-productivity-and-competitive-advantage/it.json";
import ru from "./blog-locales/ai-productivity-and-competitive-advantage/ru.json";
import es from "./blog-locales/ai-productivity-and-competitive-advantage/es.json";
import uk from "./blog-locales/ai-productivity-and-competitive-advantage/uk.json";

const previousSlug = "ai-productivity-and-competitive-advantage";
const directory = `/blog/${previousSlug}`;
const tagNames = ["AI", "DigitalEconomy", "PoliticalEconomy", "AIGovernance"];

export const aiProductivityPost: BlogPost = {
  slug: "ai-advantage",
  aliases: [previousSlug],
  author: "Henry Yang",
  publishedAt: "2026-11-29",
  originalLanguage: "en",
  cover: `${directory}/p121-sequence-of-bets.png`,
  coverWidth: 2063,
  coverHeight: 1506,
  coverFit: "contain",
  gallery: [
    { src: `${directory}/p029-ai-progress.png`, width: 2063, height: 1550, afterParagraph: 1 },
    { src: `${directory}/p031-scaling-loops.png`, width: 1408, height: 1691, afterParagraph: 2 },
    { src: `${directory}/p033-virtual-department.png`, width: 2063, height: 1705, afterParagraph: 3 },
    { src: `${directory}/p047-ai-spend.png`, width: 1392, height: 1661, afterParagraph: 3 },
    { src: `${directory}/p115-corporate-value.png`, width: 2113, height: 2061, afterParagraph: 4 },
    { src: `${directory}/p119-mona-lisa.png`, width: 1451, height: 927, afterParagraph: 4 },
    { src: `${directory}/p123-july-risk-review.png`, width: 1457, height: 896, afterParagraph: 5 },
    { src: `${directory}/p062-capital-and-regulation.png`, width: 1452, height: 844, afterParagraph: 5 },
    { src: `${directory}/p148-closing-remarks.png`, width: 1452, height: 635, afterParagraph: 6 },
  ],
  tagLinks: Object.fromEntries(tagNames.map((tag) => [
    tag,
    `https://www.linkedin.com/search/results/all/?keywords=%23${tag.toLowerCase()}&origin=HASH_TAG_FROM_FEED`,
  ])),
  content: { en, zh, de, fr, it, ru, es, uk },
};

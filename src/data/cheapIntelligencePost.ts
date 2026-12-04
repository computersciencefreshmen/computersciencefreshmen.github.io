import type { BlogPost } from "./blog";
import { identity } from "./portfolio";
import zh from "./blog-locales/when-intelligence-becomes-cheap/zh.json";
import en from "./blog-locales/when-intelligence-becomes-cheap/en.json";
import de from "./blog-locales/when-intelligence-becomes-cheap/de.json";
import fr from "./blog-locales/when-intelligence-becomes-cheap/fr.json";
import it from "./blog-locales/when-intelligence-becomes-cheap/it.json";
import ru from "./blog-locales/when-intelligence-becomes-cheap/ru.json";
import es from "./blog-locales/when-intelligence-becomes-cheap/es.json";
import uk from "./blog-locales/when-intelligence-becomes-cheap/uk.json";

const directory = "/blog/when-intelligence-becomes-cheap";

export const cheapIntelligencePost: BlogPost = {
  slug: "when-intelligence-becomes-cheap",
  author: identity.name,
  publishedAt: "2026-12-04",
  cover: `${directory}/victoria-harbour-dusk.jpg`,
  coverWidth: 1706,
  coverHeight: 1280,
  gallery: [
    { src: `${directory}/central-skyline.jpg`, width: 1280, height: 1706, afterParagraph: 0 },
    { src: `${directory}/ifc-tower.jpg`, width: 1280, height: 1706, afterParagraph: 1 },
    { src: `${directory}/christmas-street-fair.jpg`, width: 1280, height: 1706, afterParagraph: 2 },
  ],
  disclaimer: {
    text: "Disclaimer: None of the above is AI-generated; all views and experiences are my own, typos included",
    translationNotes: {
      en: "AI-assisted translation. The author’s disclaimer below refers to the Chinese original.",
      de: "KI-gestützte Übersetzung. Der folgende Hinweis des Autors bezieht sich auf das chinesische Original.",
      fr: "Traduction assistée par IA. La déclaration de l’auteur ci-dessous porte sur le texte original en chinois.",
      it: "Traduzione assistita dall’IA. La dichiarazione dell’autore qui sotto si riferisce all’originale in cinese.",
      ru: "Перевод выполнен с помощью ИИ. Приведённое ниже заявление автора относится к китайскому оригиналу.",
      es: "Traducción asistida por IA. La declaración del autor que figura a continuación se refiere al original en chino.",
      uk: "Переклад виконано за допомогою ШІ. Наведена нижче заява автора стосується китайського оригіналу.",
    },
  },
  content: { zh, en, de, fr, it, ru, es, uk },
};

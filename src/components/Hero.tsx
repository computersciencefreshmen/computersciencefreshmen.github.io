import { localize, formatPeriod, localeName } from "../i18n";
import { education, getPublicCvUrl } from "../data/cv";
import { copy, identity } from "../data/portfolio";
import type { Locale } from "../types";
import { ArrowUpRight } from "./Icons";
import { FeaturedProjects } from "./FeaturedProjects";
import { LatestWriting } from "./Blog";

export function Hero({ locale }: { locale: Locale }) {
  return (
    <div className="home-page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow">{localize({ en: "SOFTWARE · DATA · AI & SOCIETY", zh: "软件 · 数据 · 人工智能与社会" }, locale)}</p>
          <h1 id="hero-title">{identity.name}</h1>
          <p className="hero__role">{identity.tagline}</p>
          <p className="hero__location"><span aria-hidden="true" />{localize(identity.location, locale)}</p>
        </div>
        <figure className="hero__portrait">
          <img src="/profile.png" alt={localize(copy, locale).portraitAlt} width="360" height="360" fetchPriority="high" />
          <figcaption>{localize({ en: "Stay curious. Keep building.", zh: "保持好奇，持续构建。" }, locale)}</figcaption>
        </figure>
      </section>
      <section className="home-about" aria-labelledby="home-about-title">
        <p className="eyebrow">{localize({ en: "A LITTLE ABOUT ME", zh: "一点自我介绍" }, locale)}</p>
        <h2 id="home-about-title">{localize({ en: "At the intersection of technology & people.", zh: "在技术与真实世界之间。" }, locale)}</h2>
        <p>{localize(copy, locale).heroBody}</p>
        <p>{localize({ en: "From customer analytics at HSBC to AI knowledge tools and cross-cultural products, I’m interested in making complex information useful—and building systems that serve people.", zh: "从汇丰的客户数据分析，到 AI 知识工具与跨文化产品，我关注如何让复杂的信息变得清晰，让系统真正服务于人。" }, locale)}</p>
        <a className="text-link" href="#/research">{localize({ en: "More about my research & interests", zh: "了解我的研究与兴趣" }, locale)}<ArrowUpRight /></a>
      </section>
      <section className="home-work" aria-labelledby="home-work-title">
        <div className="section-heading">
          <div><p className="eyebrow">{localize({ en: "IDEAS INTO PRACTICE", zh: "想法，成为作品" }, locale)}</p><h2 id="home-work-title">{localize({ en: "Selected projects", zh: "精选项目" }, locale)}</h2></div>
          <a className="text-link" href="#/work">{localize({ en: "View all projects", zh: "查看全部项目" }, locale)}<ArrowUpRight /></a>
        </div>
        <FeaturedProjects locale={locale} />
      </section>
      <section className="home-background" aria-labelledby="background-title">
        <div className="background-intro">
          <p className="eyebrow">{localize({ en: "LEARNING & PRACTICE", zh: "学习与实践" }, locale)}</p>
          <h2 id="background-title">{localize({ en: "My background", zh: "我的经历" }, locale)}</h2>
          <p>{localize({ en: "From software engineering in Guangzhou to AI ethics at the University of Hong Kong.", zh: "我在广州学软件工程，现在在香港大学学习人工智能、伦理与社会。" }, locale)}</p>
          <a className="text-link" href={getPublicCvUrl(locale)} download>{localize({ en: "Download public CV", zh: "下载公开版 CV" }, locale)} <small>(PDF · {localeName(locale)})</small><ArrowUpRight /></a>
        </div>
        <div className="background-timeline">
          {education.map((item) => (
            <article key={item.id}><span className="timeline-dot" aria-hidden="true" /><p className="item-date">{formatPeriod(item.period, locale)}</p><h3>{localize(item.degree, locale)}</h3><p>{localize(item.institution, locale)}</p></article>
          ))}
          <article><span className="timeline-dot" aria-hidden="true" /><p className="item-date">{formatPeriod("Mar. 2026 - Jul. 2026", locale)}</p><h3>{localize({ en: "CRM Data Analyst Intern", zh: "CRM 数据分析实习生" }, locale)}</h3><p>{localize({ en: "HSBC · Wealth and Personal Banking", zh: "汇丰银行 · 财富管理及个人银行业务" }, locale)}</p><a className="text-link" href="#/experience">{localize({ en: "Explore my experience", zh: "查看工作经历" }, locale)}<ArrowUpRight /></a></article>
        </div>
      </section>
      <LatestWriting locale={locale} />
      <section className="home-contact" aria-labelledby="home-contact-title">
        <p className="eyebrow">{localize({ en: "LET’S CONNECT", zh: "从一次交流开始" }, locale)}</p>
        <h2 id="home-contact-title">{localize({ en: "Good things start with a conversation.", zh: "好的想法，始于对话。" }, locale)}</h2>
        <p>{localize({ en: "Always happy to talk about software, data, AI, and questions worth exploring.", zh: "欢迎交流软件、数据、AI，以及值得一起探索的问题。" }, locale)}</p>
        <a className="button button--primary" href="#/contact">{localize({ en: "Get in touch", zh: "联系我" }, locale)}<ArrowUpRight /></a>
      </section>
    </div>
  );
}

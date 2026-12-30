import { Fragment } from "react";
import {
  blogPosts, formatBlogDate, getBlogPost, type BlogContent, type BlogImage, type BlogParagraph, type BlogPost,
} from "../data/blog";
import { translate } from "../i18n";
import type { Locale } from "../types";
import { ArrowUpRight } from "./Icons";
import { LanguageSelect } from "./LanguageSelect";

interface BlogProps {
  locale: Locale;
  slug?: string;
  onChangeLocale: (locale: Locale) => void;
}

export function BlogCard({ post, locale }: { post: BlogPost; locale: Locale }) {
  const content = post.content[locale];
  const articleLocale = locale === "zh" ? "zh-CN" : locale;
  return (
    <article className={`blog-card${post.cover ? "" : " blog-card--text"}`}>
      {post.cover && (
        <a className={`blog-card__image${post.coverFit === "contain" ? " blog-card__image--contain" : ""}`} href={`#/blog/${post.slug}`} aria-label={content.title} lang={articleLocale}>
          <img src={post.cover} alt="" width={post.coverWidth} height={post.coverHeight} loading="lazy" decoding="async" />
        </a>
      )}
      <div className="blog-card__copy">
        <p className="blog-meta"><span>{content.category}</span><span aria-hidden="true">·</span><time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt, locale)}</time></p>
        <div lang={articleLocale}>
          <h2><a href={`#/blog/${post.slug}`}>{content.title}</a></h2>
          <p className="blog-card__excerpt">{content.excerpt}</p>
        </div>
        <a className="text-link" href={`#/blog/${post.slug}`}>
          {translate(locale, "Read story")}<ArrowUpRight />
        </a>
      </div>
    </article>
  );
}

function ParagraphText({ paragraph }: { paragraph: BlogParagraph }) {
  if (typeof paragraph === "string") return paragraph;
  return paragraph.map((part, index) => {
    if (typeof part === "string") return <Fragment key={index}>{part}</Fragment>;
    const text = part.strong ? <strong>{part.text}</strong> : part.text;
    return part.href
      ? <a key={index} href={part.href}>{text}</a>
      : <Fragment key={index}>{text}</Fragment>;
  });
}

function ArticleFigure({
  photo, copy, cover = false, linkOriginal = false,
}: {
  photo: BlogImage;
  copy: BlogContent["gallery"][number];
  cover?: boolean;
  linkOriginal?: boolean;
}) {
  const image = (
    <img src={photo.src} alt={copy.alt} width={photo.width} height={photo.height}
      loading={cover ? undefined : "lazy"} decoding={cover ? undefined : "async"} fetchPriority={cover ? "high" : undefined} />
  );
  return (
    <figure className={cover ? "blog-article__cover" : undefined}>
      {linkOriginal ? <a href={photo.src} target="_blank" rel="noreferrer">{image}</a> : image}
      {copy.caption && <figcaption>{copy.caption}</figcaption>}
    </figure>
  );
}

export function LatestWriting({ locale }: { locale: Locale }) {
  const latest = blogPosts[0];
  if (!latest) return null;
  return (
    <section className="home-blog" aria-labelledby="latest-writing-title">
      <div className="section-heading">
        <div><p className="eyebrow">{translate(locale, "Notes beyond the work.")}</p><h2 id="latest-writing-title">{translate(locale, "Latest writing")}</h2></div>
        <a className="text-link" href="#/blog">{translate(locale, "View all posts")}<ArrowUpRight /></a>
      </div>
      <BlogCard post={latest} locale={locale} />
    </section>
  );
}

export function Blog({ locale, slug, onChangeLocale }: BlogProps) {
  if (slug === undefined) {
    return (
      <section className="page-section blog-page" aria-labelledby="blog-title">
        <header className="page-heading">
          <p className="section-kicker">{translate(locale, "Notes beyond the work.")}</p>
          <h1 id="blog-title">{translate(locale, "Blog")}</h1>
          <p>{translate(locale, "Personal reflections on music, culture, and the moments in between.")}</p>
        </header>
        <div className="blog-list" aria-label={translate(locale, "Blog posts")}>
          {blogPosts.map((post) => <BlogCard key={post.slug} post={post} locale={locale} />)}
        </div>
      </section>
    );
  }

  const post = getBlogPost(slug);
  if (!post) {
    return (
      <section className="page-section" aria-labelledby="missing-post-title">
        <header className="page-heading">
          <h1 id="missing-post-title">{translate(locale, "Post not found")}</h1>
          <p>{translate(locale, "This article could not be found. Explore the blog for more writing.")}</p>
        </header>
        <a className="text-link" href="#/blog">{translate(locale, "Back to blog")}<ArrowUpRight /></a>
      </section>
    );
  }

  const content = post.content[locale];
  const articleLocale = locale === "zh" ? "zh-CN" : locale;
  const figures = post.gallery.map((photo, index) => ({ photo, copy: content.gallery[index] }));
  const endFigures = figures.filter(({ photo }) => photo.afterParagraph === undefined);
  return (
    <section className="page-section blog-article-page">
      <div className="blog-article-toolbar">
        <a className="text-link blog-back" href="#/blog"><span aria-hidden="true">←</span>{translate(locale, "Back to blog")}</a>
        <div className="blog-language">
          <span>{translate(locale, "Article language")}</span>
          <LanguageSelect locale={locale} onChange={onChangeLocale} label={translate(locale, "Article language")} />
        </div>
      </div>
      <article className="blog-article" lang={articleLocale} aria-labelledby="post-title">
        <header className="blog-article__heading">
          <p className="section-kicker">{content.category}</p>
          <h1 id="post-title">{content.title}</h1>
          <p className="blog-article__intro">{content.excerpt}</p>
          <div className="blog-meta" lang={locale === "zh" ? "zh-CN" : locale}>
            <span>{post.author}</span><span aria-hidden="true">·</span>
            <span>{translate(locale, "Published")} <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt, locale)}</time></span>
            <span aria-hidden="true">·</span><span>{translate(locale, "2 min read")}</span>
          </div>
          {(content.venue || post.concertDate) && (
            <p className="blog-article__venue">{content.venue}{post.concertDate && <> <span aria-hidden="true">·</span> <time dateTime={post.concertDate}>{formatBlogDate(post.concertDate, locale)}</time></>}</p>
          )}
        </header>
        {post.cover !== undefined && (
          <ArticleFigure
            photo={{ src: post.cover, width: post.coverWidth, height: post.coverHeight }}
            copy={{ alt: content.coverAlt ?? content.title, caption: content.coverCaption ?? "" }}
            cover linkOriginal={post.coverFit === "contain"}
          />
        )}
        <div className="blog-prose">
          {content.paragraphs.map((paragraph, index) => {
            const inlineFigures = figures.filter(({ photo }) => photo.afterParagraph === index);
            return (
              <Fragment key={index}>
                <p><ParagraphText paragraph={paragraph} /></p>
                {inlineFigures.length > 0 && (
                  <div className="blog-gallery blog-gallery--inline">
                    {inlineFigures.map(({ photo, copy }) => (
                      <ArticleFigure key={photo.src} photo={photo} copy={copy} linkOriginal />
                    ))}
                  </div>
                )}
              </Fragment>
            );
          })}
          {content.closing && <p className="blog-prose__closing">{content.closing}</p>}
          {endFigures.length > 0 && (
            <div className={`blog-gallery${endFigures.length > 1 ? " blog-gallery--multiple" : ""}`}>
              {endFigures.map(({ photo, copy }) => <ArticleFigure key={photo.src} photo={photo} copy={copy} />)}
            </div>
          )}
          <ul className="tag-list blog-tags">
            {content.tags.map((tag) => {
              const href = post.tagLinks?.[tag];
              return <li key={tag}>{href ? <a href={href}>#{tag}</a> : tag}</li>;
            })}
          </ul>
          <div className="blog-article__source" lang={locale === "zh" ? "zh-CN" : locale}>
            <p>{translate(locale, post.originalLanguage === "en" ? "Originally written in English." : "Originally written in Chinese.")}</p>
            {post.source && <a className="text-link" href={post.source.url} target="_blank" rel="noreferrer">{post.source.label}<ArrowUpRight size={14} /></a>}
          </div>
          {post.disclaimer && (
            <footer className="blog-article__disclaimer">
              {locale !== "zh" && <p>{post.disclaimer.translationNotes[locale]}</p>}
              <p lang="en">{post.disclaimer.text}</p>
            </footer>
          )}
        </div>
      </article>
    </section>
  );
}

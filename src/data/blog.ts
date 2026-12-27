/* Blog / Insights — SEO content hub. Compact, useful B2B articles that pull
   informational search traffic and route it to the catalog and a request via
   Teranova ("a landing page, not a heavy portal"). Content is real, sourced from
   the project's own data (SANTE master price, verification model, Incoterms). No
   invented facts; the word "guarantee" is never used (docs/CONTENT-RULES.md).

   ru is the source of truth; other locales live in the per-post `i18n` map and
   fall back to ru. Neutral fields (slug, category, date, related links) live on
   the post itself. Shape mirrors suppliers/line-pages for a familiar pipeline. */
import type { Lang } from '../i18n/ui';
import { localizedContent } from '../i18n/strict-content';
import blogData from './blog.json';
import { cheon365Posts } from './blog-cheon365';
import { dailycommaPosts } from './blog-dailycomma';
import { koyPosts } from './blog-koy';
import { plkLiftPosts } from './blog-plk-lift';
import { agingTargetPosts } from './blog-agingtarget';
import { abeltyPosts } from './blog-abelty';
import { cellahealPosts } from './blog-cellaheal';
import { drPeloPosts } from './blog-dr-pelo';
import { armingPosts } from './blog-arming';
import { veoBiotechPosts } from './blog-veo-biotech';
import { agafarPosts } from './blog-agafar';
import { toneverPosts } from './blog-tonever';
import { feelodyPosts } from './blog-feelody';
import { jellykoPosts } from './blog-jellyko';
import { exsoluPosts } from './blog-exsolu';
import { twoBrandPosts } from './blog-two-brands';
import { biocellhealPosts } from './blog-biocellheal';
import { dreamcosNewsPosts } from './blog-dreamcos-news';
import { drMosseaPosts } from './blog-dr-mossea';
import { doctorsSecretPosts } from './blog-doctors-secret';
import { uglyLabPosts } from './blog-ugly-lab';

export interface BlogSection {
  /** Optional section heading. */
  h?: string;
  /** Paragraphs (plain text; links live in `related`, not inline). */
  p: string[];
}
export interface BlogPostContent {
  title: string;
  excerpt: string;
  seoTitle: string;
  seoDesc: string;
  sections: BlogSection[];
  /** Подписи к фотографиям BlogPost.photos, по одной на снимок, в том же порядке. */
  photoCaptions?: string[];
  /** Кто передал снимки. Обязательна рядом с подлинными фото. */
  photoCredit?: string;
}
/** Internal link targets for the "related" block (language-neutral): a fixed page
    key ('catalog' | 'verify' | 'faq' | 'ondemand' | 'suppliers' | 'buyers'), any
    category group key ('cosmetics', 'industrial', 'adjacent', …) or any published
    supplier slug — BlogPost.astro resolves all of them from the data. */
export type BlogRelated = string;
export interface BlogPost {
  /** Brand speaking in first person; the site remains the publisher. */
  brandAuthor?: string;
  /** Product routes belonging to this post's supplier. */
  productLinks?: { slug: string; name: string }[];
  slug: string;
  category: 'guide' | 'overview';
  /** ISO date (yyyy-mm-dd), language-neutral. */
  date: string;
  related: BlogRelated[];
  /** Optional supplier slug this article is tied to (shown on that supplier's profile). */
  supplier?: string;
  /** Optional hero image (path under /public), language-neutral. */
  hero?: string;
  /** Optional exact product photos for the cover (paths under /public), in order.
      Use when the supplier's photo file names carry no product names (sku-N.jpg),
      so the automatic pick cannot tell which bottles the article is about. */
  cover?: string[];
  /** Где действующее вещество применяется: компания и её позиции. Список ведём
      руками по данным поставщиков — вывести его из текста статьи нельзя, а
      ошибка здесь означала бы приписанный компании состав. Названия позиций
      языконезависимы, поэтому поле лежит рядом со slug, а не внутри i18n. */
  uses?: { supplier: string; items: string[] }[];
  /** Подлинные фотографии, переданные поставщиком с согласия на публикацию.
      Это класс «доказательство» по docs/IMAGERY.md: сюда идут только реальные
      снимки, никогда сгенерированные. Подписи лежат в i18n рядом с текстом,
      порядок и файлы — здесь, потому что они одни для всех языков.
      insertAfter — после какой секции показать блок. */
  photos?: { insertAfter: number; items: { src: string; w: number; h: number }[] };
  /** Независимые внешние источники, на которые опирается статья (не продукция
      поставщика и не внутренние страницы сайта) — заголовок и прямая ссылка.
      Названия изданий language-neutral, поэтому поле лежит рядом со slug, а
      не внутри i18n; рендерится как список настоящих <a href>, а не текстом. */
  sources?: { title: string; url: string }[];
  i18n: Partial<Record<Lang, BlogPostContent>>;
}

export const posts: BlogPost[] = [...(blogData as BlogPost[]), ...cheon365Posts, ...dailycommaPosts, ...koyPosts, ...plkLiftPosts, ...agingTargetPosts, ...abeltyPosts, ...cellahealPosts, ...drPeloPosts, ...armingPosts, ...veoBiotechPosts, ...agafarPosts, ...toneverPosts, ...feelodyPosts, ...jellykoPosts, ...exsoluPosts, ...twoBrandPosts, ...biocellhealPosts, ...dreamcosNewsPosts, ...drMosseaPosts, ...doctorsSecretPosts, ...uglyLabPosts];
export const postBySlug = (slug: string): BlogPost | undefined => posts.find((p) => p.slug === slug);
export const postContent = (p: BlogPost, lang: Lang): BlogPostContent => localizedContent(p.i18n, lang, `blog/${p.slug}`);
/** Newest first, for the index listing. */
export const postsByDate: BlogPost[] = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
/** Articles tied to a given supplier (for the "useful articles" block on the profile). */
export const postsBySupplier = (slug: string): BlogPost[] => postsByDate.filter((p) => p.supplier === slug);

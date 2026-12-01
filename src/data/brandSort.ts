/* R-085 (Антон, 01.12.2026): витрина ставит профили по английскому алфавиту
   ГЛАВНОГО бренда, одинаково на всех языках страницы. У многобрендовой
   компании (brand: "TENZERO · MOOLDA") главный бренд — первый в списке.
   Collator всегда 'en': бренд — латинское название, не переведённый текст,
   и порядок не должен зависеть от языка страницы (иначе он молча
   рассыпался бы при переходе с /en/ на /ko/ или /ar/). */
const brandCollator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });

export const mainBrand = (brand: string): string => brand.split('·')[0].trim();

/** Равные по главному бренду — по названию компании, затем по slug
    (стабильный порядок, не зависящий от исходной очерёдности массива). */
export function compareByBrand<T extends { brand: string; name: string; slug?: string }>(a: T, b: T): number {
  return (
    brandCollator.compare(mainBrand(a.brand), mainBrand(b.brand)) ||
    a.name.localeCompare(b.name) ||
    (a.slug ?? '').localeCompare(b.slug ?? '')
  );
}

/** Build-time guard: профиль без поля brand ломает сборку, а не тихо
    падает в сортировке (пустая строка встаёт первой и не подаёт знака). */
export function suppliersMissingBrand<T extends { slug: string; brand?: string }>(list: T[]): string[] {
  return list.filter((s) => !s.brand || !s.brand.trim()).map((s) => s.slug);
}

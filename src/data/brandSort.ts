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

/* R-087 (Антон, 01.12.2026): «чей бренд» — не рядом с заголовком и не в
   списках, а один раз, мелкой сноской в самом конце страницы профиля.
   Бренд, совпадающий с названием компании, сноски не получает — нечего
   раскрывать. У нескольких брендов — одна общая сноска со списком. */
export function brandOwnerNote(
  t: { verify: { and: string; brand_owner_note: string; brands_owner_note: string } },
  brandField: string,
  companyName: string,
): string | null {
  const brands = brandField.split('·').map((b) => b.trim()).filter(Boolean);
  if (brands.length === 0 || (brands.length === 1 && brands[0] === companyName)) return null;
  const sentence = brands.length === 1
    ? t.verify.brand_owner_note.replace('{brand}', brands[0]).replace('{company}', companyName)
    : t.verify.brands_owner_note
        .replace('{brands}', brands.length === 2
          ? `${brands[0]} ${t.verify.and} ${brands[1]}`
          : `${brands.slice(0, -1).join(', ')} ${t.verify.and} ${brands[brands.length - 1]}`)
        .replace('{company}', companyName);
  /* Юридические названия часто сами кончаются точкой («CO., LTD.») — не
     ставить вторую точку конца предложения вслед за ней. */
  return sentence.replace(/\.\.$/, '.');
}

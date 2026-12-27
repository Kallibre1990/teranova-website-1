// Единственная задача этого слоя — свести сайт к одному каноническому хосту.
//
// Cloudflare Pages отдаёт один и тот же сайт и на apex, и на www, из-за чего для
// поисковиков и ИИ-краулеров существуют две копии каждой страницы. Файл
// `public/_redirects` эту задачу решить не может: у Pages `source` — только путь,
// без хоста (проверено 25.08.2026, коммит 85049e7). Zone-level Redirect Rule в
// Cloudflare требует доступа к дашборду, которого у агентов нет. Поэтому
// редирект живёт здесь, в самом проекте.
//
// Правило одно: www.teranovagroup.com/<путь> → 301 → https://teranovagroup.com/<путь>.
// Путь и query сохраняются: меняются только имя хоста и схема.

const CANONICAL_HOST = 'teranovagroup.com';
const WWW_HOST = `www.${CANONICAL_HOST}`;

// T-20261223-005: профиль TONEVER на ru (без префикса) и ja снят из сборки,
// но край Cloudflare продолжал отдавать старый HTML из edge-кэша (200,
// s-maxage=604800) по прямому GET без query ещё долго после выпуска.
// Pages-кэш переживает деплой без явной очистки, а purge_cache агентам
// недоступен (T-20261129-061) — поэтому эти два пути и их потомков режем
// здесь, до context.next(), отдельно от канонического редиректа выше.
// Статьи о марке на ru и ja сняты тем же решением и режутся здесь же.
const RETIRED_TONEVER_PATH = /^\/(ja\/)?(catalog\/tonever(\/|$)|blog\/tonever-)/;

export async function onRequest(context) {
  try {
    const url = new URL(context.request.url);

    if (url.hostname === WWW_HOST) {
      url.hostname = CANONICAL_HOST;
      // Схему фиксируем явно: посетитель с www уходит на apex одним прыжком,
      // а не через второй редирект «http → https» на краю Cloudflare.
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    if (RETIRED_TONEVER_PATH.test(url.pathname)) {
      return new Response('Not found', {
        status: 404,
        headers: { 'Cache-Control': 'no-store' },
      });
    }
  } catch {
    // Слой редиректа стоит перед всем сайтом. Любая его ошибка не должна
    // уронить выдачу страниц — молча пропускаем запрос дальше.
  }

  return context.next();
}

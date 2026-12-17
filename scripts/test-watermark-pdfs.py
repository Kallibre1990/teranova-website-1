#!/usr/bin/env python3
"""Регрессия для watermark_pdfs.py (D-9644).

Не трогает public/docs: строит свой supplier 'testsup' из синтетических
'Chrome-style' PDF (en, de, ar) в одноразовом temp-дереве scripts/+public/docs/,
копией настоящего watermark_pdfs.py, и гоняет его subprocess'ом — так же,
как его вызывает gen-supplier-pdfs.mjs.

    python3 scripts/test-watermark-pdfs.py

Проверяет пункты карточки T-20261128-007:
1. PDF_LANGS сужает набор файлов по языку — подпись одного языка (en, затем
   отдельно ar) не трогает (ни байта, ни mtime) уже существующие PDF других
   языков того же slug'а.
2. Повторная пересборка (без PDF_LANGS, как раньше делал gen-supplier-pdfs.mjs
   по slug'у) не стирает подвал — идемпотентность, которую скрипт обещает
   в своём докстринге, но ломал на деле (корень — переиспользование уже
   урезанного subset_fonts() шрифта 'AUni' при повторном stamp()).
3. 'ar' проходит ту же пересборку и ту же внутреннюю проверку footer_readable()
   без ложного ОШИБКА: pdftotext переставляет '©' относительно остального
   подвала из-за bidi-переупорядочивания insert_htmlbox(dir="rtl") — при
   первой версии фикса это ломало пересборку каждого арабского PDF, хотя
   подвал на деле читался нормально.
4. footer_readable() не принимает файл, где в тексте просто упоминается домен
   без настоящего подвала (ревью T-20261128-007, 17.12.2026: исходный якорь
   'teranovagroup.com' без привязки к '© Teranova Group' проходил на теле
   документа, где этот домен уже встречается сам по себе).
5. process() на файле с намеренно испорченным (без copyright) результатом
   stamp() возвращает явную ОШИБКУ, не трогая исходные байты боевого файла.
6. Реальная CJK-страница с десятками Type3-шрифтов (так Chrome печатает
   сложные китайские/корейские страницы) подписывается с первого раза:
   garbage=4 на такой странице изредка зануляет ссылку на свежевшитый AUni
   (найдено на cheon365-terms-zh.pdf при аудите T-20261128-007, 17.12.2026),
   process() обязан сам откатиться на garbage=3 и не сдаться ОШИБКОЙ.
7. Реальная страница agerin-presentation-it.pdf (стр. 2), где контент самой
   страницы (не знак) упирается в нижний край и физически накладывается на
   полосу подвала: footer_readable() обязан отклонить такой файл (слова
   'Teranova'/'Group' у pdftotext уезжают на соседнюю, визуально наложенную
   строку), хотя символ '©' формально уцелел и наивная проверка "только по
   © на странице" приняла бы его (найдено ревью T-20261128-007, round 2,
   17.12.2026 — SIGN и сам знак вшиты верно, это не D-9644-корректность
   подписи, а коллизия вёрстки, которую process() обязан явно отвергнуть,
   а не тихо пропустить).
8. footer_readable() проверяет подвал постранично, а не суммой по всему
   документу (ревью T-20261128-007, round 3, 17.12.2026): два подвала на
   одной странице не должны маскировать отсутствие подвала на другой.
"""
import importlib.util
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REAL_SCRIPT = os.path.join(ROOT, 'scripts', 'watermark_pdfs.py')

import fitz  # PyMuPDF — тот же движок, что и у самого watermark_pdfs.py


def load_module(path):
    """Импортировать watermark_pdfs.py по пути как обычный модуль Python —
    для проверок, которым нужен прямой доступ к footer_readable()/process(),
    а не только к его поведению через subprocess main()."""
    spec = importlib.util.spec_from_file_location('watermark_pdfs_under_test', path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

SENTENCES = {
    'en': 'This is the original terms document for the test supplier.',
    'de': 'Dies ist das ursprüngliche Bedingungsdokument für den Testlieferanten.',
    'ar': 'This is a clean synthetic terms document for the test supplier.',
}


def make_source_pdf(path, sentence):
    """'Chrome-style' PDF без знака — вход watermark_pdfs.py.

    strip_old() находит прежний знак по размеру потока (< 600 байт с Tf/TJ):
    абзац должен быть заведомо больше этого порога, иначе сам тест-контент
    принимается за старый знак и обнуляется, как на реальных Chrome-страницах
    с их десятками килобайт контента."""
    doc = fitz.open()
    page = doc.new_page()
    body = (sentence + ' ') * 40
    page.insert_textbox(fitz.Rect(50, 50, 500, 700), body, fontsize=11, fontname='helv')
    doc.save(path)
    doc.close()


def run_watermark(proj, args, env_extra=None):
    env = dict(os.environ)
    env.pop('PDF_LANGS', None)
    if env_extra:
        env.update(env_extra)
    return subprocess.run(
        [sys.executable, 'scripts/watermark_pdfs.py', *args],
        cwd=proj, env=env, capture_output=True, text=True, timeout=120,
    )


def footer_present(path):
    """Та же проверка, что footer_readable() в watermark_pdfs.py, но реализована
    заново в тесте (не импортом той же функции): если саму footer_readable()
    снова ослабят до одного якоря, этот тест должен не полагаться на её текущий
    код, а перепроверить тем же независимым способом."""
    import re
    out = subprocess.run(['pdftotext', '-layout', path, '-'], capture_output=True, text=True, timeout=30)
    text = out.stdout.translate({cp: None for cp in
                                  (0x200E, 0x200F, 0x202A, 0x202B, 0x202C,
                                   0x202D, 0x202E, 0x2066, 0x2067, 0x2068, 0x2069)})
    return '©' in text and re.search(r'Teranova Group\s*·\s*teranovagroup\.com', text) is not None


def main():
    proj = tempfile.mkdtemp(prefix='teranova-watermark-test-')
    try:
        os.makedirs(os.path.join(proj, 'scripts'))
        os.makedirs(os.path.join(proj, 'public', 'docs'))
        shutil.copy(REAL_SCRIPT, os.path.join(proj, 'scripts', 'watermark_pdfs.py'))

        en_path = os.path.join(proj, 'public', 'docs', 'testsup-terms-en.pdf')
        de_path = os.path.join(proj, 'public', 'docs', 'testsup-terms-de.pdf')
        ar_path = os.path.join(proj, 'public', 'docs', 'testsup-terms-ar.pdf')
        make_source_pdf(en_path, SENTENCES['en'])
        make_source_pdf(de_path, SENTENCES['de'])
        make_source_pdf(ar_path, SENTENCES['ar'])

        # Первая полная пересборка (как в обычном пайплайне): все языки.
        res = run_watermark(proj, ['testsup'])
        assert res.returncode == 0, f'первый прогон упал: {res.stdout}\n{res.stderr}'
        assert 'ОШИБКА' not in res.stdout, f'первый прогон сообщил об ошибке: {res.stdout}'
        assert footer_present(en_path), 'подвал отсутствует после первой подписи (en)'
        assert footer_present(de_path), 'подвал отсутствует после первой подписи (de)'
        assert footer_present(ar_path), 'подвал отсутствует после первой подписи (ar) — footer_readable() ложно считает его нечитаемым'
        print('OK: первая подпись — en/de/ar с подвалом')

        # --- Проверка 1: PDF_LANGS не трогает чужой язык ---
        de_bytes_before = open(de_path, 'rb').read()
        de_mtime_before = os.path.getmtime(de_path)

        res = run_watermark(proj, ['testsup'], env_extra={'PDF_LANGS': 'en'})
        assert res.returncode == 0, f'точечный прогон (PDF_LANGS=en) упал: {res.stdout}\n{res.stderr}'

        de_bytes_after = open(de_path, 'rb').read()
        de_mtime_after = os.path.getmtime(de_path)
        assert de_bytes_after == de_bytes_before, 'PDF_LANGS=en изменил байты de-файла — сужение по языку не работает'
        assert de_mtime_after == de_mtime_before, 'PDF_LANGS=en тронул mtime de-файла, хотя байты не менялись'
        assert footer_present(de_path), 'подвал de-файла пропал после точечного прогона по en'
        print('OK: PDF_LANGS=en не тронул ни байта, ни mtime de-файла того же поставщика')

        # --- Проверка 1б: та же изоляция для PDF_LANGS=ar, с контролем en И de ---
        # Отдельно от предыдущей проверки: там ar не трогали вовсе, здесь ar —
        # сам целевой язык пересборки, en/de — оба контроля одновременно
        # (замечание ревью: наличия ar в первой общей подписи недостаточно,
        # нужна отдельная точечная пересборка именно ar с проверкой обоих
        # остальных языков).
        en_bytes_before = open(en_path, 'rb').read()
        en_mtime_before = os.path.getmtime(en_path)
        de_bytes_before = open(de_path, 'rb').read()
        de_mtime_before = os.path.getmtime(de_path)

        res = run_watermark(proj, ['testsup'], env_extra={'PDF_LANGS': 'ar'})
        assert res.returncode == 0, f'точечный прогон (PDF_LANGS=ar) упал: {res.stdout}\n{res.stderr}'
        assert 'ОШИБКА' not in res.stdout, f'точечный прогон (PDF_LANGS=ar) сообщил об ошибке: {res.stdout}'

        assert open(en_path, 'rb').read() == en_bytes_before, 'PDF_LANGS=ar изменил байты en-файла — изоляция по языку не работает'
        assert os.path.getmtime(en_path) == en_mtime_before, 'PDF_LANGS=ar тронул mtime en-файла, хотя байты не менялись'
        assert open(de_path, 'rb').read() == de_bytes_before, 'PDF_LANGS=ar изменил байты de-файла — изоляция по языку не работает'
        assert os.path.getmtime(de_path) == de_mtime_before, 'PDF_LANGS=ar тронул mtime de-файла, хотя байты не менялись'
        assert footer_present(ar_path), 'подвал ar-файла пропал после точечного прогона по ar'
        print('OK: PDF_LANGS=ar не тронул ни байта, ни mtime en- и de-файлов того же поставщика')

        # --- Проверка 2: повторный прогон по slug'у (старое поведение) не рвёт подвал ---
        for i in range(3):
            res = run_watermark(proj, ['testsup'])
            assert res.returncode == 0, f'повторный прогон #{i + 1} упал: {res.stdout}\n{res.stderr}'
            assert 'ОШИБКА' not in res.stdout, f'повторный прогон #{i + 1} сообщил об ошибке: {res.stdout}'
            assert footer_present(en_path), f'подвал en пропал на повторном прогоне #{i + 1} (D-9644)'
            assert footer_present(de_path), f'подвал de пропал на повторном прогоне #{i + 1} (D-9644)'
        print('OK: 3 повторных прогона по slug\'у подряд — подвал цел на обоих языках (идемпотентность)')

        # --- Проверка 4: footer_readable() не путает упоминание домена в теле
        # письма с настоящим подвалом (ревью 17.12.2026) ---
        module = load_module(REAL_SCRIPT)

        no_footer_path = os.path.join(proj, 'public', 'docs', 'no-footer.pdf')
        doc = fitz.open()
        page = doc.new_page()
        page.insert_textbox(fitz.Rect(50, 50, 500, 100),
                             'Body reference: teranovagroup.com', fontsize=11, fontname='helv')
        doc.save(no_footer_path)
        doc.close()
        assert module.footer_readable(no_footer_path, 1) is False, \
            'footer_readable() принял страницу, где домен упомянут в теле, но нет "© Teranova Group"'
        print('OK: footer_readable() отклоняет упоминание домена без настоящего подвала')

        with_footer_path = os.path.join(proj, 'public', 'docs', 'with-footer.pdf')
        doc = fitz.open()
        page = doc.new_page()
        page.insert_textbox(fitz.Rect(50, 50, 500, 100),
                             '© Teranova Group · teranovagroup.com · original document',
                             fontsize=11, fontname='helv')
        doc.save(with_footer_path)
        doc.close()
        assert module.footer_readable(with_footer_path, 1) is True, \
            'footer_readable() не принял страницу с настоящим подвалом (ложноположительный негативный контроль)'
        print('OK: footer_readable() принимает настоящий подвал (контроль самого негативного теста)')

        # --- Проверка 5: process() на заведомо испорченном stamp() не трогает
        # боевой файл, возвращает явную ошибку (ревью 17.12.2026, п.1) ---
        broken_path = os.path.join(proj, 'public', 'docs', 'testsup2-terms-en.pdf')
        make_source_pdf(broken_path, SENTENCES['en'])
        original_bytes = open(broken_path, 'rb').read()

        def broken_stamp(doc, lang):
            # Подделка дефекта D-9644: подвал пишется без '©', как битый
            # tofu-подвал, где сам домен всё ещё читается, а copyright — нет.
            for page in doc:
                r = page.rect
                page.insert_textbox(
                    fitz.Rect(r.x0, r.y1 - 26, r.x1, r.y1 - 8),
                    'teranovagroup.com', fontsize=7, fontname='helv', overlay=False,
                )

        real_stamp = module.stamp
        module.stamp = broken_stamp
        try:
            result = module.process(broken_path)
        finally:
            module.stamp = real_stamp

        assert result.startswith('ОШИБКА'), f'process() не сообщил об ошибке на испорченном подвале: {result!r}'
        assert not os.path.exists(broken_path + '.tmp'), 'process() оставил временный файл после отказа'
        assert open(broken_path, 'rb').read() == original_bytes, 'process() изменил боевой файл, хотя подвал не читается'
        print('OK: process() на испорченном подвале отказывает явной ошибкой и не трогает исходный файл')

        # --- Проверка 6: настоящая CJK-страница с десятками Type3-шрифтов
        # (фикстура, см. scripts/test-fixtures/cjk-heavy-unstamped.pdf) —
        # garbage=4 на первой же подписи зануляет ссылку на AUni, process()
        # обязан откатиться на garbage=3 сам, без внешнего вмешательства ---
        fixture = os.path.join(ROOT, 'scripts', 'test-fixtures', 'cjk-heavy-unstamped.pdf')
        cjk_path = os.path.join(proj, 'public', 'docs', 'cjktest-terms-zh.pdf')

        # Санити-проверка самой фикстуры: один проход garbage=4 (без ретрая)
        # теми же кирпичиками, что и process(), обязан воспроизвести баг —
        # иначе фикстура протухла и тест ничего не доказывает.
        shutil.copy(fixture, cjk_path)
        sanity_doc = fitz.open(cjk_path)
        module.strip_old(sanity_doc)
        module.stamp(sanity_doc, module.lang_of(cjk_path))
        module.clean_meta(sanity_doc, cjk_path)
        sanity_pc = sanity_doc.page_count
        sanity_doc.save(cjk_path + '.tmp', garbage=4, deflate=True, clean=False)
        sanity_doc.close()
        module.stable_id(cjk_path + '.tmp')
        assert not module.footer_readable(cjk_path + '.tmp', sanity_pc), \
            'фикстура больше не воспроизводит баг garbage=4 — пересобрать фикстуру или удалить этот тест'
        os.remove(cjk_path + '.tmp')

        shutil.copy(fixture, cjk_path)
        assert module.process(cjk_path) == 'ok', 'process() не справился с CJK-фикстурой даже с ретраем на garbage=3'
        pc = fitz.open(cjk_path).page_count
        assert module.footer_readable(cjk_path, pc), 'после process() подвал CJK-фикстуры всё равно не читается'
        print('OK: process() подписывает CJK-страницу с десятками Type3-шрифтов через ретрай garbage=4→3')

        # --- Проверка 7: реальная коллизия тела страницы с полосой подвала
        # (agerin-presentation-it.pdf, стр. 2) — footer_readable() не должен
        # путать уцелевший '©' с действительно читаемым подвалом ---
        collision_fixture = os.path.join(ROOT, 'scripts', 'test-fixtures', 'agerin-collision-unstamped.pdf')
        collision_path = os.path.join(proj, 'public', 'docs', 'collisiontest-presentation-it.pdf')

        # Санити по той же схеме, что и в проверке 6: подписываем фикстуру
        # напрямую (без ретрая) и проверяем, что символ '©' на странице
        # формально присутствует (наивная проверка приняла бы файл), но
        # module.footer_readable() — текущая, исправленная — его отклоняет.
        shutil.copy(collision_fixture, collision_path)
        sanity_doc = fitz.open(collision_path)
        module.strip_old(sanity_doc)
        module.stamp(sanity_doc, 'it')
        sanity_pc = sanity_doc.page_count
        sanity_doc.save(collision_path + '.tmp', garbage=4, deflate=True, clean=False)
        sanity_doc.close()
        sanity_text = subprocess.run(['pdftotext', '-layout', collision_path + '.tmp', '-'],
                                      capture_output=True, text=True, timeout=30).stdout
        assert sanity_text.count('©') >= sanity_pc, \
            'фикстура больше не воспроизводит коллизию: символ © сам по себе пропал — пересобрать фикстуру'
        assert not module.footer_readable(collision_path + '.tmp', sanity_pc), \
            'footer_readable() принял страницу, где тело накладывается на подвал (© уцелел, но "Teranova"/"Group" уехали на соседнюю строку)'
        os.remove(collision_path + '.tmp')

        # process() на этом же файле обязан явно отказать, а не пропустить
        # накладывающийся подвал как рабочий.
        original_collision_bytes = open(collision_path, 'rb').read()
        result = module.process(collision_path)
        assert result.startswith('ОШИБКА'), f'process() не отверг коллизию тела страницы с подвалом: {result!r}'
        assert not os.path.exists(collision_path + '.tmp'), 'process() оставил временный файл после отказа на коллизии'
        assert open(collision_path, 'rb').read() == original_collision_bytes, \
            'process() тронул файл, хотя подвал читается с коллизией'
        print('OK: footer_readable()/process() отклоняют реальную коллизию тела страницы с полосой подвала (agerin)')

        # --- Проверка 8: footer_readable() не должен считать подвал по всему
        # документу разом (ревью 17.12.2026, round 3, п.1) — два настоящих
        # подвала на первой странице не компенсируют отсутствие подвала на
        # второй: sum(lines_with_sign) >= page_count проходило бы (2 >= 2),
        # хотя вторая страница реально без подвала ---
        missing_page_path = os.path.join(proj, 'public', 'docs', 'missing-page-footer.pdf')
        doc = fitz.open()
        page1 = doc.new_page()
        page1.insert_textbox(fitz.Rect(50, 50, 500, 70),
                              '© Teranova Group · teranovagroup.com · original document',
                              fontsize=11, fontname='helv')
        page1.insert_textbox(fitz.Rect(50, 90, 500, 110),
                              '© Teranova Group · teranovagroup.com · original document',
                              fontsize=11, fontname='helv')
        page2 = doc.new_page()
        page2.insert_textbox(fitz.Rect(50, 50, 500, 70),
                              'Page two without a footer at all', fontsize=11, fontname='helv')
        doc.save(missing_page_path)
        doc.close()
        assert module.footer_readable(missing_page_path, 2) is False, \
            'footer_readable() посчитал суммарно по документу: два подвала на стр.1 замаскировали отсутствие подвала на стр.2'
        print('OK: footer_readable() проверяет подвал на каждой странице отдельно, а не суммой по документу')

        print('Все проверки watermark_pdfs.py пройдены.')
    finally:
        shutil.rmtree(proj, ignore_errors=True)


if __name__ == '__main__':
    main()

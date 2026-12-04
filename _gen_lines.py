# -*- coding: utf-8 -*-
import json, os

BASE = os.path.dirname(os.path.abspath(__file__))
I18N_DIR = os.path.join(BASE, 'src/data/suppliers-i18n')
LANGS = ['ru','en','ko','zh','ja','it','de','fr','tr','es','pt','he','hi','ar']

# tagline / about / itemNotes per line, per language, reusing the exact phrasing
# already composed for the supplier profile (lines[] notes, catalog_notes[6:8]).
BLUECPR_SEO = {
 'ru': {"seoTitle": "BLUECPR (BIOCELLHEAL) — постпроцедурный уход · Teranova", "seoDesc": "BLUECPR — линия постпроцедурного восстановления BIOCELLHEAL, разработанная с EGGCLINIC: очищающие пэды, гелевый очищающий крем, крем для сияния, крем для рук и успокаивающий гель на комплексе PDRNOLEN™. Оптовые поставки из Кореи и сопровождение сделки через Teranova.", "tagline": "Постпроцедурный уход и афтеркейр на комплексе PDRNOLEN™"},
 'en': {"seoTitle": "BLUECPR (BIOCELLHEAL) — post-procedure skincare · Teranova", "seoDesc": "BLUECPR is BIOCELLHEAL's post-procedure and aftercare line developed with EGGCLINIC: cleansing pads, a gel-to-foam cleanser, a glow cream, a hand cream and a soothing gel, most built on the PDRNOLEN™ complex. Wholesale supply from Korea and deal support through Teranova.", "tagline": "Post-procedure and aftercare skincare built on PDRNOLEN™"},
 'ko': {"seoTitle": "BLUECPR(BIOCELLHEAL) — 시술 후 스킨케어 · Teranova", "seoDesc": "BLUECPR는 EGGCLINIC과 함께 개발한 BIOCELLHEAL의 시술 후 애프터케어 라인입니다: 클렌징 패드, 젤투폼 클렌저, 글로우 크림, 핸드크림, 수딩 젤이 대부분 PDRNOLEN™ 복합체를 기반으로 합니다. 한국에서 도매 공급, Teranova를 통한 거래 지원.", "tagline": "PDRNOLEN™ 기반 시술 후 애프터케어"},
 'zh': {"seoTitle": "BLUECPR（BIOCELLHEAL）— 术后护肤 · Teranova", "seoDesc": "BLUECPR 是 BIOCELLHEAL 与 EGGCLINIC 共同开发的术后修护线：洁面垫、胶泡洁面乳、亮肤霜、护手霜和舒缓凝胶，大多以 PDRNOLEN™ 复合成分为基础。韩国批发供应，Teranova 提供交易支持。", "tagline": "以 PDRNOLEN™ 为基础的术后修护"},
 'ja': {"seoTitle": "BLUECPR（BIOCELLHEAL）— 施術後スキンケア · Teranova", "seoDesc": "BLUECPRはEGGCLINICと共同開発したBIOCELLHEALの施術後アフターケアラインです：クレンジングパッド、ジェル・フォームクレンザー、グロークリーム、ハンドクリーム、鎮静ジェルのほとんどがPDRNOLEN™複合体を基盤としています。韓国からの卸供給、Teranovaによる取引サポート。", "tagline": "PDRNOLEN™を基盤とした施術後アフターケア"},
 'it': {"seoTitle": "BLUECPR (BIOCELLHEAL) — skincare post-trattamento · Teranova", "seoDesc": "BLUECPR è la linea post-trattamento e aftercare di BIOCELLHEAL sviluppata con EGGCLINIC: dischetti detergenti, un detergente gel-schiuma, una crema illuminante, una crema mani e un gel lenitivo, la maggior parte a base del complesso PDRNOLEN™. Fornitura all'ingrosso dalla Corea e supporto all'affare tramite Teranova.", "tagline": "Skincare post-trattamento e aftercare a base di PDRNOLEN™"},
 'de': {"seoTitle": "BLUECPR (BIOCELLHEAL) — Pflege nach Behandlungen · Teranova", "seoDesc": "BLUECPR ist die mit EGGCLINIC entwickelte Pflegelinie von BIOCELLHEAL für die Zeit nach Behandlungen: Reinigungspads, ein Gel-zu-Schaum-Reiniger, eine Glow-Creme, eine Handcreme und ein Beruhigungsgel, die meisten auf Basis des PDRNOLEN™-Komplexes. Großhandelslieferung aus Korea und Unterstützung des Geschäfts über Teranova.", "tagline": "Pflege nach Behandlungen auf Basis von PDRNOLEN™"},
 'fr': {"seoTitle": "BLUECPR (BIOCELLHEAL) — soins post-intervention · Teranova", "seoDesc": "BLUECPR est la ligne de soins post-intervention de BIOCELLHEAL développée avec EGGCLINIC : lingettes nettoyantes, nettoyant gel-mousse, crème éclat, crème mains et gel apaisant, la plupart à base du complexe PDRNOLEN™. Fourniture en gros depuis la Corée et accompagnement de la transaction via Teranova.", "tagline": "Soins post-intervention à base de PDRNOLEN™"},
 'tr': {"seoTitle": "BLUECPR (BIOCELLHEAL) — işlem sonrası cilt bakımı · Teranova", "seoDesc": "BLUECPR, EGGCLINIC ile geliştirilen BIOCELLHEAL'in işlem sonrası bakım serisidir: temizleme pedleri, jel-köpük temizleyici, parlaklık kremi, el kremi ve yatıştırıcı jel, çoğu PDRNOLEN™ kompleksine dayanır. Kore'den toptan tedarik, Teranova ile anlaşma desteği.", "tagline": "PDRNOLEN™ temelli işlem sonrası bakım"},
 'es': {"seoTitle": "BLUECPR (BIOCELLHEAL) — cuidado post-procedimiento · Teranova", "seoDesc": "BLUECPR es la línea post-procedimiento de BIOCELLHEAL desarrollada con EGGCLINIC: toallitas limpiadoras, limpiador gel-espuma, crema iluminadora, crema de manos y gel calmante, la mayoría a base del complejo PDRNOLEN™. Suministro al por mayor desde Corea y acompañamiento de la operación a través de Teranova.", "tagline": "Cuidado post-procedimiento a base de PDRNOLEN™"},
 'pt': {"seoTitle": "BLUECPR (BIOCELLHEAL) — cuidados pós-procedimento · Teranova", "seoDesc": "BLUECPR é a linha pós-procedimento da BIOCELLHEAL desenvolvida com a EGGCLINIC: lenços de limpeza, limpador gel-espuma, creme iluminador, creme para as mãos e gel calmante, a maioria à base do complexo PDRNOLEN™. Fornecimento no atacado a partir da Coreia e apoio à negociação via Teranova.", "tagline": "Cuidados pós-procedimento à base de PDRNOLEN™"},
 'he': {"seoTitle": "BLUECPR (BIOCELLHEAL) — טיפוח לאחר פרוצדורות · Teranova", "seoDesc": "BLUECPR הוא קו הטיפוח לאחר פרוצדורות של BIOCELLHEAL שפותח עם EGGCLINIC: פדים לניקוי, חומר ניקוי ג'ל-קצף, קרם זוהר, קרם ידיים וג'ל מרגיע, רובם מבוססים על קומפלקס PDRNOLEN™. אספקה סיטונאית מקוריאה ותמיכה בעסקה דרך Teranova.", "tagline": "טיפוח לאחר פרוצדורות מבוסס PDRNOLEN™"},
 'hi': {"seoTitle": "BLUECPR (BIOCELLHEAL) — प्रोसीजर के बाद की स्किनकेयर · Teranova", "seoDesc": "BLUECPR, EGGCLINIC के साथ विकसित BIOCELLHEAL की प्रोसीजर के बाद की लाइन है: क्लींजिंग पैड, जेल-टू-फोम क्लींजर, ग्लो क्रीम, हैंड क्रीम और सूदिंग जेल, अधिकांश PDRNOLEN™ कॉम्प्लेक्स पर आधारित। कोरिया से थोक सप्लाई और Teranova के माध्यम से डील सपोर्ट।", "tagline": "PDRNOLEN™ पर आधारित प्रोसीजर के बाद की आफ्टरकेयर"},
 'ar': {"seoTitle": "BLUECPR (BIOCELLHEAL) — عناية بعد الإجراءات · Teranova", "seoDesc": "BLUECPR هو خط العناية بعد الإجراء من BIOCELLHEAL الذي طُوِّر مع EGGCLINIC: وسائد تنظيف، منظّف هلامي-رغوي، كريم منعِّم، كريم يدين وجل مهدِّئ، معظمها مبني على مركّب PDRNOLEN™. توريد بالجملة من كوريا ودعم الصفقة عبر Teranova.", "tagline": "عناية بعد الإجراء مبنية على PDRNOLEN™"},
}

LEEDLE_SEO = {
 'ru': {"seoTitle": "LEEDLE-TOX (BIOCELLHEAL) — лифтинг-ампулы · Teranova", "seoDesc": "LEEDLE-TOX — линия лифтинг-ампул BIOCELLHEAL на Tridecapeptide-1: самостоятельная ампула Core Ampoule (15 мл) и набор 2-Step Lifting Solution (4 комплекта по 1 мл + 32 мл). Оптовые поставки из Кореи и сопровождение сделки через Teranova.", "tagline": "Лифтинг-ампулы на Tridecapeptide-1"},
 'en': {"seoTitle": "LEEDLE-TOX (BIOCELLHEAL) — lifting ampoules · Teranova", "seoDesc": "LEEDLE-TOX is BIOCELLHEAL's lifting-ampoule line built on Tridecapeptide-1: a standalone Core Ampoule (15 ml) and a 2-Step Lifting Solution set (4 sets of 1 ml + 32 ml). Wholesale supply from Korea and deal support through Teranova.", "tagline": "Lifting ampoules built on Tridecapeptide-1"},
 'ko': {"seoTitle": "LEEDLE-TOX(BIOCELLHEAL) — 리프팅 앰플 · Teranova", "seoDesc": "LEEDLE-TOX는 Tridecapeptide-1 기반 BIOCELLHEAL의 리프팅 앰플 라인입니다: 단독형 Core Ampoule(15ml)과 2-Step Lifting Solution 세트(1ml+32ml 4세트). 한국에서 도매 공급, Teranova를 통한 거래 지원.", "tagline": "Tridecapeptide-1 기반 리프팅 앰플"},
 'zh': {"seoTitle": "LEEDLE-TOX（BIOCELLHEAL）— 提升安瓶 · Teranova", "seoDesc": "LEEDLE-TOX 是 BIOCELLHEAL 以 Tridecapeptide-1 为基础的提升安瓶系列：单支装 Core Ampoule（15ml）与 2-Step Lifting Solution 套装（4套，each 1ml+32ml）。韩国批发供应，Teranova 提供交易支持。", "tagline": "以 Tridecapeptide-1 为基础的提升安瓶"},
 'ja': {"seoTitle": "LEEDLE-TOX（BIOCELLHEAL）— リフティングアンプル · Teranova", "seoDesc": "LEEDLE-TOXはTridecapeptide-1を基盤とするBIOCELLHEALのリフティングアンプルラインです：単品のCore Ampoule（15ml）と2-Step Lifting Solutionセット（1ml+32mlを4セット）。韓国からの卸供給、Teranovaによる取引サポート。", "tagline": "Tridecapeptide-1を基盤としたリフティングアンプル"},
 'it': {"seoTitle": "LEEDLE-TOX (BIOCELLHEAL) — ampolle lifting · Teranova", "seoDesc": "LEEDLE-TOX è la linea di ampolle lifting di BIOCELLHEAL a base di Tridecapeptide-1: un'ampolla Core Ampoule standalone (15 ml) e un set 2-Step Lifting Solution (4 set da 1 ml + 32 ml). Fornitura all'ingrosso dalla Corea e supporto all'affare tramite Teranova.", "tagline": "Ampolle lifting a base di Tridecapeptide-1"},
 'de': {"seoTitle": "LEEDLE-TOX (BIOCELLHEAL) — Lifting-Ampullen · Teranova", "seoDesc": "LEEDLE-TOX ist die Lifting-Ampullenlinie von BIOCELLHEAL auf Basis von Tridecapeptide-1: eine eigenständige Core Ampoule (15 ml) und ein 2-Step Lifting Solution-Set (4 Sets mit je 1 ml + 32 ml). Großhandelslieferung aus Korea und Unterstützung des Geschäfts über Teranova.", "tagline": "Lifting-Ampullen auf Basis von Tridecapeptide-1"},
 'fr': {"seoTitle": "LEEDLE-TOX (BIOCELLHEAL) — ampoules liftantes · Teranova", "seoDesc": "LEEDLE-TOX est la ligne d'ampoules liftantes de BIOCELLHEAL à base de Tridecapeptide-1 : une ampoule Core Ampoule autonome (15 ml) et un set 2-Step Lifting Solution (4 sets de 1 ml + 32 ml). Fourniture en gros depuis la Corée et accompagnement de la transaction via Teranova.", "tagline": "Ampoules liftantes à base de Tridecapeptide-1"},
 'tr': {"seoTitle": "LEEDLE-TOX (BIOCELLHEAL) — lifting ampuller · Teranova", "seoDesc": "LEEDLE-TOX, Tridecapeptide-1 temelli BIOCELLHEAL lifting ampul serisidir: tek başına Core Ampoule (15 ml) ve 2-Step Lifting Solution seti (1 ml + 32 ml'lik 4 set). Kore'den toptan tedarik, Teranova ile anlaşma desteği.", "tagline": "Tridecapeptide-1 temelli lifting ampuller"},
 'es': {"seoTitle": "LEEDLE-TOX (BIOCELLHEAL) — ampollas lifting · Teranova", "seoDesc": "LEEDLE-TOX es la línea de ampollas lifting de BIOCELLHEAL a base de Tridecapeptide-1: una ampolla Core Ampoule independiente (15 ml) y un set 2-Step Lifting Solution (4 sets de 1 ml + 32 ml). Suministro al por mayor desde Corea y acompañamiento de la operación a través de Teranova.", "tagline": "Ampollas lifting a base de Tridecapeptide-1"},
 'pt': {"seoTitle": "LEEDLE-TOX (BIOCELLHEAL) — ampolas lifting · Teranova", "seoDesc": "LEEDLE-TOX é a linha de ampolas lifting da BIOCELLHEAL à base de Tridecapeptide-1: uma ampola Core Ampoule independente (15 ml) e um set 2-Step Lifting Solution (4 sets de 1 ml + 32 ml). Fornecimento no atacado a partir da Coreia e apoio à negociação via Teranova.", "tagline": "Ampolas lifting à base de Tridecapeptide-1"},
 'he': {"seoTitle": "LEEDLE-TOX (BIOCELLHEAL) — אמפולות חיטוב · Teranova", "seoDesc": "LEEDLE-TOX הוא קו אמפולות החיטוב של BIOCELLHEAL המבוסס על Tridecapeptide-1: אמפולת Core Ampoule עצמאית (15 מ\"ל) וסט 2-Step Lifting Solution (4 סטים של 1 מ\"ל + 32 מ\"ל). אספקה סיטונאית מקוריאה ותמיכה בעסקה דרך Teranova.", "tagline": "אמפולות חיטוב מבוססות Tridecapeptide-1"},
 'hi': {"seoTitle": "LEEDLE-TOX (BIOCELLHEAL) — लिफ्टिंग एम्पूल · Teranova", "seoDesc": "LEEDLE-TOX, Tridecapeptide-1 पर आधारित BIOCELLHEAL की लिफ्टिंग-एम्पूल लाइन है: स्टैंडअलोन Core Ampoule (15 मिली) और 2-Step Lifting Solution सेट (1 मिली + 32 मिली के 4 सेट)। कोरिया से थोक सप्लाई और Teranova के माध्यम से डील सपोर्ट।", "tagline": "Tridecapeptide-1 पर आधारित लिफ्टिंग एम्पूल"},
 'ar': {"seoTitle": "LEEDLE-TOX (BIOCELLHEAL) — أمبولات شد · Teranova", "seoDesc": "LEEDLE-TOX هو خط أمبولات الشد من BIOCELLHEAL المبني على Tridecapeptide-1: أمبولة Core Ampoule مستقلة (15 مل) ومجموعة 2-Step Lifting Solution (4 مجموعات من 1 مل + 32 مل). توريد بالجملة من كوريا ودعم الصفقة عبر Teranova.", "tagline": "أمبولات شد مبنية على Tridecapeptide-1"},
}

LANG_KEY = {
 'ru': ('lines', 'tech'),  # placeholder, not used
}

def main():
    gen_path = os.path.join(I18N_DIR, 'biocellheal.lines.json')
    lines = json.load(open(gen_path, encoding='utf-8'))
    bluecpr = next(l for l in lines if l['slug'] == 'bluecpr')
    leedle = next(l for l in lines if l['slug'] == 'leedle-tox')

    # Load the just-written supplier content files for per-language about/itemNotes reuse.
    content_by_lang = {}
    for lang in LANGS:
        content_by_lang[lang] = json.load(open(os.path.join(I18N_DIR, f'biocellheal.{lang}.json'), encoding='utf-8'))['content']

    bluecpr['i18n'] = {}
    leedle['i18n'] = {}
    for lang in LANGS:
        c = content_by_lang[lang]
        bluecpr_line = next(x for x in c['lines'] if x['name'] == 'BLUECPR')
        leedle_line = next(x for x in c['lines'] if x['name'] == 'LEEDLE-TOX')
        bluecpr['i18n'][lang] = {
            "seoTitle": BLUECPR_SEO[lang]['seoTitle'],
            "seoDesc": BLUECPR_SEO[lang]['seoDesc'],
            "tagline": BLUECPR_SEO[lang]['tagline'],
            "about": [bluecpr_line['note']],
            "itemNotes": c['catalog_notes'][0:6],
        }
        leedle['i18n'][lang] = {
            "seoTitle": LEEDLE_SEO[lang]['seoTitle'],
            "seoDesc": LEEDLE_SEO[lang]['seoDesc'],
            "tagline": LEEDLE_SEO[lang]['tagline'],
            "about": [leedle_line['note']],
            "itemNotes": c['catalog_notes'][6:8],
        }

    # Fix volumes: set-level item volume clarified; standalone Core Ampoule stays 15 ml.
    for item in leedle['items']:
        if item['name'] == '2-Step Lifting Solution':
            item['volume'] = '4-count box (1 ml + 32 ml per set)'

    with open(gen_path, 'w', encoding='utf-8') as f:
        json.dump(lines, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print('wrote', gen_path)

if __name__ == '__main__':
    main()

import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/kraud-marketing-dlya-kompanii-ili-persony";
const title = "Крауд-маркетинг — повышение доверия через отзывы и обсуждения";
const description =
    "Специалисты VALS Digital создают органичное общение на форумах и площадках, чтобы сформировать доверие к бренду и улучшить репутацию. Эффективный инструмент роста продаж.";
const keywords = [
    "крауд-маркетинг",
    "крауд маркетинг услуги",
    "крауд-продвижение",
    "продвижение через форумы",
    "органичные отзывы",
    "упоминания бренда",
    "работа с обсуждениями",
    "повышение доверия бренда",
    "крауд-маркетинг компания",
    "рост репутации через отзывы"
];

export const meta_kraud_marketing = {
    title,
    description,
    keywords,
    openGraph: {
        site_name: SITE_NAME,
        title,
        description,
        url: `${SITE_URL}${pathPage}`,
        locale: "ru_RU",
        type: "website",
    },
    alternates: {
        canonical: `${SITE_URL}${pathPage}`
    }
};

export const jsonLd_kraud_marketing = [
    // Хлебные крошки
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": SITE_NAME,
                "item": SITE_URL
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": title,
                "item": `${SITE_URL}${pathPage}`
            }
        ]
    },

    // Страница услуги
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": title,
        "url": `${SITE_URL}${pathPage}`,
        "description":
            "Крауд-маркетинг помогает формировать доверие к бренду за счёт органичного участия в обсуждениях, написания отзывов и взаимодействий с целевой аудиторией на различных площадках.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "url": SITE_URL,
            "name": SITE_NAME
        }
    },

    // Услуга крауд-маркетинга
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Крауд-маркетинг",
        "name": "Крауд-маркетинг для бизнеса и персон",
        "url": `${SITE_URL}${pathPage}`,
        "provider": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL
        },
        "description":
            "Органичное продвижение бренда через участие в дискуссиях, размещение отзывов, имитацию реального пользовательского опыта и формирование доверия. Включает мониторинг площадок, реагирование, отчётность и работу с обсуждениями.",
        "areaServed": "RU",
        "offers": {
            "@type": "Offer",
            "url": `${SITE_URL}${pathPage}`,
            "availability": "https://schema.org/InStock"
        }
    }
];

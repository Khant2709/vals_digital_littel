import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/social-media-marketing";
const title = "SMM-продвижение — развитие бренда в соцсетях и увеличение спроса";
const description =
    "VALS Digital формирует активные сообщества, усиливает доверие и привлекает клиентов через соцсети. SMM повышает спрос и обеспечивает стабильный поток обращений.";
const keywords = [
    "SMM",
    "SMM продвижение",
    "продвижение в соцсетях",
    "социальные сети маркетинг",
    "развитие аккаунта",
    "ведение социальных сетей",
    "контент-маркетинг",
    "рост подписчиков",
    "увеличение вовлеченности",
    "продвижение бренда в соцсетях"
];

export const meta_social = {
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

export const jsonLd_social = [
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
            "SMM-продвижение для бизнеса: увеличение активности, рост вовлеченности, создание контента, работа с аудиторией и улучшение восприятия бренда в социальных сетях.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "url": SITE_URL,
            "name": SITE_NAME
        }
    },

    // Услуга SMM
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "SMM-продвижение",
        "name": "Продвижение бренда в социальных сетях",
        "url": `${SITE_URL}${pathPage}`,
        "provider": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL
        },
        "description":
            "Комплексное продвижение в социальных сетях: стратегия, создание контента, привлечение подписчиков, настройка активности, работа с коммуникациями и повышение узнаваемости бренда.",
        "areaServed": "RU",
        "offers": {
            "@type": "Offer",
            "url": `${SITE_URL}${pathPage}`,
            "availability": "https://schema.org/InStock"
        }
    }
];






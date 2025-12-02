import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/upravlenie-reputatsiej-v-internete";
const title = "Управление репутацией — менеджмент бренда, персон и продуктов от VALS Digital";
const description =
    "VALS Digital анализирует упоминания и формирует позитивный образ бренда или персоны. Управление репутацией улучшает доверие клиентов и решает проблемы с негативом в сети.";
const keywords = [
    "управление репутацией",
    "управление репутацией в интернете",
    "SERM",
    "работа с отзывами",
    "удаление негатива",
    "мониторинг упоминаний",
    "менеджмент репутации",
    "улучшение репутации бренда",
    "аналитика репутации",
    "формирование имиджа"
];

export const meta_upravlenie_reput = {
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

export const jsonLd_upravlenie_reput = [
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

    // Страница
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": title,
        "url": `${SITE_URL}${pathPage}`,
        "description":
            "Услуга управления репутацией (SERM) включает мониторинг упоминаний, выявление негатива, формирование позитивного информационного поля и защиту бренда от репутационных рисков.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "url": SITE_URL,
            "name": SITE_NAME
        }
    },

    // Основная услуга
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Управление репутацией (SERM)",
        "name": "Управление репутацией бренда и персон",
        "url": `${SITE_URL}${pathPage}`,
        "provider": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL
        },
        "description":
            "Комплексная работа с репутацией в интернете: анализ упоминаний, мониторинг информационного поля, работа с негативными отзывами, формирование позитивного имиджа и повышение доверия клиентов.",
        "areaServed": "RU",
        "offers": {
            "@type": "Offer",
            "url": `${SITE_URL}${pathPage}`,
            "availability": "https://schema.org/InStock"
        }
    }
];



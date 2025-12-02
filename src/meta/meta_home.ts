import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/";
const title = "Управление репутацией в интернете — SERM и аналитика | VALS DIGITAL";
const description =
    "Управление репутацией в интернете, SERM, аналитика данных, формирование имиджа и комплексное продвижение. Повышаем доверие клиентов и улучшаем прибыль бизнеса.";
const keywords = [
    "управление репутацией",
    "SERM",
    "управление репутацией в интернете",
    "формирование имиджа",
    "аналитика",
    "мониторинг репутации",
    "продвижение компании"
];

export const meta_home_page = {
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


export const jsonLd_home_page = [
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
            }
        ]
    },

    // Структура страницы
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Управление репутацией в интернете — VALS DIGITAL",
        "url": SITE_URL,
        "description":
            "Управление репутацией в интернете, аналитика, SERM, формирование идеального имиджа и комплексная работа с отзывами и упоминаниями.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "url": SITE_URL,
            "name": SITE_NAME
        }
    },

    // Основная услуга (выделена в Hero-блоке)
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Управление репутацией в интернете (SERM)",
        "provider": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL
        },
        "areaServed": "RU",
        "serviceType": "SERM, аналитика, формирование имиджа",
        "description":
            "Профессиональное управление репутацией бизнеса в интернете: аналитика больших данных, контроль отзывов, мониторинг упоминаний и формирование позитивного имиджа."
    }
];

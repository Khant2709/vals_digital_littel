import {SITE_NAME, SITE_URL} from "@constants/constants";

const pathPage = "/kontekstnaya-reklama";
const title = "Контекстная реклама — привлечение клиентов через Google Ads и Яндекс";
const description =
    "VALS Digital проводит анализ ниши, подбирает семантику и запускает эффективные кампании в Google Ads и Яндексе. Помогаем быстро привлечь клиентов и увеличить продажи.";
const keywords = [
    "контекстная реклама",
    "google ads реклама",
    "яндекс директ реклама",
    "настройка контекстной рекламы",
    "ведение контекстной рекламы",
    "семантическое ядро реклама",
    "таргетинг google ads",
    "реклама в поиске",
    "реклама в сети google",
    "привлечение клиентов реклама"
];


export const meta_kontekstnaya_reklama = {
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

export const jsonLd_kontekstnaya_reklama = [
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
            "Услуга по настройке и ведению контекстной рекламы: подбор семантики, создание объявлений, оптимизация кампаний и повышение эффективности рекламного бюджета.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "url": SITE_URL,
            "name": SITE_NAME
        }
    },

    // Услуга контекстной рекламы
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Контекстная реклама",
        "name": "Настройка и ведение контекстной рекламы",
        "url": `${SITE_URL}${pathPage}`,
        "provider": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL
        },
        "description":
            "Настройка Google Ads и Яндекс: подбор ключевых слов, создание объявлений, настройка таргетинга, оптимизация кампаний и повышение конверсий. Привлечение потенциальных клиентов и рост продаж.",
        "areaServed": "RU",
        "offers": {
            "@type": "Offer",
            "url": `${SITE_URL}${pathPage}`,
            "availability": "https://schema.org/InStock"
        }
    }
];


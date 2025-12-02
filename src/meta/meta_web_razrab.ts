import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/web-razrabotka";
const title = "WEB-разработка под ключ — создание современных сайтов от VALS Digital";
const description =
    "Создаём современные адаптивные сайты под задачи вашего бизнеса. Комплексная web-разработка от VALS Digital включает дизайн, структуру, функционал и запуск проекта под ключ.";
const keywords = [
    "web-разработка",
    "создание сайта",
    "разработка сайта под ключ",
    "создание корпоративного сайта",
    "разработка интернет-магазина",
    "адаптивная верстка",
    "дизайн сайта",
    "разработка лендинга",
    "создание promo-сайта",
    "услуги веб разработки"
];

export const meta_web_razrab = {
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


export const jsonLd_web_razrab = [
    // Breadcrumbs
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
            "Профессиональная веб-разработка сайтов под ключ: дизайн, структура, функционал, программирование и запуск проекта. Создаём современные адаптивные сайты для бизнеса.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "url": SITE_URL,
            "name": SITE_NAME
        }
    },

    // Услуга (главная сущность страницы)
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Web-разработка под ключ",
        "name": "Создание сайтов под ключ",
        "url": `${SITE_URL}${pathPage}`,
        "provider": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL
        },
        "description":
            "Разработка адаптивных и современных сайтов: интернет-магазинов, корпоративных сайтов, лендингов, каталогов, промо-сайтов и других решений под задачи бизнеса.",
        "areaServed": "RU",
        "offers": {
            "@type": "Offer",
            "url": `${SITE_URL}${pathPage}`,
            "availability": "https://schema.org/InStock"
        }
    }
];


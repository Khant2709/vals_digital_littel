import {SITE_NAME, SITE_URL} from "@constants/constants";

const pathPage = "/brending-prochnyj-fundament-vashego-biznesa";
const title = "Брендинг под ключ — создание фирменного стиля, логики и айдентики";
const description =
    "VALS Digital создаёт сильные бренды: фирменный стиль, элементы айдентики, маркетинг-кит и упаковку. Формируем образ, который привлекает клиентов и повышает узнаваемость.";
const keywords = [
    "брендинг",
    "брендинг под ключ",
    "создание бренда",
    "фирменный стиль",
    "айдентика",
    "разработка логотипа",
    "создание брендбука",
    "упаковка бренда",
    "бренд-дизайн",
    "маркетинг-кит"
];


export const meta_brending = {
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

export const jsonLd_brending = [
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
            "Комплексный брендинг: разработка айдентики, фирменного стиля, логотипа, брендбука, маркетинг-кита и упаковки. Анализ рынка и создание сильного узнаваемого бренда.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "url": SITE_URL,
            "name": SITE_NAME
        }
    },

    // Услуга брендинга
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Брендинг под ключ",
        "name": "Создание бренда, фирменного стиля и айдентики",
        "url": `${SITE_URL}${pathPage}`,
        "provider": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL
        },
        "description":
            "Комплекс брендинговых услуг: анализ рынка, создание логотипа, разработка фирменного стиля, брендбука, маркетинг-кита, упаковки и других элементов, формирующих узнаваемый бренд.",
        "areaServed": "RU",
        "offers": {
            "@type": "Offer",
            "url": `${SITE_URL}${pathPage}`,
            "availability": "https://schema.org/InStock"
        }
    }
];



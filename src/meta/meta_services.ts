import {SITE_NAME, SITE_URL} from "@constants/constants";

const pathPage = "/services";
const title = "Услуги VALS Digital — маркетинг, брендинг, реклама и репутация для бизнеса";
const description =
    "VALS Digital предоставляет комплекс услуг: управление репутацией, маркетинг, брендинг, разработка сайтов, SMM, реклама, крауд-маркетинг, YouTube-продвижение и удаление негатива.";
const keywords = [
    "услуги digital агентства",
    "услуги маркетинга",
    "услуги брендинга",
    "услуги по репутации",
    "digital услуги",
    "контекстная реклама услуги",
    "SMM услуги",
    "создание сайтов услуги",
    "удаление негатива услуги",
    "маркетинговые услуги"
];


export const meta_services = {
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

export const jsonLd_services = [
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

    // Страница списка услуг
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": title,
        "url": `${SITE_URL}${pathPage}`,
        "description":
            "Каталог услуг VALS Digital: управление репутацией, брендинг, SMM, маркетинг, создание сайтов, реклама, YouTube-продвижение и удаление негатива.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "name": SITE_NAME,
            "url": SITE_URL
        }
    },

    // Дополнительная структура для SEO
    {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Каталог услуг VALS Digital",
        "url": `${SITE_URL}${pathPage}`,
        "description":
            "Страница со всеми услугами VALS Digital, включающими digital-маркетинг, репутационный менеджмент, брендинг, рекламу, разработку сайтов и другие направления.",
        "inLanguage": "ru-RU"
    }
];
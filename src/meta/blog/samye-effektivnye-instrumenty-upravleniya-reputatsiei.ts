import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/samye-effektivnye-instrumenty-po-upravleniyu-reputatsiej";

const title =
    "Самые эффективные инструменты по управлению репутацией | Полное руководство | VALS Digital";

const description =
    "8 эффективных инструментов управления репутацией в интернете: SERM, работа с отзывами, мониторинг упоминаний, социальные сети, подсказки поиска, энциклопедии и другие методы улучшения репутации бренда.";

const keywords = [
    "управление репутацией",
    "инструменты репутации",
    "sERM",
    "мониторинг упоминаний",
    "отзывы клиентов",
    "позитивные отзывы",
    "управление брендом",
    "репутационный маркетинг",
    "репутация в интернете"
];

export const meta_reputation_tools = {
    title,
    description,
    keywords,
    openGraph: {
        site_name: SITE_NAME,
        title,
        description,
        url: `${SITE_URL}${pathPage}`,
        locale: "ru_RU",
        type: "article",
        images: [
            {
                url: `${SITE_URL}/blog/blog_5.webp`,
                width: 1200,
                height: 630,
                alt: title
            }
        ]
    },
    alternates: {
        canonical: `${SITE_URL}${pathPage}`
    }
};

export const jsonLd_reputation_tools = [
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
                "name": "Блог VALS Digital",
                "item": `${SITE_URL}/blog`
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": "Самые эффективные инструменты по управлению репутацией",
                "item": `${SITE_URL}${pathPage}`
            }
        ]
    },

    // Статья
    {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Самые эффективные инструменты по управлению репутацией",
        "description": description,
        "author": {
            "@type": "Organization",
            "name": "VALS Digital"
        },
        "publisher": {
            "@type": "Organization",
            "name": "VALS Digital",
            "logo": {
                "@type": "ImageObject",
                "url": `${SITE_URL}/logo.png`
            }
        },
        "mainEntityOfPage": `${SITE_URL}${pathPage}`,
        "datePublished": "2024-10-11",
        "dateModified": "2024-10-11",
        "image": `${SITE_URL}/blog/blog_5.webp`
    }
];

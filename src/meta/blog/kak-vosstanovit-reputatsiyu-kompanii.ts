import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/kak-vosstanovit-reputaciyu-kompanii-v-seti";

const title =
    "Как восстановить репутацию компании в сети — Полное руководство | VALS Digital";

const description =
    "Разбираем, как восстановить репутацию компании в интернете: работа с негативом, антикризисные меры, SERM, соцсети, отзывы клиентов, мониторинг рисков и методы изменения информационного поля.";

const keywords = [
    "восстановить репутацию компании",
    "управление репутацией",
    "репутация в интернете",
    "SERM",
    "отзывы клиентов",
    "антикризисное управление",
    "негатив в сети",
    "падение репутации",
    "имидж компании"
];

export const meta_reputation_recovery = {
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
                url: `${SITE_URL}/blog/blog_6.webp`,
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

export const jsonLd_reputation_recovery = [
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
                "name": "Как восстановить репутацию компании в сети?",
                "item": `${SITE_URL}${pathPage}`
            }
        ]
    },

    // Статья
    {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Как восстановить репутацию компании в сети?",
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
        "image": `${SITE_URL}/blog/blog_6.webp`
    }
];

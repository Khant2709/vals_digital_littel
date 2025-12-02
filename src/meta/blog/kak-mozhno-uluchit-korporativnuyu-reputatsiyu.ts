import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/kak-uluchshit-korporativnuyu-reputaciyu";

const title =
    "Как улучшить корпоративную репутацию и восприятие компании | VALS Digital";

const description =
    "Разбираем, как формируется корпоративная репутация, от чего зависит восприятие компании целевой аудиторией и какие критерии помогают улучшить имидж бренда в глазах клиентов, инвесторов и партнеров.";

const keywords = [
    "корпоративная репутация",
    "улучшение репутации компании",
    "восприятие бренда",
    "имидж компании",
    "репутация в интернете",
    "факторы репутации",
    "управление корпоративной репутацией",
    "репутационный аудит"
];

export const meta_corporate_reputation = {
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
                url: `${SITE_URL}/blog/blog_8.webp`,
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

export const jsonLd_corporate_reputation = [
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
                "name": "Как можно улучшить корпоративную репутацию и восприятие компании?",
                "item": `${SITE_URL}${pathPage}`
            }
        ]
    },

    // Статья
    {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline":
            "Как можно улучшить корпоративную репутацию и восприятие компании?",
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
        "image": `${SITE_URL}/blog/blog_8.webp`
    }
];

import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/kak-sozdat-statju-v-wikipedia";

const title =
    "Как создать статью в Википедии — Полное руководство | VALS Digital";

const description =
    "Рассказываем, как правильно создать статью в Википедии, пройти модерацию, избежать удаления и подготовить значимые источники. Пошаговая инструкция по публикации материала в Wikipedia.";

const keywords = [
    "как создать статью в википедии",
    "создание статьи wikipedia",
    "как попасть в википедию",
    "модерация википедия",
    "написать статью в wikipedia",
    "создать страницу wikipedia",
    "публикация в wiki"
];

export const meta_wikipedia_article = {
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
                url: `${SITE_URL}/blog/blog_3.webp`,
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

export const jsonLd_wikipedia_article = [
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
                "name": "Как создать статью в Википедии?",
                "item": `${SITE_URL}${pathPage}`
            }
        ]
    },

    // Статья
    {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Как создать статью в Википедии?",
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
        "image": `${SITE_URL}/blog/blog_3.webp`
    }
];

import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/kraud-marketing-dlya-prodvizheniya";

const title =
    "Крауд-маркетинг: как эффективно использовать инструмент для повышения прибыли | VALS Digital";

const description =
    "Что такое крауд-маркетинг, как он работает, какие преимущества даёт бизнесу и как правильно использовать его для повышения доверия и продаж. Полное руководство с примерами.";

const keywords = [
    "крауд маркетинг",
    "отзывы для продвижения",
    "продвижение бренда",
    "крауд маркетинг что это",
    "отзывы для бизнеса",
    "как повысить доверие клиентов"
];

export const meta_kraud_marketing = {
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
                url: `${SITE_URL}/blog/blog_1.webp`,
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


export const jsonLd_kraud_marketing = [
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
                "name": "Крауд-маркетинг. Как эффективно использовать этот инструмент для повышения прибыли?",
                "item": `${SITE_URL}${pathPage}`
            }
        ]
    },

    // Статья
    {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Крауд-маркетинг. Как эффективно использовать этот инструмент для повышения прибыли?",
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
        "image": `${SITE_URL}/blog/blog_1.webp`
    }
];



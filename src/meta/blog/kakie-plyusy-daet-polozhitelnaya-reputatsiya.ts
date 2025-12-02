import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/kakie-pljusy-daet-polozhitelnaja-reputacija-biznesu";

const title =
    "Какие плюсы дает положительная репутация бизнесу — Полное объяснение | VALS Digital";

const description =
    "Почему положительная репутация повышает доверие потребителей, защищает бизнес в кризис, позволяет продавать дороже конкурентов и снижает влияние негативных информационных атак.";

const keywords = [
    "положительная репутация",
    "репутация бизнеса",
    "преимущества репутации",
    "управление репутацией",
    "доверие клиентов",
    "digital репутация",
    "репутационный капитал",
    "защита репутации"
];

export const meta_positive_reputation = {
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
                url: `${SITE_URL}/blog/blog_7.webp`,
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


export const jsonLd_positive_reputation = [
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
                "name": "Какие плюсы дает положительная репутация бизнесу?",
                "item": `${SITE_URL}${pathPage}`
            }
        ]
    },

    // Статья
    {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Какие плюсы дает положительная репутация бизнесу?",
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
        "image": `${SITE_URL}/blog/blog_7.webp`
    }
];

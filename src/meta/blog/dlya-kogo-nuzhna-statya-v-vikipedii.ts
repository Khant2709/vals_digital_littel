import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/dlja-kogo-nuzhna-statja-v-wikipedia";

const title =
    "Для кого нужна статья в Википедии и почему — Подробное объяснение | VALS Digital";

const description =
    "Кому нужна статья в Википедии, какие преимущества она дает бизнесу, почему компании стремятся попасть в Wikipedia и какие требования энциклопедия предъявляет к материалам.";

const keywords = [
    "зачем нужна статья в википедии",
    "кому нужна страница wikipedia",
    "создание статьи в wikipedia",
    "википедия для бизнеса",
    "значимость wikipedia",
    "требования wikipedia",
    "как попасть в википедию",
    "имидж компании в интернете"
];

export const meta_wikipedia_for_whom = {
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
                url: `${SITE_URL}/blog/blog_4.webp`,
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

export const jsonLd_wikipedia_for_whom = [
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
                "name": "Для кого нужна статья в Википедии и почему?",
                "item": `${SITE_URL}${pathPage}`
            }
        ]
    },

    // Статья
    {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Для кого нужна статья в Википедии и почему?",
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
        "image": `${SITE_URL}/blog/blog_4.webp`
    }
];

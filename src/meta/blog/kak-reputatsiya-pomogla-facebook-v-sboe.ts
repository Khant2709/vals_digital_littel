import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/kak-reputaciya-pomogla-facebook";

const title =
    "Как репутация помогла основателю Facebook в глобальном сбое | VALS Digital";

const description =
    "История о том, как репутация Марка Цукерберга и грамотная PR-реакция Facebook помогли минимизировать последствия глобального сбоя и фейков о продаже данных. Анализируем роль репутации бизнеса.";

const keywords = [
    "репутация facebook",
    "марк цукерберг репутация",
    "управление репутацией",
    "информационные атаки",
    "пример кризисного PR",
    "крайзис менеджмент",
    "репутационные риски",
    "цифровая репутация бизнеса"
];

export const meta_facebook_reputation = {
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
                url: `${SITE_URL}/blog/blog_2.webp`,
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

export const jsonLd_facebook_reputation = [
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
                "name": "Как репутация помогла основателю Facebook в недавнем глобальном сбое",
                "item": `${SITE_URL}${pathPage}`
            }
        ]
    },

    // Статья
    {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Как репутация помогла основателю Facebook в недавнем глобальном сбое",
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
        "image": `${SITE_URL}/blog/blog_2.webp`
    }
];

import {SITE_NAME, SITE_URL} from "@constants/constants";

const pathPage = "/blog";
const title = "Блог VALS Digital — статьи о маркетинге, репутации и продвижении бизнеса";
const description =
    "Читайте блог VALS Digital: советы по маркетингу, управлению репутацией, брендингу, SMM и продвижению бизнеса. Практичные материалы, которые помогают увеличивать доверие и продажи.";
const keywords = [
    "маркетинговый блог",
    "блог о репутации",
    "digital маркетинг статьи",
    "smm статьи",
    "брендинг статьи",
    "репутационный менеджмент материалы",
    "статьи о продвижении бизнеса",
    "vals digital блог"
];


export const meta_blog = {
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

export const jsonLd_blog = [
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

    // Основная сущность блога
    {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Блог VALS Digital",
        "description":
            "Статьи и аналитика по маркетингу, управлению репутацией, брендингу, SMM и продвижению бизнеса в интернете.",
        "url": `${SITE_URL}${pathPage}`,
        "inLanguage": "ru-RU",
        "publisher": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL
        }
    },

    // Страница каталога статей
    {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Последние статьи блога VALS Digital",
        "url": `${SITE_URL}${pathPage}`,
        "description":
            "Список свежих публикаций по маркетингу, репутации, продвижению и развитию брендов."
    }
];

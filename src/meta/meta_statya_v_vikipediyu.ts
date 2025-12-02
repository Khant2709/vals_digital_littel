import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/statya-v-vikipediyu-na-zakaz";
const title = "Размещение в Википедии — создание статей компании и персон под ключ";
const description =
    "VALS Digital готовит и размещает статьи в Википедии, обеспечивая корректность, уникальность и прохождение модерации. Повышаем доверие бренда и видимость в поиске.";
const keywords = [
    "статья в Википедии",
    "размещение статьи в Википедии",
    "создание статьи в Википедии",
    "написание статьи в Википедии",
    "Википедия под ключ",
    "создание страницы компании в Википедии",
    "размещение страницы в Википедии",
    "прохождение модерации Википедии",
    "написать статью в Википедии",
    "услуги Wikipedia"
];

export const meta_statya_v_vikipediyu = {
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

export const jsonLd_statya_v_vikipediyu = [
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

    // Страница услуги
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": title,
        "url": `${SITE_URL}${pathPage}`,
        "description":
            "Создание и размещение статей в Википедии под ключ: подготовка информации, оформление по правилам сообщества, уникальность текста и прохождение модерации.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "url": SITE_URL,
            "name": SITE_NAME
        }
    },

    // Услуга создания статей в Википедии
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Создание и размещение статей в Википедии",
        "name": "Статья в Википедии под ключ",
        "url": `${SITE_URL}${pathPage}`,
        "provider": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL
        },
        "description":
            "Подготовка и размещение статьи в Википедии: анализ значимости, сбор источников, создание уникального текста, техническое оформление, подача на модерацию и сопровождение до публикации.",
        "areaServed": "RU",
        "offers": {
            "@type": "Offer",
            "url": `${SITE_URL}${pathPage}`,
            "availability": "https://schema.org/InStock"
        }
    }
];





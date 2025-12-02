import {SITE_NAME, SITE_URL} from "@constants/constants";

const pathPage = "/about";
const title = "О компании VALS Digital — профессиональные решения для роста и продвижения бизнеса";
const description =
    "VALS Digital — агентство полного цикла, специализирующееся на репутации, брендинге, маркетинге и развитии бизнеса. Работаем на основе сегментации VALS и создаём эффективные стратегии.";
const keywords = [
    "о компании vals digital",
    "digital агентство",
    "маркетинговое агентство",
    "агентство по репутации",
    "branding agency",
    "управление репутацией компания",
    "vals digital команда",
    "vals сегментация",
    "маркетинговые услуги",
    "развитие бренда"
];


export const meta_about = {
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

export const jsonLd_about = [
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

    // Страница "О компании"
    {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": title,
        "url": `${SITE_URL}${pathPage}`,
        "description":
            "О компании VALS Digital: история, услуги, принципы работы и уникальная система психографической сегментации VALS, лежащая в основе развития брендов и стратегий.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "name": SITE_NAME,
            "url": SITE_URL
        }
    },

    // Информация об организации
    {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": SITE_NAME,
        "url": SITE_URL,
        "description":
            "VALS Digital — агентство цифрового маркетинга и репутационного менеджмента, работающее с 2017 года и использующее систему VALS для построения эффективных стратегий.",
        "address": {
            "@type": "PostalAddress",
            "addressCountry": "RU"
        },
        "sameAs": [
            "https://t.me/valsD_bot",
            "https://wa.me/79676485097"
        ]
    }
];

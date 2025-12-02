import {SITE_NAME, SITE_URL} from "@constants/constants";

const pathPage = "/contacts";
const title = "Контакты VALS Digital — связаться с digital-агентством в Краснодаре";
const description =
    "Свяжитесь с агентством VALS Digital: телефон, адрес в Краснодаре, email и данные компании. Ответим на вопросы по маркетингу, репутации, брендингу и продвижению вашего бизнеса.";
const keywords = [
    "контакты vals digital",
    "digital агентство краснодар контакты",
    "связаться с маркетинговым агентством",
    "адрес vals digital",
    "email vals digital",
    "телефон vals digital",
    "агентство управления репутацией контакты",
    "реквизиты компании vals digital"
];


export const meta_contacts = {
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

export const jsonLd_contacts = [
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

    // Страница контактов
    {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Контакты VALS Digital",
        "url": `${SITE_URL}${pathPage}`,
        "description":
            "Контактная информация агентства VALS Digital: адрес, телефон, email, реквизиты компании и карта проезда."
    },

    // Организация + реквизиты + контакты
    {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "VALS Digital",
        "url": SITE_URL,
        "email": "sale@vals.digital",
        "telephone": "+7 (861) 213-23-83",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "ул. Красная 155/2, БЦ Golden House",
            "addressLocality": "Краснодар",
            "addressRegion": "Краснодарский край",
            "postalCode": "350020",
            "addressCountry": "RU"
        },
        "identifier": [
            {
                "@type": "PropertyValue",
                "propertyID": "ИНН",
                "value": "2308294653"
            },
            {
                "@type": "PropertyValue",
                "propertyID": "ОГРН",
                "value": "1232300068483"
            }
        ],
        "sameAs": [
            "https://t.me/valsD_bot",
            "https://wa.me/79676485097"
        ]
    }
];

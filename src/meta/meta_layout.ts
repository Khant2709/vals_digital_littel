import {SITE_NAME, SITE_URL} from "@constants/constants";

export const metaData_layout = {
    site_name: SITE_NAME,                                                                                      // Название сайта (может показываться в превью или агрегаторах).
    generator: "Next.js",                                                                                               // CMS/движок сайта (для информации, не влияет на SEO).
    applicationName: SITE_NAME,                                                                                // Имя веб-приложения, иногда используется в браузерах.
    referrer: "origin-when-cross-origin",                                                                               // Контроль, как браузер передаёт Referer.
    authors: SITE_NAME,                                                                                         // Авторы контента сайта (используется в микроразметке).
    creator: 'V_K_H',                                                                                          // Создатель сайта (или статьи, если мета используется на уровне страницы).
    publisher: SITE_NAME,                                                                                      // Издатель ресурса (может дублировать site_name).
    formatDetection: {                                                                                                  // Управление автораспознаванием номера телефона, email и адреса на мобильных.
        email: false,
        address: false,
        telephone: false,
    },
    icons: {                                                                                                            // Набор иконок для браузеров, Apple устройств, Android и т.п.
        icon: [
            {url: `/favicon.ico`, type: "image/x-icon"},
            {url: `/favicon.svg`, type: "image/svg+xml"},
            {url: `/favicon32.png`, type: "image/png", sizes: "32x32"},
            {url: `/favicon120.png`, type: "image/png", sizes: "120x120"},
        ],
        shortcut: {
            url: `/favicon192.png`,
            type: "image/png",
            width: 192,
            height: 192,
        },
        apple: {
            url: `/favicon180.png`,
            type: "image/png",
            width: 180,
            height: 180,
        },
        other: {
            rel: "apple-touch-icon-precomposed",
            url: `/favicon180.png`,
            type: "image/png",
            width: 180,
            height: 180,
        },
    },
    verification: {                                                                                                     // Метки для подтверждения владения сайтом в Google/Yandex.
        yandex: "d1fb8f1c120a349c", // Добавьте после регистрации
    },
    assets: [                                                                                                           // (Не стандарт) — твоя вспомогательная логика. (не нужно)
        `${SITE_URL}/public`,
        `${SITE_URL}/sitemap.xml`,
        `${SITE_URL}/robots.txt`,
    ],
    category: "entertainment",                                                                                          // Тематика сайта (необязательно, но полезно).
    robots: {                                                                                                           // Поведение поисковых ботов.
        index: true,
        follow: true,
        googleBot: {index: true, follow: true},
        yandexBot: {index: true, follow: true},
    },
    metadataBase: new URL(SITE_URL),                                                                               // Базовый URL сайта, нужен Next.js для генерации абсолютных ссылок.
};

export const jsonLD_layout = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": SITE_NAME,
    "url": SITE_URL,
    "logo": `${SITE_URL}/logo.png`,
    "image": `${SITE_URL}/logo.png`,

    "description": "Управление репутацией в интернете, SERM, создание имиджа, аналитика и продвижение.",

    "address": {
        "@type": "PostalAddress",
        "addressCountry": "RU",
        "addressRegion": "Краснодарский край",
        "addressLocality": "Краснодар",
        "streetAddress": "ул. Красная 155/2",
        "postalCode": "350020"
    },

    "contactPoint": [
        {
            "@type": "ContactPoint",
            "telephone": "+7-861-213-23-83",
            "contactType": "customer support",
            "areaServed": "RU",
            "availableLanguage": ["ru"]
        }
    ],

    "sameAs": [
        "https://t.me/valsD_bot",
        "https://wa.me/79676485097"
    ],

    "founder": "V_K_H",
};


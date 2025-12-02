import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/udalenie-negativnoj-informatsii-iz-interneta";
const title = "Удаление негатива — очистка поисковой выдачи и защита репутации";
const description =
    "VALS Digital удаляет или скрывает негативные материалы из поисковиков, формируя позитивный образ бренда. Работаем конфиденциально и добиваемся устойчивого результата.";
const keywords = [
    "удаление негатива",
    "удаление негативной информации",
    "удаление статей из интернета",
    "очистка поисковой выдачи",
    "удаление фото и видео",
    "удаление упоминаний",
    "удаление негативных отзывов",
    "очистка репутации",
    "защита репутации",
    "удаление информации из СМИ"
];

export const meta_udalenie_negat = {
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

export const jsonLd_udalenie_negat = [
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
            "Удаление негативной информации, статей, фото, видео и упоминаний из поисковых систем, социальных сетей и СМИ. Работаем конфиденциально и добиваемся стабильного результата.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "url": SITE_URL,
            "name": SITE_NAME
        }
    },

    // Услуга удаления негатива
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Удаление негативной информации из интернета",
        "name": "Удаление негатива и очистка поисковой выдачи",
        "url": `${SITE_URL}${pathPage}`,
        "provider": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL
        },
        "description":
            "Удаление негативных материалов: фото, видео, статей, отзывов и упоминаний. Очистка поисковой выдачи Google и Яндекс, работа с соцсетями, форумами и СМИ. Сроки от 2–7 дней, NDA, конфиденциальность.",
        "areaServed": "RU",
        "offers": {
            "@type": "Offer",
            "url": `${SITE_URL}${pathPage}`,
            "availability": "https://schema.org/InStock"
        }
    }
];




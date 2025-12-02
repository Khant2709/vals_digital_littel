import { SITE_NAME, SITE_URL } from "@constants/constants";

const pathPage = "/prodvizhenie-video-na-youtube";
const title = "Продвижение YouTube — рост просмотров, подписчиков и видимости канала";
const description =
    "VALS Digital оптимизирует каналы YouTube, помогает вывести видео в топ и привлечь новых клиентов. Продвижение усиливает бренд и повышает поисковую видимость.";
const keywords = [
    "продвижение YouTube",
    "раскрутка YouTube",
    "оптимизация YouTube канала",
    "оптимизация видео YouTube",
    "YouTube маркетинг",
    "увеличение просмотров YouTube",
    "рост подписчиков YouTube",
    "продвижение роликов YouTube",
    "вывод видео в топ YouTube",
    "реклама на YouTube"
];

export const meta_prodvizhenie_video = {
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

export const jsonLd_prodvizhenie_video = [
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
            "Услуга продвижения YouTube включает оптимизацию канала, улучшение видеороликов, рост просмотров, увеличение подписчиков и повышение видимости бренда в поиске.",
        "inLanguage": "ru-RU",
        "isPartOf": {
            "@type": "WebSite",
            "url": SITE_URL,
            "name": SITE_NAME
        }
    },

    // Услуга YouTube-продвижения
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Продвижение YouTube",
        "name": "Продвижение видео и каналов YouTube",
        "url": `${SITE_URL}${pathPage}`,
        "provider": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL
        },
        "description":
            "Оптимизация YouTube-каналов и роликов: повышение CTR, улучшение метрик, увеличение просмотров, рост подписчиков, попадание в рекомендации и улучшение поисковой видимости бренда.",
        "areaServed": "RU",
        "offers": {
            "@type": "Offer",
            "url": `${SITE_URL}${pathPage}`,
            "availability": "https://schema.org/InStock"
        }
    }
];
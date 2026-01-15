import {SITE_EMAIL, SITE_NAME, SITE_PHONE} from "@constants/constants";
import {SITE_URL} from "@constants/constants";

const PATH_PAGE = '/privacy';
const title = `Политика конфиденциальности и условия использования | ${SITE_NAME}`;
const description = `Официальная политика конфиденциальности, обработки персональных данных и использования контента компании ${SITE_NAME}. Контакты для связи и разъяснений.`;
const keywords = [
    'политика конфиденциальности',
    'обработка персональных данных',
    'пользовательское соглашение',
    'политика cookie',
    `${SITE_NAME} политика`,
    `privacy policy ${SITE_NAME}`,
    `персональные данные ${SITE_NAME}`
];

export const meta_policy_page = {
    title,
    description,
    keywords,
    openGraph: {
        site_name: SITE_NAME,
        title,
        description,
        url: `${SITE_URL}${PATH_PAGE}`,
        locale: "ru_RU",
        type: "website",
    },
    alternates: {
        canonical: `${SITE_URL}${PATH_PAGE}`
    }
};

export const jsonLd_policy = [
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
                "name": "Политика конфиденциальности",
                "item": `${SITE_URL}${PATH_PAGE}`
            }
        ]
    },
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Политика конфиденциальности и условия использования",
        "url": `${SITE_URL}/privacy`,
        "description": `Официальная политика конфиденциальности, обработки персональных данных и пользовательское соглашение компании ${SITE_NAME}.`,
        "publisher": {
            "@type": "Organization",
            "name": SITE_NAME,
            "url": SITE_URL,
            "logo": {
                "@type": "ImageObject",
                "url": `${SITE_URL}/images/logo.png`
            }
        }
    },
    {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": SITE_NAME,
        "url": SITE_URL,
        "email": SITE_EMAIL,
        "contactPoint": [
            {
                "@type": "ContactPoint",
                "telephone": SITE_PHONE,
                "contactType": "customer service",
                "areaServed": "RU",
                "availableLanguage": "Russian"
            }
        ]
    }
];
import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: 'Yandex',
                allow: '/',
                disallow: ['/_next/'],
            },
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/_next/'],
            },
        ],
        sitemap: 'https://valsgroup.ru/sitemap.xml',
        host: 'https://valsgroup.ru',
    };
}

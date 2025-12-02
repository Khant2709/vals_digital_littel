module.exports = {
    siteUrl: 'https://valsdigital.ru/',
    generateRobotsTxt: true,
    sitemapSize: 50000,
    changefreq: 'weekly',
    priority: 1,
    robotsTxtOptions: {
        policies: [
            {
                userAgent: '*',
                allow: '/',
                disallow: [
                    '/api/',
                    '/favicon.ico',
                ],
            },
        ],
        additionalSitemaps: [
            'https://valsdigital.ru/sitemap.xml',
        ],
        host: 'https://valsdigital.ru',
    }
};

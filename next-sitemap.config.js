module.exports = {
    siteUrl: 'https://valsgroup.ru/',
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
            'https://valsgroup.ru/sitemap.xml',
        ],
        host: 'https://valsgroup.ru',
    }
};

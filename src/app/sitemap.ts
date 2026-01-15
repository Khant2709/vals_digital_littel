import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const SITE_URL = 'https://valsgroup.ru';

export default function sitemap(): MetadataRoute.Sitemap {
    const staticPages = [
        '/',
        '/about',
        '/brending-prochnyj-fundament-vashego-biznesa',
        '/contacts',
        '/kontekstnaya-reklama',
        '/kraud-marketing-dlya-kompanii-ili-persony',
        '/polzovatelskoe-soglashenie',
        '/privacy',
        '/prodvizhenie-video-na-youtube',
        '/social-media-marketing',
        '/statya-v-vikipediyu-na-zakaz',
        '/udalenie-negativnoj-informatsii-iz-interneta',
        '/upravlenie-reputatsiej-v-internete',
        '/web-razrabotka',
        '/blog',
        '/blog/dlya-kogo-nuzhna-statya-v-vikipedii',
        '/blog/kak-mozhno-uluchit-korporativnuyu-reputatsiyu',
        '/blog/kak-reputatsiya-pomogla-facebook-v-sboe',
        '/blog/kak-sozdat-statyu-v-vikipedii',
        '/blog/kak-vosstanovit-reputatsiyu-kompanii',
        '/blog/kakie-plyusy-daet-polozhitelnaya-reputatsiya',
        '/blog/kraud-marketing-dlya-prodvizheniya',
        '/blog/samye-effektivnye-instrumenty-upravleniya-reputatsiei',
    ];

    return staticPages.map((path) => ({
        url: `${SITE_URL}${path}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: path === '/' ? 1 : 0.8,
    }));
}

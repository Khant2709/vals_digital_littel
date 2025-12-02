import icon_1 from "@assets/icons/ico1.svg";
import icon_2 from "@assets/icons/ico2.svg";
import icon_3 from "@assets/icons/ico3.svg";
import icon_4 from "@assets/icons/ico4.svg";
import icon_5 from "@assets/icons/ico5.svg";
import icon_6 from "@assets/icons/ico6.svg";
import icon_7 from "@assets/icons/ico7.svg";
import icon_8 from "@assets/icons/ico8.svg";
import icon_9 from "@assets/icons/ico9.svg";
import icon_10 from "@assets/icons/ico10.svg";
import icon_11 from "@assets/icons/ico10.svg";

export interface MokDataServices {
    slug?: string;
    title: string;
    text: string;
    image: string;
}

export const mokDataServices: MokDataServices[] = [
    {
        slug: 'upravlenie-reputatsiej-v-internete',
        title: 'Управление репутацией',
        text: 'Репутационный менеджмент персон, бренда, продуктов, услуг и других объектов на Ваш выбор. Стоимость аудита и дальнейшего исправления репутации зависит от количества и типов объектов исследования.',
        image: icon_1 // placeholder
    },
    {
        slug: 'web-razrabotka',
        title: 'WEB-Разработка',
        text: 'WEB-Разработка включает в себя комплекс работ по созданию современного конверсионного сайта «под ключ», полностью отвечающего современным тенденциям и Вашим бизнес-задачам.',
        image: icon_2 // placeholder
    },
    {
        slug: 'kontekstnaya-reklama',
        title: 'Контекстная реклама',
        text: 'Мы анализируем рынок товаров или услуг и конкурентное окружение, что дает возможность сформировать качественное семантическое ядро для запуска рекламных кампаний в «Яндекс.Директ» и «Google Ads».',
        image: icon_3 // placeholder
    },
    {
        slug: 'social-media-marketing',
        title: 'SMM',
        text: 'Продвижение в социальных сетях выстраивает двустороннюю связь с клиентом, позволяет формировать спрос на товар или услугу и обеспечивает постоянную посещаемость. В среднем, данный вид рекламы окупает себя в 2-10 раз.',
        image: icon_4 // placeholder
    },
    {
        slug: 'brending-prochnyj-fundament-vashego-biznesa',
        title: 'Брендинг',
        text: 'Грамотный маркетинг, креативные решения, а также здравый смысл и логика – наши главные инструменты для формирования успешного бренда. Мы разрабатываем логотипы, брендбуки, фирменный стиль, маркетинг-киты и упаковки.',
        image: icon_5 // placeholder
    },
    {
        slug: 'prodvizhenie-video-na-youtube',
        title: 'Продвижение YouTube',
        text: 'На данный момент YouTube – это полноценная поисковая система и, следовательно, мощный канал для привлечения клиентов. Оптимизация канала позволяет не только попасть в выдачу YouTube, но и в основную поисковую выдачу Google.',
        image: icon_6 // placeholder
    },
    {
        slug: 'kraud-marketing-dlya-kompanii-ili-persony',
        title: 'Крауд-маркетинг',
        text: 'Наши специалисты завязывают общение с целевой аудиторией, чтобы привлечь внимание к продукту и сформировать положительный образ. Согласно исследованиям, большинство России ориентируются на отзывы в интернете.',
        image: icon_7 // placeholder
    },
    {
        slug: 'statya-v-vikipediyu-na-zakaz',
        title: 'Размещение в Википедии',
        text: 'Википедия имеет высокий индекс доверия у поисковых систем. Статья о персоне или компании попадает в результаты поиска и привлекает внимание потенциальных клиентов. Данная услуга подходит для компаний, политиков и творческих личностей.',
        image: icon_8 // placeholder
    },
    {
        slug: 'udalenie-negativnoj-informatsii-iz-interneta',
        title: 'Удаление негатива',
        text: 'Сегодня мнение о бренде или персоне складывается по информации на страницах поисковой выдачи. Мы законно удалим или сместим негатив в поиске, при этом сохраняя тишину в СМИ и конфиденциальность. В среднем процесс занимает 2-30 дней.',
        image: icon_9 // placeholder
    },
    // {
    //     slug: 'prodayushhij-serm',
    //     title: 'Продающий SERM',
    //     text: 'Первые страницы Яндекс и Google являются основными источниками поиска на которых потенциальные клиенты ищут информацию о Вас или о Вашем продукте.',
    //     image: icon_10 // placeholder
    // },
    // {
    //     slug: 'razmeshhenie-otzyvov',
    //     title: 'Размещение отзывов',
    //     text: 'Качественные отзывы повышают продажи и доверие клиентов. Мы помогаем сформировать положительную репутацию на самых популярных отзывах.',
    //     image: icon_11 // placeholder
    // },
];
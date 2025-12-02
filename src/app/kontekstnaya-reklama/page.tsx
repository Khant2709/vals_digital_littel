import React, {Suspense} from 'react';

import HeroContainer from "@components/ui/hero_container/hero_container";
import ContainerCards from "@components/ui/container_cards/container_cards";
import ContainersLightCards from "@components/ui/containers_light_cards/containers_light_cards";
import Feedback from "@components/ui/feedback/feedback";
import PriceDescription from "@components/pages/kontekstnaya-reklama/price_description/price_description";
import InfoContainer from "@components/ui/info_container/info_container";
import ServicesContainer from "@components/ui/services/services_container";

import banner from "@assets/kontekstnaya-reklama/hed4.png";
import img1 from "@assets/kontekstnaya-reklama/img-k1.png"
import img2 from "@assets/kontekstnaya-reklama/img-k2.png"
import img3 from "@assets/kontekstnaya-reklama/img-k3.png"

import {mokDataServices} from "@constants/mok_data_services";
import {jsonLd_kontekstnaya_reklama, meta_kontekstnaya_reklama} from "@meta/meta_kontekstnaya_reklama";
import {list1, list2, stepsList} from "@constants/mok_kontekstnaya-reklama";


export const metadata = meta_kontekstnaya_reklama;

const Page = () => {
    const filtered = mokDataServices.filter((el) => el.slug === 'upravlenie-reputatsiej-v-internete' || el.slug === 'brending-prochnyj-fundament-vashego-biznesa' || el.slug === 'social-media-marketing')

    return (
        <>
                        <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_kontekstnaya_reklama)}}
            />
            <Suspense fallback={null}>
                <main>
                    <HeroContainer title={'Контекстная реклама'} img={banner}>
                        <>
                            <p>
                                Воспользуйся контекстной рекламой для быстрого привлечения трафика с первых дней
                                рекламной кампании с лучшим CTR и стоимостью клика.
                            </p>
                            <p>
                                Мы работаем со всеми форматами контекстной рекламы. В совершенстве владеем рекламой на
                                поиске и в рекламных сетях Яндекса и Google, динамическим и статическим ремаркетингом,
                                инструментами рекламы в соцмедиа, Яндекс.Маркете и Google Shops, технологией Look-Alike.
                            </p>
                        </>
                    </HeroContainer>
                    <InfoContainer title={'Ведение контекстной рекламы'}
                                   img={img1}
                                   alt={'Ведение контекстной рекламы'}
                    >
                        <p>
                            Настройка рекламы в «Яндекс.Директ» и «Google Ads» начинается с глубокого погружения в
                            бизнес-нишу клиента. Мы анализируем рынок товаров или услуг и конкурентное окружение. Это
                            позволяет сформировать качественное семантическое ядро.
                        </p>
                        <p>
                            После запуска кампании настраиваются аналитические инструменты, позволяющие понимать,
                            насколько эффективны объявления в текущий момент. В процессе будет проходить оптимизация и
                            тестирование текстов и настроек, что поможет добиться максимальной результативности.
                        </p>
                        <p>
                            Таким образом, вы сможете дать рекламу на крупнейшей в Рунете платформе, которая охватывает
                            более 60 % всех пользователей.
                        </p>
                    </InfoContainer>
                    <InfoContainer title={'Кому нужна контекстная реклама'}
                                   img={img2}
                                   alt={'Кому нужна контекстная реклама'}
                                   is_reverse={true}
                    >
                        <p>
                            Если товары или услуги компании востребованы в России и странах СНГ, то ей точно стоит
                            подключить этот инструмент к стратегии продвижения.
                        </p>
                        <p>
                            Размещение рекламы в «Яндексе» и «Гугле» особенно подходит для бизнеса, который хорошо
                            понимает потребности своих потенциальных клиентов.
                        </p>
                        <p>
                            Также это эффективный инструмент для продвижения новых продуктов, которые ещё неизвестны
                            широкой аудитории.
                        </p>
                    </InfoContainer>
                    <InfoContainer title={'Приведем на сайт потенциальных клиентов'}
                                   img={img3}
                                   alt={'Приведем на сайт потенциальных клиентов'}
                    >
                        <p>
                            Сегодня контекстная реклама продолжает оставаться одним из лучших инструментов для
                            привлечения конверсионного трафика.
                        </p>
                        <p>
                            Широкий набор настроек и профессионализм специалистов VALS.digital — эта комбинация
                            позволяет направлять на сайт стабильный поток пользователей, заинтересованных в предложениях
                            бизнеса.
                        </p>
                    </InfoContainer>
                    <ContainerCards title={'Принципиальные основы сотрудничества'} list={list1}/>
                    <ContainersLightCards title={'Какие работы проводятся'} list={stepsList}/>
                    <ContainerCards title={'Преимущества сотрудничества'} list={list2}/>
                    <PriceDescription/>
                    <ServicesContainer services={filtered} title={'С данной услугой часто смотрят'} hasBtn={true}/>
                    <Feedback title={'Еще не знаете, стоит ли заказывать контекстную рекламу?'}/>
                </main>
            </Suspense>
        </>
    );
};

export default Page;
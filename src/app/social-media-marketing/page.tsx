import React, {Suspense} from 'react';

import Feedback from "@components/ui/feedback/feedback";
import ServicesContainer from "@components/ui/services/services_container";
import banner from "@assets/social-media-marketing/hed5.png";
import HeroContainer from "@components/ui/hero_container/hero_container";
import ContainerCards from "@components/ui/container_cards/container_cards";
import ContainersLightCards from "@components/ui/containers_light_cards/containers_light_cards";
import SectionWithImg from "@components/pages/social-media-marketing/section_with_img/section_with_img";
import Content from "@components/pages/social-media-marketing/content/content";

import {mokDataServices} from "@constants/mok_data_services";
import {list, list1, list2} from "@constants/mok_social-media-marketing";
import {jsonLd_social, meta_social} from "@meta/meta_social";


export const metadata = meta_social;

const Page: React.FC = () => {
    const filtered = mokDataServices.filter((el) => el.slug === 'upravlenie-reputatsiej-v-internete' || el.slug === 'web-razrabotka' || el.slug === 'statya-v-vikipediyu-na-zakaz')

    return (
        <>
                        <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_social)}}
            />
            <Suspense fallback={null}>
                <main>
                    <HeroContainer title={'Social Media Marketing'} img={banner}>
                        <>
                            <p>
                                Скоро здесь будут все, и конкуренция станет слишком высокой. Для успешного старта
                                осталось не так много времени. Вопрос лишь в том, успеете ли Вы вовремя понять это и
                                увеличить продажи с помощью нового инструмента? Задачи по увеличению числа целевых
                                подписчиков, конверсии их в покупателей и повышению уровня продаж должны решать
                                профессионалы своего дела.
                            </p>
                            <p>
                                Увеличьте прибыль Вашего бизнеса с командой профессионалов уже в этом месяце!
                            </p>
                            <p>
                                Закажите продвижение в Instagram от лучшей команды России прямо сейчас.
                            </p>
                        </>
                    </HeroContainer>
                    <ContainerCards title={'Что может дать продвижение в социальных сетях Вашему бизнесу?'}
                                    list={list1}/>
                    <ContainerCards title={'Почему продвижение жизненно необходимо Вашему бизнесу?'} list={list2}/>
                    <SectionWithImg/>
                    <ContainersLightCards title={'Действия, которые гарантированно приведут к результату:'}
                                          list={list}/>
                    <Content/>
                    <ServicesContainer services={filtered} title={'С данной услугой часто смотрят'} hasBtn={true}/>
                    <Feedback title={'Остались еще вопросы?'}/>
                </main>
            </Suspense>
        </>
    );
};

export default Page;
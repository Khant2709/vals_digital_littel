import React, {Suspense} from 'react';

import HeroContainer from "@components/ui/hero_container/hero_container";
import ServicesContainer from "@components/ui/services/services_container";
import Feedback from "@components/ui/feedback/feedback";
import ContainerCards from "@components/ui/container_cards/container_cards";
import StageTimeline from "@components/ui/StageTimeline/StageTimeline";
import InfoContainer from "@components/ui/info_container/info_container";
import SectionWithImg from "@components/pages/kraud-marketing/section_with_img";
import Content from "@components/pages/kraud-marketing/content";

import {mokDataServices} from "@constants/mok_data_services";
import {list2, list3, list4, list5, list6} from "@constants/mok_kraud-marketing";
import {jsonLd_kraud_marketing, meta_kraud_marketing} from "@meta/meta_kraud_marketing";

import img1 from "@assets/images_container/img6.png";
import banner from "@assets/hero_images/hed13.png";


export const metadata = meta_kraud_marketing;

const Page: React.FC = () => {
    const filtered = mokDataServices.filter((el) =>
        el.slug === 'upravlenie-reputatsiej-v-internete' || el.slug === 'web-razrabotka' || el.slug === 'statya-v-vikipediyu-na-zakaz')

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_kraud_marketing)}}
            />
            <Suspense fallback={null}>
                <main>
                    <HeroContainer title={'Крауд-маркетинг для компании или персоны'} img={banner}>
                        <>
                            <p>
                                Крауд-маркетинг — это размещение интересных комментариев с рекомендацией компании или
                                услуг в социальных сетях, на тематических форумах блогах, опросниках и сервисах ответов.
                                Наши специалисты завязывают общение с целевой аудиторией, чтобы привлечь внимание к
                                продукту и сформировать положительный образ компании или персоны.
                            </p>
                        </>
                    </HeroContainer>
                    <InfoContainer img={img1}
                                   alt={'Работа процесс'}
                    >
                        <p>
                            Проще говоря: найдем, на каких сайтах могут быть ваши потенциальные клиенты, будем общаться
                            с ними – писать отзывы, давать рекомендации, работать с негативом.
                        </p>
                        <p>
                            В общем, сделаем все, чтобы о вас узнали и стали вашими клиентами.
                        </p>
                    </InfoContainer>
                    <Content/>
                    <StageTimeline title={'Как мы работаем?'}
                                   list={[
                                       'Находим в интернете подходящие под вашу тематику обсуждение или статью, где будет нужная целевая аудитория. Или создаем свою ветку диалога.',
                                       'Готовим уникальные комментарии, мнения о бренде, персоне или услуге от разных интернет-пользователей и размещаем на специализированных площадках.',
                                       'Инициируем общение с целевой аудиторией, а также удаляем негатив.',
                                   ]}
                    />
                    <ContainerCards title={'Мониторинг'} list={list2}/>
                    <ContainerCards title={'Реагирование'} list={list3}/>
                    <ContainerCards title={'Отзывы'} list={list4}/>
                    <SectionWithImg/>
                    <ContainerCards title={'Дискуссионные ветки'} list={list5}/>
                    <ContainerCards title={'Наши преимущества'} list={list6}/>
                    <ServicesContainer services={filtered} title={'С данной услугой часто смотрят'} hasBtn={true}/>
                    <Feedback title={'Остались вопросы?'} params={'89'}/>
                </main>
            </Suspense>
        </>
    );
};

export default Page;
import React, {Suspense} from 'react';

import Feedback from "@components/ui/feedback/feedback";
import ServicesContainer from "@components/ui/services/services_container";
import ContainerCards from "@components/ui/container_cards/container_cards";
import StageTimeline from "@components/ui/StageTimeline/StageTimeline";
import TextContainer from "@components/pages/web-razrabotka/text_container";
import HeroContainer from "@components/ui/hero_container/hero_container";
import ContainersLightCards from "@components/ui/containers_light_cards/containers_light_cards";

import {jsonLd_web_razrab, meta_web_razrab} from "@meta/meta_web_razrab";
import {list1, list2, siteTypes, timeStepList} from "@constants/mok_web-razrabotka";
import {mokDataServices} from "@constants/mok_data_services";

import banner from '@assets/web-razrabotka/hed3.png';


export const metadata = meta_web_razrab;

const Page: React.FC = () => {
    const filtered = mokDataServices.filter((el) => el.slug === 'upravlenie-reputatsiej-v-internete' || el.slug === 'brending-prochnyj-fundament-vashego-biznesa' || el.slug === 'social-media-marketing')

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_web_razrab)}}
            />
            <Suspense fallback={null}>
                <main>
                    <HeroContainer title={'WEB-Разработка'} img={banner}>
                        <>
                            <p>
                                С каждым годом количество интернет-пользователей продолжает расти стремительными
                                темпами. Все больше людей ищут интересующую их информацию и совершают покупки в
                                интернете. Все это делает web-канал мощнейшим инструментом для развития и продвижения
                                Вашего бизнеса. Очевидно, для того, чтобы воспользоваться всеми преимуществами
                                интернет-маркетинга, нужно иметь собственный сайт.
                            </p>
                            <p>
                                Сайт для бизнеса уже давно не является чем-то дополнительным или просто имиджевым. В
                                современных реалиях сайт — это необходимость, ключевой пункт в стратегии развития, к
                                разработке которого надо подходить профессионально.
                            </p>
                        </>
                    </HeroContainer>
                    <TextContainer/>
                    <ContainerCards title={'Ключевые решаемые задачи'} list={list1}/>
                    <ContainerCards title={'Ключевые решаемые задачи'} list={list2}/>
                    <ContainersLightCards title={'Сайты бывают'} list={siteTypes}/>
                    <StageTimeline title={'7 этапов успешной разработки сайтов'} list={timeStepList}/>
                    <ServicesContainer services={filtered} title={'С данной услугой часто смотрят'} hasBtn={true}/>
                    <Feedback title={'Остались вопросы?'}/>
                </main>
            </Suspense>
        </>
    );
};

export default Page;
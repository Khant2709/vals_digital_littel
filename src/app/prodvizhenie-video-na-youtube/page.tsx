import React, {Suspense} from 'react';

import ServicesContainer from "@components/ui/services/services_container";
import Feedback from "@components/ui/feedback/feedback";
import HeroContainer from "@components/ui/hero_container/hero_container";
import Content from "@components/pages/prodvizhenie-video-na-youtube/content";
import FirstSection from "@components/pages/prodvizhenie-video-na-youtube/first_section/first_section";
import SecondContent from "@components/pages/prodvizhenie-video-na-youtube/second_content/second_content";

import {mokDataServices} from "@constants/mok_data_services";
import {jsonLd_prodvizhenie_video, meta_prodvizhenie_video} from "@meta/meta_prodvizhenie_video";

import banner from "@assets/prodvizhenie-video-na-youtube/hed12.png";



export const metadata = meta_prodvizhenie_video;

const Page: React.FC = () => {
    const filtered = mokDataServices.filter((el) =>
        el.slug === 'upravlenie-reputatsiej-v-internete' || el.slug === 'razmeshhenie-otzyvov' || el.slug === 'statya-v-vikipediyu-na-zakaz')

    return (
        <>
                        <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_prodvizhenie_video)}}
            />
            <Suspense fallback={null}>
                <main>
                    <HeroContainer title={'Продвижение видео на YouTube'} img={banner}>
                        <>
                            <p>
                                YouTube — идеальная площадка для привлечения новой аудитории и повышения узнаваемости
                                бренда.
                            </p>
                            <p>
                                Более 80% интернет-пользователей в России ежедневно смотрят онлайн-видео и готовы узнать
                                о Вашей компании!
                            </p>
                            <p>
                                Youtube может стать мощным каналом привлечения новых клиентов. Youtube – это не только
                                видеохостинг, но и полноценная поисковая система, которая занимает 2-е место по объему
                                трафика в мире. Всё больше интернет-пользователей предпочитает усваивать информацию
                                через видео.
                            </p>
                        </>
                    </HeroContainer>
                    <FirstSection/>
                    <Content/>
                    <SecondContent/>
                    <ServicesContainer services={filtered} title={'С данной услугой часто смотрят'} hasBtn={true}/>
                    <Feedback title={'Остались вопросы?'}/>
                </main>
            </Suspense>
        </>
    );
};

export default Page;
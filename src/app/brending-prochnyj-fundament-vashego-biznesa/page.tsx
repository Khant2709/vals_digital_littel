import React, {Suspense} from 'react';

import HeroContainer from "@components/ui/hero_container/hero_container";
import ServicesContainer from "@components/ui/services/services_container";
import Content from "@components/pages/brending-prochnyj-fundament-vashego-biznesa/content";
import Feedback from "@components/ui/feedback/feedback";

import {listService} from "@constants/mok_brending-prochnyj-fundament-vashego-biznesa";
import {jsonLd_brending, meta_brending} from "@meta/meta_brending";

import banner from "@assets/hero_images/hed6.png";


export const metadata = meta_brending;

const Page = () => {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_brending)}}
            />
            <Suspense fallback={null}>
                <main>
                    <HeroContainer title={'Брендинг – прочный фундамент вашего бизнеса'} img={banner}>
                        <>
                            <p>
                                Хотите, чтобы Ваш товар выделялся из массы безымянных и малоизвестных торговых марок? Мы
                                знаем, как это сделать. Вместе с Вами мы выстроим стратегию развития Вашей торговой
                                марки от А до Я и превратим ее в узнаваемый и популярный бренд.
                            </p>
                            <p>
                                Что нам нужно для создания бренда?<br/>
                                Ваше желание заявить о себе. Мы должны знать, чем занимается Ваша компания и какие цели
                                Вы перед собой ставите. Мы стремимся глубоко изучить Ваш бизнес, ведь поверхностные
                                решения – не наш профиль.
                            </p>
                        </>
                    </HeroContainer>
                    <Content/>
                    <ServicesContainer services={listService} title={'Продукты, которые мы создаем'}/>
                    <Feedback title={'Вы еще думаете?'}/>
                </main>
            </Suspense>
        </>
    );
};

export default Page;
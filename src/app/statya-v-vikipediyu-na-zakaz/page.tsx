import React, {Suspense} from 'react';

import HeroContainerForm from "@components/ui/hero_container_form/hero_container_form";
import Feedback from "@components/ui/feedback/feedback";
import ServicesContainer from "@components/ui/services/services_container";
import FeedbackBanner from "@components/ui/feedback_banner/feedback_banner";
import ContainerCards from "@components/ui/container_cards/container_cards";
import ContainersLightCards from "@components/ui/containers_light_cards/containers_light_cards";
import StageTimeline from "@components/ui/StageTimeline/StageTimeline";
import MiniBanner from "@components/ui/mini_banner/mini_banner";
import Content from "@components/pages/statya-v-vikipediyu-na-zakaz/content";
import ServicePrice from "@components/pages/statya-v-vikipediyu-na-zakaz/service_price/service_price";

import styles from '@styles/general.module.scss'

import {mokDataServices} from "@constants/mok_data_services";
import {list, list2, list3, steps, timeStepList} from "@constants/mok_statya-v-vikipediyu-na-zakaz";
import {jsonLd_statya_v_vikipediyu, meta_statya_v_vikipediyu} from "@meta/meta_statya_v_vikipediyu";


export const metadata = meta_statya_v_vikipediyu;

const Page: React.FC = () => {
    const filtered = mokDataServices.filter((el) => el.slug === 'statya-v-vikipediyu-na-zakaz' || el.slug === 'udalenie-negativnoj-informatsii-iz-interneta' || el.slug === 'upravlenie-reputatsiej-v-internete')

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_statya_v_vikipediyu)}}
            />
            <Suspense fallback={null}>
                <main>
                    <HeroContainerForm title={'Статья в Википедии о вашей компании через месяц!'} params={'45'}>
                        <ul>
                            <li>Гарантия не-удаления*.</li>
                            <li>Лёгкая верификация (получение галочки в соцсетях) после публикации статьи.</li>
                            <li>Оплата только за результат.</li>
                        </ul>
                    </HeroContainerForm>
                    <Content/>
                    <FeedbackBanner title={'Узнай свои шансы размещения в Википедии прямо сейчас'} params={'45'}/>
                    <ContainerCards title={'Почему именно мы?'} list={list}/>
                    <MiniBanner
                        text={'Мы проработаем все возможные варианты вашего размещения в Википедии еще до подписания договора. И возьмемся за работу только при четком понимании, что справимся с задачей.'}
                        buttonText={'Узнать возможность размещения в Википедии'}
                    />
                    <StageTimeline title={'Как мы работаем?'} list={timeStepList}/>
                    <ServicesContainer services={list3} title={'Кому нужна Википедия?'}/>
                    <MiniBanner
                        text={'Наши профессиональные редакторы напишут и разместят статью в Википедии, которая соответствует требованиям и Вашим пожеланиям.'}
                        buttonText={'Заказать статью'}
                    />
                    <ContainersLightCards title={'Как мы работаем?'} list={steps}/>
                    <ContainerCards title={'Какой будет статья:'} list={list2}/>
                    <ServicePrice/>
                    <p className={styles.text_in_page}>
                        В большинстве случаев мы отказываем нашим клиентам по причине не соответствия критериям
                        Wiki-сообщества. Поэтому перед началом работ мы проводим аудит, результатом которого является
                        оценка значимости.
                    </p>
                    <p className={styles.text_in_page}>
                        Мы заключаем договор только если понимаем, что <br/> сможем разместить статью в Википедии.
                    </p>
                    <ServicesContainer services={filtered} title={'С данной услугой часто смотрят'} hasBtn={true}/>
                    <Feedback title={'Остались вопросы?'}  params={'45'}/>
                </main>
            </Suspense>
        </>
    );
};

export default Page;
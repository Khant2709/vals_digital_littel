import React from "react";
import Script from 'next/script';

import ServicesContainer from "@components/ui/services/services_container";
import Feedback from "@components/ui/feedback/feedback";
import HeroContainerForm from "@components/ui/hero_container_form/hero_container_form";
import Faq from "@components/ui/faq/faq";
import ContainerCards from "@components/ui/container_cards/container_cards";
import StageTimeline from "@components/ui/StageTimeline/StageTimeline";
import FeedbackBanner from "@components/ui/feedback_banner/feedback_banner";

import {mokDataServices} from "@constants/mok_data_services";
import {faqList, list, timeStepList} from "@constants/mok_udalenie-negativnoj-informatsii-iz-interneta";
import {jsonLd_udalenie_negat, meta_udalenie_negat} from "@meta/meta_udalenie_negativ";


export const metadata = meta_udalenie_negat;

const Page: React.FC = () => {
    const filtered = mokDataServices.filter((el) => el.slug === 'statya-v-vikipediyu-na-zakaz' || el.slug === 'brending-prochnyj-fundament-vashego-biznesa' || el.slug === 'kontekstnaya-reklama')

    return (
        <>
            <Script
                id="jsonld-home"
                type="application/ld+json"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd_udalenie_negat),
                }}
            />
            <main>
                <HeroContainerForm title={'Получите бесплатную консультацию по удалению негатива из интернета!'}
                                   params={'49'}>
                    <p>Удалим новости, статьи и даже целые сайты*!</p>
                    <ul>
                        <li>Законно</li>
                        <li>Сроки — от 2х дней</li>
                        <li>Удаление от 5000 тыс. рублей</li>
                        <li>С гарантией результата</li>
                        <li>Всё под строгим NDA</li>
                    </ul>
                </HeroContainerForm>
                <ContainerCards title={'Что мы делаем?'} list={list}/>
                <StageTimeline title={'Как мы работаем?'} list={timeStepList}/>
                <FeedbackBanner title={'Узнайте точный ответ о вашей ситуации в кротчайший срок'} params={'49'}/>
                <Faq list={faqList} title={'Где формируется репутация в интернете?'}/>
                <ServicesContainer services={filtered} title={'С данной услугой часто смотрят'} hasBtn={true}/>
                <Feedback title={'Остались вопросы?'} params={'49'}/>
            </main>
        </>
    );
};

export default Page;
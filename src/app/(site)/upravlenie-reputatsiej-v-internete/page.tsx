import React from "react";
import Script from 'next/script';

import Feedback from "@components/ui/feedback/feedback";
import ContainerCards from "@components/ui/container_cards/container_cards";
import ServicesContainer from "@components/ui/services/services_container";
import Content from "@components/pages/upravlenie-reputatsiej-v-internete/content/contant";
import ContainersCards from "@components/pages/upravlenie-reputatsiej-v-internete/containers_cards/containers_cards";
import HeroContainerForm from "@components/ui/hero_container_form/hero_container_form";

import {jsonLd_upravlenie_reput, meta_upravlenie_reput} from "@meta/meta_upravlenie_reput";
import {mokDataServices} from "@constants/mok_data_services";
import {list1, list2} from "@constants/mok_upravlenie-reputatsiej-v-internete";


export const metadata = meta_upravlenie_reput;

const Page: React.FC = () => {
    const filtered = mokDataServices.filter((el) => el.slug === 'statya-v-vikipediyu-na-zakaz' || el.slug === 'brending-prochnyj-fundament-vashego-biznesa' || el.slug === 'kontekstnaya-reklama')

    return (
        <>
            <Script
                id="jsonld-home"
                type="application/ld+json"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd_upravlenie_reput),
                }}
            />
            <main>
                <HeroContainerForm title={'Получите бесплатный аудит репутации за один день!'} params={'51'}>
                    <ul>
                        <li>Сформируем нужное впечатление о вашей компании или персоне</li>
                        <li>Отработаем негатив</li>
                        <li>Разместим статьи в СМИ</li>
                        <li>Отработаем негатив на отзовиках и гео-сервисах</li>
                        <li>Разместим в Википедии</li>
                    </ul>
                </HeroContainerForm>
                <ContainerCards title={'Какие ваши проблемы мы решим'} list={list1}/>
                <ContainersCards/>
                <Content/>
                <ContainerCards title={'Стоимость и сроки реализации'} list={list2}/>
                <ServicesContainer services={filtered} title={'С данной услугой часто смотрят'} hasBtn={true}/>
                <Feedback title={'Закажите бесплатный аудит вашей репутации в интернете'} params={'51'}/>
            </main>
        </>
    );
};

export default Page;
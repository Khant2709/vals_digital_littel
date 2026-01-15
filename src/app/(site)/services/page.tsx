import React from "react";
import Script from 'next/script';

import HeroContainerForm from "@components/ui/hero_container_form/hero_container_form";
import ServicesContainer from "@components/ui/services/services_container";
import Feedback from "@components/ui/feedback/feedback";

import {mokDataServices} from "@constants/mok_data_services";
import {listService} from "@constants/mok_brending-prochnyj-fundament-vashego-biznesa";
import {jsonLd_services, meta_services} from "@meta/meta_services";


export const metadata = meta_services;

const Page = () => {
    return (
        <>
            <Script
                id="jsonld-home"
                type="application/ld+json"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd_services),
                }}
            />
            <main>
                <HeroContainerForm title={'Все услуги компании Vals Digital'}>
                    <ul>
                        <li>Сформируем нужное впечатление о вашей компании или персоне</li>
                        <li>Отработаем негатив и защитим вашу репутацию</li>
                        <li>Разместим статьи в авторитетных СМИ</li>
                        <li>Обработаем негатив на отзывах и геосервисах</li>
                        <li>Создадим и улучшим страницы в Википедии</li>
                    </ul>
                </HeroContainerForm>
                <ServicesContainer services={[...mokDataServices, ...listService]}
                                   title={'Услуги, которые мы предоставляем: '}
                                   hasBtn={true}
                />
                <Feedback title={'Закажите бесплатный аудит'}/>
            </main>
        </>
    );
};

export default Page;
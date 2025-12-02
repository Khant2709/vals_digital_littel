import {Suspense} from "react";

import Hero from "@components/pages/home/hero/hero";
import Introduction from "@components/pages/home/introduction/introduction";
import About from "@components/pages/home/about/about";
import ServicesContainer from "@components/ui/services/services_container";
import Blog from "@components/pages/home/blog/blog";
import Partners from "@components/pages/home/partners/partners";
import Feedback from "@components/ui/feedback/feedback";

import {jsonLd_home_page, meta_home_page} from "@meta/meta_home";
import {mokDataServices} from "@constants/mok_data_services";
import {mokDataBlogs} from "@constants/mok_data_blogs";


export const metadata = meta_home_page;

export default function Home() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_home_page)}}
            />
            <Suspense fallback={null}>
                <main>
                    <Hero/>
                    <Introduction/>
                    <About/>
                    <ServicesContainer services={mokDataServices} title={'Наши услуги'} hasBtn={true}/>
                    <Blog blogs={mokDataBlogs.slice(0, 6)}/>
                    <Partners/>
                    <Feedback title={'Вы еще думаете?'}/>
                </main>
            </Suspense>
        </>
    );
}

import React, {Suspense} from 'react';
import FirstSection from "@components/pages/about/first_section/first_section";
import SecondSection from "@components/pages/about/second_section/second_section";
import ThirdSection from "@components/pages/about/third_section/third_section";
import {jsonLd_about, meta_about} from "@meta/meta_about";

export const metadata = meta_about;

const AboutPage: React.FC = () => {
    return (
        <>
                        <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_about)}}
            />
            <Suspense fallback={null}>
                <main>
                    <FirstSection/>
                    <SecondSection/>
                    <ThirdSection/>
                </main>
            </Suspense>
        </>
    );
};

export default AboutPage;
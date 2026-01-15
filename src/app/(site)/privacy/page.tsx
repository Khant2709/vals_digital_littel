import React from 'react';
import Script from 'next/script';

import PrivacyPageIntro from "./PrivacyPageIntro";
import PersonalDataPolicy from "./PersonalDataPolicy";
import PersonalDataConsent from "./PersonalDataConsent";
import PrivacyPolicy from "./PrivacyPolicy";
import CookiePolicy from "./CookiePolicy";
import UserAgreement from "./UserAgreement";
import PrivacyPageLast from "./PrivacyPageLast";
import {jsonLd_policy, meta_policy_page} from "@meta/meta_privacy";

import styles from '@styles/general.module.scss';


export const metadata = meta_policy_page;

const Page: React.FC = () => {
    return (
        <>
            <Script
                id="jsonld-home"
                type="application/ld+json"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd_policy),
                }}
            />
            <main className={styles.window_privacy}>
                <PrivacyPageIntro/>
                <PersonalDataPolicy/>
                <PersonalDataConsent/>
                <PrivacyPolicy/>
                <CookiePolicy/>
                <UserAgreement/>
                <PrivacyPageLast/>
            </main>
        </>
    );
};

export default Page;
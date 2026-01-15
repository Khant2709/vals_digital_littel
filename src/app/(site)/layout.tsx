import React from "react";
import Script from "next/script";

import Header from "@components/layout/header/header";
import Footer from "@components/layout/footer/footer";
import ModalProvider from "@components/modal/modal_provider";
import {ModalProviderContext} from "@utils/useModalContext";
import {jsonLD_layout, metaData_layout} from "@meta/meta_layout";


export const metadata = metaData_layout

export default function SiteLayout({children}: Readonly<{ children: React.ReactNode; }>) {
    return (
        <>
            <Script
                id="jsonld-layout"
                type="application/ld+json"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLD_layout)}}
            />
            {/* Яндекс.Метрика*/}
            <Script strategy="afterInteractive" src="https://mc.yandex.ru/metrika/tag.js"/>
            <Script
                id="yandex-metrika"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
                  (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=105592227', 'ym');

    ym(105592227, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", accurateTrackBounce:true, trackLinks:true});
                `,
                }}
            />
            <noscript>
                <div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://mc.yandex.ru/watch/105592227" style={{position: "absolute", left: "-9999px"}} alt=""/>
                </div>
            </noscript>

            <ModalProviderContext>
                <ModalProvider/>
                <Header/>
                {children}
                <Footer/>
            </ModalProviderContext>
        </>
    );
}

import React, {Suspense} from "react";
import "@styles/globals.css";
import Header from "@components/layout/header/header";
import Footer from "@components/layout/footer/footer";
import {jsonLD_layout, metaData_layout} from "@meta/meta_layout";
import ModalProvider from "@components/modal/modal_provider";
import {ModalProviderContext} from "@utils/useModalContext";
import Script from "next/script";


export const metadata = metaData_layout

export default function RootLayout({children}: Readonly<{ children: React.ReactNode; }>) {
    return (
        <html lang="ru">
        <head>
            <meta charSet="UTF-8"/>
            <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLD_layout)}}
            />
        </head>
        <body>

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
            <Suspense fallback={null}>
                <Header/>
            </Suspense>
            {children}
            <Suspense fallback={null}>
                <Footer/>
            </Suspense>
        </ModalProviderContext>
        </body>
        </html>
    );
}

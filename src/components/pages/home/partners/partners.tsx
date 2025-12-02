import React from 'react';
import Image from "next/image";
import styles from './partners.module.scss';

import k1 from "@assets/partners/k1.png";
import k2 from "@assets/partners/k2.png";
import k3 from "@assets/partners/k3.png";
import k4 from "@assets/partners/k4.png";
import k5 from "@assets/partners/k5.png";
import k6 from "@assets/partners/k6.png";
import k7 from "@assets/partners/k7.png";
import k8 from "@assets/partners/k8.png";
import k9 from "@assets/partners/k9.png";
import k10 from "@assets/partners/k10.png";

const partners = [
    {image: k1, alt: 'логотип борк'},
    {image: k2, alt: 'логотип мерседес'},
    {image: k3, alt: 'логотип спорт мастер'},
    {image: k4, alt: 'логотип мираторг'},
    {image: k5, alt: 'логотип медиа марк'},
    {image: k6, alt: 'логотип газпром'},
    {image: k7, alt: 'логотип аскона'},
    {image: k8, alt: 'логотип слобода'},
    {image: k9, alt: 'логотип мелвита'},
    {image: k10, alt: 'логотип согласие'},
]

const Partners: React.FC = () => {
    return (
        <section className={styles.section}>
            <h2>Нам доверяют</h2>
            <div className={styles.inner}>
                {partners.map((item, i) => (
                    <Image src={item.image} alt={item.alt} key={i}/>
                ))}
            </div>
        </section>
    );
};

export default Partners;
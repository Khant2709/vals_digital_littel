import React from 'react';
import Image from "next/image";
import {mokDataAbout} from "@constants/mok_data_about";
import styles from './third_section.module.scss'


const ThirdSection: React.FC = () => {
    return (
        <section className={styles.section}>
            <h2 className={styles.title}>Характеристика сегментов</h2>
            <div className={styles.grid}>
                {mokDataAbout.map((item, i) => (
                    <div key={i} className={styles.card}>
                        <div className={styles.card_header}>
                            <Image src={item.icon} alt={item.title}/>
                            <h3>{item.title}</h3>
                        </div>
                        <p className={styles.description}>{item.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ThirdSection;
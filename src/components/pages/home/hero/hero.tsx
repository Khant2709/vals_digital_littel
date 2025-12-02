import React from 'react';
import Image from "next/image";

import styles from './hero.module.scss';

import hedImg from '@assets/hed1.png';
import wave from '@assets/bg1.png';


const Hero: React.FC = () => {
    return (
        <section className={styles.section}>
            <Image src={wave} alt={'test'} className={styles.wave}/>
            <div className={styles.inner}>
                <div className={styles.content}>
                    <h1>Управление репутацией - мы увеличим вашу прибыль</h1>
                    <h2>
                        Аналитика больших данных <br/>
                        Формирование идеального имиджа
                    </h2>
                </div>
                <Image src={hedImg} alt={'image'} className={styles.image}/>
            </div>
        </section>
    );
};

export default Hero;
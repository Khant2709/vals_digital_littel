import React from 'react';
import styles from './introduction.module.scss';
import AnimatedCircle from "@components/pages/home/introduction/animatedCircle";
import waveImg from '@assets/bg2.jpg';
import Image from "next/image";


const data = [
    {
        id: 1,
        percent: 88,
        title: 'Оценивают',
        text: 'Потребители оценивают качество товаров и услуг на основании мнений друзей и отзывов из интернета. В ряде случаев они диаметрально противоположно влияют на решение о покупке.'
    },
    {
        id: 2,
        percent: 77,
        title: 'Принимают решение',
        text: 'Потенциальные клиенты воспринимают мнения в интернете как персональные рекомендации. Отзывы — это новое сарафанное радио, доверие к которому всегда остается на высоком уровне.'
    },
    {
        id: 3,
        percent: 67,
        title: 'Делятся',
        text: 'Люди делятся прочитанным с друзьями. Те, в свою очередь, со своими друзьями, выстраивая таким образом цепь, формирующую мнение о товаре, услуге или персоне.'
    },
]

const Introduction: React.FC = () => {
    return (
        <section className={styles.section}>
            <div className={styles.inner}>
                <h2>Управление репутацией в интернете</h2>
                <p className={styles.text}>
                    Имидж и репутация подвластны воздействию, если с ними работать на профессиональном уровне: влиять
                    посредством инструментов SERM, мониторинга и своевременного реагирования.
                </p>
                <div className={styles.grid}>
                    {data.map((item) => (
                        <AnimatedCircle
                            key={item.id}
                            percent={item.percent}
                            title={item.title}
                            text={item.text}
                        />
                    ))}
                </div>
            </div>
            <Image src={waveImg} alt={'Декоративное изображение волны'} className={styles.wave}/>
        </section>
    );
};

export default Introduction;
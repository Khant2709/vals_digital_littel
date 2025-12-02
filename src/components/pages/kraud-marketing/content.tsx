import React from 'react';
import {dataCircle, list1} from "@constants/mok_kraud-marketing";
import ContainerCards from "@components/ui/container_cards/container_cards";
import styles from './content.module.scss';
import AnimatedCircle from "@components/pages/home/introduction/animatedCircle";


const Content: React.FC = () => {
    return (
        <section className={styles.section}>
            <h2>Какие преимущества дает крауд-маркетинг?</h2>
            <ContainerCards list={list1}/>
            <p className={styles.text}>
                Исследования 2020 года показывают, что подавляющее большинство Россиян при выборе товаров и услуг
                ориентируются на отзывы в Сети. Причем людям важна реакция компаний на публичные претензии клиентов.
            </p>
            <div className={styles.grid}>
                {dataCircle.map((item) => (
                    <AnimatedCircle
                        key={item.id}
                        percent={item.percent}
                        text={item.text}
                    />
                ))}
            </div>
        </section>
    );
};

export default Content;
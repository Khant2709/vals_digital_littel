import React from 'react';
import Image from "next/image";
import styles from './containers_cards.module.scss';
import icon1 from '@assets/upravlenie-reputatsiej-v-internete/ico21.svg';
import icon2 from '@assets/upravlenie-reputatsiej-v-internete/ico22.svg';
import icon3 from '@assets/upravlenie-reputatsiej-v-internete/ico23.svg';


const ContainersCards:React.FC = () => {
    return (
        <section className={styles.section}>
            <h2 className={styles.title}>Что мы сделаем:</h2>
            <div className={styles.grid}>
                <div className={styles.card}>
                    <Image src={icon1} alt={'Создадим позитивное инфополе'}/>
                    <h3>Создадим позитивное инфополе</h3>
                    <ul>
                        <li>Разместим статьи в СМИ</li>
                        <li>Опубликуем информацию в Википедии</li>
                        <li>Продвинем в профильных сообществах</li>
                    </ul>
                </div>
                <div className={styles.card}>
                    <Image src={icon2} alt={'Отработаем негативные отзывы'}/>
                    <h3>Отработаем негативные отзывы</h3>
                    <ul>
                        <li>Отработаем имеющийся негатив</li>
                        <li>Обжалуем недобросовестные отзывы</li>
                        <li>Наладим схему работы с будущими отзывами</li>
                    </ul>
                </div>
                <div className={styles.card}>
                    <Image src={icon3} alt={'Очистим поисковую выдачу'}/>
                    <h3>Очистим поисковую выдачу</h3>
                    <ul>
                        <li>Отработаем и невилируем</li>
                        <li>негатив о вас и вашей компании</li>
                        <li>из ТОП-20 Яндекс и Гугл</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default ContainersCards;
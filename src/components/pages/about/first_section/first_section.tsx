import React from 'react';
import Image from "next/image";
import styles from './first_section.module.scss';
import img from "@assets/page-about.png";
import wave from "@assets/bg2.jpg";


const FirstSection:React.FC = () => {
    return (
        <section className={styles.section}>
            <Image src={wave} alt={'Декоративное изображение волны'} className={styles.wave}/>
            <div className={styles.inner}>
                <h1 className={styles.title}>О компании</h1>
                <div className={styles.main_container}>
                    <div className={styles.content}>
                        <p>
                            <strong>VALS.digital </strong> — маркетинговое агентство, специализирующееся на управлении
                            репутацией и
                            создании цифрового имиджа. Компания внедряет новые цифровые методы репутационного
                            менеджмента онлайн в России и странах ближнего зарубежья. Компания открылась в 2017 году, и
                            наши специалисты за это время уже успели поработать над многими масштабными проектами — от
                            предвыборных кампаний региональных политиков до создания с нуля репутации IT-стартапов.
                        </p>
                        <p>
                            Наша специализация — SERM и Управление репутацией. Мы предоставляем комплексное обслуживание
                            по всем направлениям в этой сфере:
                        </p>
                        <ul>
                            <li>
                                Мониторинг цифровой репутации (от парсинга выдачи брендовых запросов до анализа Dig Data
                                всего инфополя компании);
                            </li>
                            <li>
                                Отработка негатива, удаление неактуальной и компрометирующей информации из различных
                                источников законными и белыми методами;
                            </li>
                            <li>
                                Написание и размещение статей в СМИ и в Википедии;
                            </li>
                            <li>
                                Крауд-маркетинг — работа с отзывами и создание «адвокатов бренда»;
                            </li>
                            <li>
                                Формирование общего позитивного онлайн-имиджа компании и формирование стратегии по его
                                поддержанию.
                            </li>
                        </ul>
                    </div>
                    <Image src={img} alt={'Картинка графиков с роп'} className={styles.img}/>
                </div>
            </div>
        </section>
    );
};

export default FirstSection;
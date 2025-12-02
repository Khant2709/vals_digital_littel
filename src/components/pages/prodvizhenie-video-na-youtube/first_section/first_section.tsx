import React from 'react';
import styles from './first_section.module.scss';
import {list} from "@constants/mok_prodvizhenie-video-na-youtube";
import Image from "next/image";


const FirstSection = () => {
    return (
        <section className={styles.section}>
            <h2>
                Оптимизация Youtube-канала
            </h2>
            <p className={styles.text_in_box}>
                Для эффективного использования этого рекламного инструмента, необходимо продвижение Youtube-канала
                компании. Процесс оптимизации канала схож с оптимизацией сайта, но, разумеется, имеет свои особенности.
                Стоит упомянуть, что оптимизация канала позволяет вашим роликам попасть не только в выдачу самого
                Youtube, но и в основную поисковую выдачу Google.
            </p>
            <p className={styles.text}>
                Факторы ранжирования в Youtube можно разделить на 4 категории:
            </p>
            <div className={styles.grid}>
                {list.map((item, i) => (
                    <div key={i} className={styles.card}>
                        <Image src={item.icon} alt={item.title}/>
                        <p>{item.title}</p>
                    </div>
                ))}
            </div>
            <p className={styles.text}>
                Что касается оптимизации самого канала, здесь важна его структура, оформление и наполнение главной
                страницы. Приветственная страница канала должна быть интересной, привлекательной и отличаться от
                конкурентов. Юзабилити также играет не последнюю роль при продвижении Youtube-канала. Поэтому важно
                использовать плейлисты, которые удобно разделят ваши видео по категориям.
            </p>
        </section>
    );
};

export default FirstSection;
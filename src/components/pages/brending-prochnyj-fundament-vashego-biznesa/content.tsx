import React from 'react';
import styles from './content.module.scss';
import ContainerCards from "@components/ui/container_cards/container_cards";
import {list} from "@constants/mok_brending-prochnyj-fundament-vashego-biznesa";

const Content:React.FC = () => {
    return (
        <section className={styles.section}>
            <h2>Умный маркетинг + креативный подход = новый успешный бренд</h2>
            <p className={styles.text}>
                Создание бренда - довольно сложный процесс. На пути к желаемому результату мы:
            </p>
            <ContainerCards list={list}/>
            <p className={styles.text}>
                В работе над брендингом участвует большая команда специалистов: маркетологи, бренд-менеджеры,
                копирайтеры и дизайнеры. Каждый из них - специалист в своей сфере и их совместная работа порождает
                максимально эффективные проекты
            </p>
        </section>
    );
};

export default Content;
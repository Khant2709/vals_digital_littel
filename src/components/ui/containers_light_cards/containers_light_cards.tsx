import React from 'react';
import styles from './containers_light_cards.module.scss';

interface Props {
    title: string;
    list: {
        title: string;
        text: string;
    }[]
}

const ContainersLightCards: React.FC<Props> = ({title, list}) => {
    return (
        <section className={styles.section}>
            <h2>{title}</h2>
            <div className={styles.grid}>
                {list.map((item, i) => (
                    <article key={i} className={styles.card}>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default ContainersLightCards;
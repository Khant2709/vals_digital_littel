import React from 'react';
import styles from './faq.module.scss';

interface FaqItem {
    title: string;
    content: string | React.ReactNode;
}

interface Props {
    title?: string;
    list: FaqItem[];
}

const Faq: React.FC<Props> = ({list, title}) => {
    return (
        <section className={styles.section}>
            {title && <h2>{title}</h2>}
            <div className={styles.wrapper}>
                {list.map((item, i) => (
                    <details key={i} className={styles.item}>
                        <summary className={styles.summary}>{item.title}</summary>
                        <div className={styles.body}>{item.content}</div>
                    </details>
                ))}
            </div>
        </section>
    );
};

export default Faq;
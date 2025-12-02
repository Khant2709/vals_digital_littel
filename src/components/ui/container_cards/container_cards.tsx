import React from 'react';
import Image, {StaticImageData} from "next/image";
import styles from './container_cards.module.scss';

interface Props {
    title?: string;
    list: {
        icon: StaticImageData;
        title: string | null;
        text: string;
    }[]
}

const ContainerCards: React.FC<Props> = ({title, list}) => {
    return (
        <section className={`${title ? styles.section : styles.section_light}`}>
            {title && <h2>{title}</h2>}
            <div className={styles.grid}>
                {list.map((item, i) => (
                    <div key={i} className={styles.card}>
                        <Image src={item.icon} alt={item.title || 'иконка'}/>
                        {item.title && <h3>{item.title}</h3>}
                        <p>{item.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ContainerCards;
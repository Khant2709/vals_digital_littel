import React from 'react';
import styles from './services_container.module.scss';
import {MokDataServices} from "@constants/mok_data_services";
import Image from "next/image";
import {ButtonMain} from "@components/ui/buttons/buttons";

interface Props {
    title: string;
    services: MokDataServices[];
    hasBtn?: boolean;
}

const ServicesContainer: React.FC<Props> = ({title, services, hasBtn = false}) => {
    return (
        <section className={styles.section}>
            <h2>{title}</h2>
            <div className={styles.grid}>
                {services.map((item, i) => (
                    <article key={item?.slug || i} className={styles.card}>
                        <div className={styles.wrapper_content_card}>
                            <div className={styles.wrapper_img}>
                                <Image src={item.image} alt={`иконка ${item.title}`}/>
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                        {hasBtn && item?.slug &&  <ButtonMain text={'Подробнее'} link={`/${item.slug}`} className={styles.btn}/>}
                    </article>
                ))}
            </div>
        </section>
    );
};

export default ServicesContainer;
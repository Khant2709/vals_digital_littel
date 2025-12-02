import React from 'react';
import {services_price} from "@constants/mok_statya-v-vikipediyu-na-zakaz";
import styles from './service_price.module.scss'
import ButtonClient from "@components/ui/buttons/button_client";


const ServicePrice: React.FC = () => {
    return (
        <section className={styles.section}>
            <h2>Стоимость услуг:</h2>
            <div className={styles.grid}>
                {services_price.map((p, i) => (
                    <div key={i} className={styles.card}>
                        <div className={styles.card_first_row}>
                            <h3>{p.title}</h3>
                            <ul>
                                {p.list.map((item, i) => (
                                    <li key={`item_${i}`}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.card_second_row}>
                            <p>{p.price}</p>
                            <ButtonClient text={'Заказать'} params={'45'}/>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ServicePrice;
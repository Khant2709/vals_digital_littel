import React from 'react';
import Faq from "@components/ui/faq/faq";
import {faqList} from "@constants/mok_prodvizhenie-video-na-youtube";
import styles from './second_content.module.scss';


const SecondContent = () => {
    return (
        <section className={styles.section}>
            <Faq list={faqList} title={'Оптимизация видеороликов на YouTube'}/>
            <p className={styles.text}>
                Тщательная оптимизация Youtube-канала и роликов позволит показать ваш видеоконтент максимальному
                количеству потенциальной аудитории. Стоит упомянуть, что оптимизация канала позволяет вашим роликам
                попасть не только в выдачу самого Youtube, но и в основную поисковую выдачу Google.
            </p>
            <h2>
                Хотите увеличить продажи?
            </h2>
            <p className={styles.text}>
                Мы точно знаем, как привести на Ваш сайт клиентов!<br/>
                Оставьте заявку и получите индивидуальное предложение с привлекательной ценой.
            </p>
        </section>
    );
};

export default SecondContent;
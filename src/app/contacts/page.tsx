import React, {Suspense} from 'react';
import styles from './contacts.module.scss';
import {jsonLd_contacts, meta_contacts} from "@meta/meta_contacts";


export const metadata = meta_contacts;

const ContactsPage = () => {
    return (
        <>
                        <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_contacts)}}
            />
            <Suspense fallback={null}>
                <main className={styles.main}>
                    <h1 className={styles.title}>Контакты</h1>

                    <p className={styles.text}>
                        Свяжитесь с нами, если вам требуется консультация по управлению репутацией, сопровождению бренда
                        или
                        любым услугам VALS.DIGITAL. Наши специалисты помогут оценить задачу, подобрать оптимальное
                        решение и
                        предложить дальнейшие шаги. Мы работаем с компаниями из России и стран ближнего зарубежья и
                        открыты
                        для новых проектов.
                    </p>

                    <div className={styles.grid}>
                        <div className={styles.card}>
                            <div className={styles.block}>
                                <h2>Телефон</h2>
                                <a href={'tel:78612132383'} target={'_blank'} rel={'noreferrer'}>+7 (861) 213-23-83</a>
                            </div>

                            <div className={styles.block}>
                                <h2>Адрес</h2>
                                <a href={'https://yandex.ru/maps/org/vals_didzhital/10637436675/?indoorLevel=1&ll=38.977451%2C45.049806&z=17.08'}
                                   target={'_blank'} rel={'noreferrer'}>
                                    Краснодар, ул. Красная 155/2, БЦ «Golden House»
                                </a>
                            </div>

                            <div className={styles.block}>
                                <h2>Компания</h2>
                                <p>ООО «Валс Диджитал»</p>
                                <p>ИНН: 2308294653</p>
                                <p>ОГРН: 1232300068483</p>
                            </div>

                            <div className={styles.block}>
                                <h2>Email</h2>
                                <p>
                                    <a href={"mailto:sale@vals.digital"} target={'_blank'}
                                       rel={'noreferrer'}>sale@vals.digital</a>
                                </p>
                            </div>
                        </div>

                        <div className={styles.map}>
                            <iframe
                                src="https://yandex.ru/map-widget/v1/?um=constructor%3Afcb7849f16fadb26ad82573cb4de5bbe121d61d0cf4f55162f8cf3abb745bb58&amp;source=constructor"
                                width="100%"
                                height="100%"
                                frameBorder="0"
                            />
                        </div>
                    </div>
                </main>
            </Suspense>
        </>
    );
};

export default ContactsPage;

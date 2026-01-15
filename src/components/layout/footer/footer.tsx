import React from 'react';
import Link from "next/link";
import Image from "next/image";

import MoscowClock from "@components/ui/moscowClock/moscowClock";
import {mokDataServices} from "@constants/mok_data_services";

import tg from "@assets/tg_top.svg";
import styles from './footer.module.scss';


const navigation = [
    {slug: 'services', name: 'Услуги'},
    {slug: 'about', name: 'О компании'},
    {slug: 'blog', name: 'Блог'},
    {slug: 'contacts', name: 'Контакты'},
];

const Footer: React.FC = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.main_container}>
                <div className={styles.first_row}>
                    <div className={styles.column}>
                        <strong>VALS DIGITAL</strong>
                        {navigation.map((item) => (
                            <Link key={item.slug} href={`/${item.slug}`}>{item.name}</Link>
                        ))}

                        <a href="/privacy#pd-policy">
                            Политика обработки п.д.
                        </a>
                        <a href="/privacy#pd-consent">
                            Согласие на обработку п.д.
                        </a>
                        <a href="/privacy#privacy-policy">
                            Политика конфиденциальности
                        </a>
                        <a href="/privacy#cookie-policy">
                            Политика использования Cookie
                        </a>
                        <strong className={styles.title_sec}>СВЯЗАТЬСЯ</strong>
                        <div className={styles.contacts}>
                            <div className={styles.phone}>
                                <a href={'tel:78612132383'} target={'_blank'} rel={'noreferrer'}>+7(861) 213-23-83</a>
                                <a href={'https://t.me/valsD_bot'} target={'_blank'} rel={'noreferrer'}>
                                    <Image src={tg} alt={'telegram'}/>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className={styles.column}>
                        <strong>УСЛУГИ</strong>
                        {mokDataServices.map((item) => (
                            <Link key={item.slug} href={`/${item.slug}`}>{item.title}</Link>
                        ))}
                    </div>
                </div>
                <div className={styles.second_row}>
                    <div className={styles.company_data}>
                        <p>ООО «Валс Диджитал»</p>
                        <p>ИНН: 2308294653</p>
                        <p>ОГРН: 1232300068483</p>
                    </div>
                    <p>2021 © Интернет-агентство «VALS Digital». Все права защищены.</p>
                    <MoscowClock/>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
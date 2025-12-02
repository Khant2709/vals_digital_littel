'use client'

import React, {useState} from 'react';
import styles from './footer.module.scss';
import Link from "next/link";
import {mokDataServices} from "@constants/mok_data_services";
import Image from "next/image";
import tg from "@assets/tg_top.svg";
import sendIcon from "@assets/icons/tg.svg";
import wt from "@assets/ico-w.png";
import MoscowClock from "@components/ui/moscowClock/moscowClock";
import {notifyShowToast} from "@utils/showToast";


const navigation = [
    {slug: 'services', name: 'Услуги'},
    {slug: 'about', name: 'О компании'},
    {slug: 'blog', name: 'Блог'},
    {slug: 'contacts', name: 'Контакты'},
];

const Footer: React.FC = () => {
    const [value, setValue] = useState<string>('');
    const [isDisabled, setIsDisabled] = useState<boolean>(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value);

    const featch = async () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            notifyShowToast('error', 'Введите корректный email');
            return;
        }

        notifyShowToast("info", 'Заявка отправлена');

        try {
            const res = await fetch("https://valsdigital.ru/api/notify", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({email: value})
            });

            if (!res.ok) {
                notifyShowToast('error', "Произошла ошибка при отправке, попробуйте снова")
            }

            notifyShowToast('success', 'Спасибо, теперь вы подписаны на уведомления.')

            setValue('');
        } catch (err) {
            console.error(err);
            notifyShowToast('error', "Произошла ошибка при отправке, попробуйте снова")
        } finally {
            setIsDisabled(false);
        }
    }

    return (
        <footer className={styles.footer}>
            <div className={styles.main_container}>
                <div className={styles.first_row}>
                    <div className={styles.column}>
                        <strong>VALS DIGITAL</strong>
                        {navigation.map((item) => (
                            <Link key={item.slug} href={`/${item.slug}`}>{item.name}</Link>
                        ))}
                        <Link href={'/polzovatelskoe-soglashenie'}>Пользовательское соглашение</Link>
                        <Link href={'/privacy'}>Политика конфиденциальности</Link>
                        <strong className={styles.title_sec}>СВЯЗАТЬСЯ</strong>
                        <div className={styles.contacts}>
                            <a href={'tel:78612132383'} target={'_blank'} rel={'noreferrer'}>+7(861) 213-23-83</a>
                            <div className={styles.wrapper_icons}>
                                <a href={'https://t.me/valsD_bot'} target={'_blank'} rel={'noreferrer'}>
                                    <Image src={tg} alt={'telegram'}/>
                                </a>
                                <a href={'https://wa.me/79676485097'} target={'_blank'} rel={'noreferrer'}>
                                    <Image src={wt} alt={'WhatsApp'}/>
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
                    <p>Подпишитесь на рассылку и будьте в курсе последних новостей:</p>
                    <div className={styles.mini_form}>
                        <input placeholder={'Введите почту'} value={value} onChange={handleChange} type={'email'}/>
                        <button disabled={isDisabled} onClick={featch}>
                            <Image src={sendIcon} alt={'отправить'}/>
                        </button>
                    </div>
                    <p>2021 © Интернет-агентство «VALS Digital». Все права защищены.</p>
                    <MoscowClock/>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
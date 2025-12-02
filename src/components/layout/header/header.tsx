'use client'

import React, {useState} from 'react';
import Link from "next/link";
import Image from "next/image";

import logo from '@assets/logo.png';
import wt from '@assets/ico-w.png';
import tg from '@assets/tg_top.svg';

import styles from './header.module.scss';
import {usePathname} from "next/navigation";

const navigation = [
    {slug: 'services', name: 'Услуги'},
    {slug: 'about', name: 'О компании'},
    {slug: 'blog', name: 'Блог'},
    {slug: 'contacts', name: 'Контакты'},
];


const Header: React.FC = () => {
    const path = usePathname();
    const currentPath = path.split('/')[1];
    const [open, setOpen] = useState<boolean>(false);

    return (
        <header className={styles.header}>
            <div className={styles.fix_header}>
                <div className={styles.wrapper}>
                    <Link href={'/'}>
                        <Image src={logo} alt={'logo'} className={styles.logo}/>
                    </Link>
                    <nav className={styles.navigation}>
                        {
                            navigation.map((item) => (
                                <Link key={item.slug} href={`/${item.slug}`}
                                      className={`${currentPath === item.slug ? styles.active : ''}`}>
                                    {item.name}
                                </Link>
                            ))
                        }
                    </nav>
                    <div className={styles.contacts}>
                        <a href={'tel:78612132383'} target={'_blank'} rel={'noreferrer'}>+7(861) 213-23-83</a>
                        <a href={'https://t.me/valsD_bot'}>
                            <Image src={tg} alt={'telegram'}/>
                        </a>
                        <a href={'https://wa.me/79676485097'}>
                            <Image src={wt} alt={'WhatsApp'}/>
                        </a>
                    </div>

                    {/* АДАПТИВ */}
                    <div className={`${styles.burger} ${open ? styles.open : styles.close}`}
                         onClick={() => setOpen(!open)}>
                        <div/>
                        <div/>
                        <div/>
                    </div>
                    <div className={`${styles.sitebar} ${open ? styles.openSiteBar : ''}`}>
                        <SiteBar currentPath={currentPath}/>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;

const SiteBar:React.FC<{currentPath: string}> = ({currentPath}) => (
    <>
        {
            navigation.map((item) => (
                <Link key={item.slug} href={`/${item.slug}`}
                      className={`${currentPath === item.slug ? styles.active : ''}`}>
                    {item.name}
                </Link>
            ))
        }

        <div className={styles.contacts2}>
            <a href={'tel:78612132383'} target={'_blank'} rel={'noreferrer'}>+7(861) 213-23-83</a>
            <a href={'https://t.me/valsD_bot'}>
                <Image src={tg} alt={'telegram'}/>
            </a>
            <a href={'https://wa.me/79676485097'}>
                <Image src={wt} alt={'WhatsApp'}/>
            </a>
        </div>
    </>
);
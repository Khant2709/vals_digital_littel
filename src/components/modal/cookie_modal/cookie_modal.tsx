'use client';

import React, {useEffect, useState} from 'react';
import styles from './cookie_modal.module.scss';

const COOKIE_KEY = 'cookie_consent';

const CookieModal: React.FC = () => {
    const [visible, setVisible] = useState(false);
    const [animClass, setAnimClass] = useState('');

    useEffect(() => {
        const consent = localStorage.getItem(COOKIE_KEY);
        if (!consent) {
            setVisible(true);
            setTimeout(() => setAnimClass(styles.show), 50);
        }
    }, []);

    const handleAccept = () => {
        setAnimClass(styles.hide);
        setTimeout(() => {
            localStorage.setItem(COOKIE_KEY, 'true');
            setVisible(false);
        }, 400);
    };

    if (!visible) return null;

    return (
        <div className={`${styles.cookieModal} ${animClass}`}>
            <div className={styles.cookieContent}>
                <p>
                    На сайте используются аналитические cookie сервиса Я.Метрика.
                    <br/>
                    Нажимая кнопку &#8220;Принять&#8221; Вы выражаете согласие с
                    <a href="/privacy#cookie-policy"> Политикой использования файлов Cookie</a>
                </p>

                <button onClick={handleAccept}>
                    принять
                </button>
            </div>
        </div>
    );
};

export default CookieModal;
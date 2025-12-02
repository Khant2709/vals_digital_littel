'use client';

import React, { useEffect, useState } from 'react';
import styles from './moscowClock.module.scss';

const MoscowClock: React.FC = () => {
    const [timeString, setTimeString] = useState<string | null>(null);

    useEffect(() => {
        const formatter = new Intl.DateTimeFormat('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZone: 'Europe/Moscow',
        });

        const updateClock = () => {
            const now = new Date();
            const formatted = formatter.format(now);
            setTimeString(formatted);
        };

        updateClock(); // запускаем сразу при монтировании
        const interval = setInterval(updateClock, 1000);

        return () => clearInterval(interval);
    }, []);

    if (!timeString) return null; // избегаем SSR-гидрации

    return (
        <div className={styles.mainContainer}>
            <strong>(Краснодар, GMT+3):</strong>{' '}
            <span>{timeString}</span>
        </div>
    );
};

export default MoscowClock;

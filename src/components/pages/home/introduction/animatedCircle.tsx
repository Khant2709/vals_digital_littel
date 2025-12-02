'use client'

import React, {useState, useEffect} from 'react';
import styles from './introduction.module.scss';

interface AnimatedCircleProps {
    percent: number;
    title?: string;
    text: string;
}

const AnimatedCircle: React.FC<AnimatedCircleProps> = ({percent, title, text}) => {
    const [displayPercent, setDisplayPercent] = useState(0);

    useEffect(() => {
        const duration = 1500; // Длительность анимации в мс
        const step = 10;       // Интервал обновления в мс
        const steps = duration / step;
        const increment = percent / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= percent) {
                setDisplayPercent(percent);
                clearInterval(timer);
            } else {
                // Округляем до целого числа для отображения
                setDisplayPercent(Math.floor(current));
            }
        }, step);

        return () => clearInterval(timer);
    }, [percent]); // Зависимость от percent гарантирует, что эффект сработает при изменении данных

    return (
        <article className={styles.card}>
            <div className={styles.circle}
                 style={{'--percent': percent, transition: 'background 1.5s ease-out'} as React.CSSProperties}
            >
                <p>{displayPercent}%</p>
            </div>
            {title && <h3>{title}</h3>}
            <p>{text}</p>
        </article>
    );
};

export default AnimatedCircle;
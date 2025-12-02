import React from 'react';
import Link from "next/link";
import styles from './buttons.module.scss';


interface Props {
    text: string;
    className?: string;
}

interface PropsLink extends Props {
    link: string;
}

export const ButtonMain: React.FC<PropsLink> = ({text, link, className}) => {
    return (
        <Link href={link} className={`${className} ${styles.btn}`}>
            {text}
        </Link>
    );
};


export const ButtonFn: React.FC<Props> = ({text, className}) => {
    return (
        <button className={`${className} ${styles.btn}`}>
            {text}
        </button>
    );
};
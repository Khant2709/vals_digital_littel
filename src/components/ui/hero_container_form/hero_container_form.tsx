import React from 'react';
import styles from './hero_container_form.module.scss';
import Image from "next/image";
import wave from "@assets/bg2.jpg";
import Form from "@components/ui/form/form";


interface Props {
    title: string;
    children: React.ReactNode;
    params?: string;
}

const HeroContainerForm: React.FC<Props> = ({title, children, params}) => {
    return (
        <section className={styles.section}>
            <Image src={wave} alt={'Декоративное изображение волны'} className={styles.wave}/>
            <div className={styles.inner}>
                <div className={styles.content}>
                    <h1>{title}</h1>
                    <div className={styles.children}>
                        {children}
                    </div>
                </div>
                <Form params={params}/>
            </div>
        </section>
    );
};

export default HeroContainerForm;
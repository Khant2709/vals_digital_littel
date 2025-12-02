import React from 'react';
import styles from './feedback_banner.module.scss';
import image from '@assets/image_feedback.png';
import wave_top from '@assets/wave_top.png';
import wave_bottom from '@assets/wave_bottom.png';
import Image from "next/image";
import Form from "@components/ui/form/form";


const FeedbackBanner: React.FC<{ title: string; params?: string; }> = ({title, params}) => {
    return (
        <section className={styles.section}>
            <Image src={wave_top} alt={'Декоративное изображение волны'} className={styles.wave_top}/>
            <h2>{title}</h2>
            <div className={styles.inner}>
                <Image src={image} alt={'изображение обратной связи'} className={styles.img}/>
                <Form params={params}/>
            </div>
            <Image src={wave_bottom} alt={'Декоративное изображение волны'} className={styles.wave_bottom}/>
        </section>
    );
};

export default FeedbackBanner;
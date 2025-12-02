import React from 'react';
import Image from "next/image";
import styles from './feedback.module.scss';
import img from "@assets/img-bottom.png"
import wave from "@assets/block-bottom-bg.jpg"
import Form from "@components/ui/form/form";

const Feedback: React.FC<{ title: string; params?: string; }> = ({title, params}) => {

    return (
        <section className={styles.section}>
            <Image src={wave} alt={'Декоративное изображение волны'} className={styles.wave}/>
            <h2>{title}</h2>
            <div className={styles.inner}>
                <div className={styles.content}>
                    <Image
                        src={img}
                        alt="Иллюстрация: Два человека и большой вопросительный знак"
                        width={500} // Замените на реальные размеры
                        height={400} // Замените на реальные размеры
                        className={styles.image}
                    />
                    <Form params={params}/>
                </div>
            </div>
        </section>
    );
};

export default Feedback;
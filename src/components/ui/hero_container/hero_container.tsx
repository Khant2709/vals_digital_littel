import React from 'react';
import Image, {StaticImageData} from "next/image";
import styles from './hero_container.module.scss';
import wave from "@assets/bg2.jpg";

interface Props {
    title: string;
    children: React.ReactNode;
    img: StaticImageData;
}

const HeroContainer: React.FC<Props> = ({title, img, children}) => {
    return (
        <section className={styles.section}>
            <Image src={wave} alt={'Декоративное изображение волны'} className={styles.wave}/>
            <div className={styles.inner}>
                <div className={styles.content}>
                    <h1 className={styles.title}>{title}</h1>
                    <div className={styles.children}>
                        {children}
                    </div>
                </div>
                <Image src={img} alt={title} className={styles.img}/>
            </div>
        </section>
    );
};

export default HeroContainer;
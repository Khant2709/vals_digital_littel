import React from 'react';
import Image from "next/image";
import img from '@assets/images_container/img-g.png';
import styles from '@styles/general.module.scss';


const SectionWithImg = () => {
    return (
        <section className={styles.section_social_media}>
            <h2>Обработка и реагирование</h2>
            <Image src={img} alt={'Обработка и реагирование'}/>
        </section>
    );
};

export default SectionWithImg;
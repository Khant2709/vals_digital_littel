import React from 'react';
import styles from "@styles/general.module.scss"
import Image from "next/image";
import img from '@assets/social-media-marketing/img4.jpg'


const SectionWithImg: React.FC = () => {
    return (
        <section className={styles.section_social_media}>
            <h2>Соц.сети многократно повышают эффективность рекламных каналов</h2>
            <Image src={img} alt={'график эффективности рекламных каналов'}/>
        </section>
    );
};

export default SectionWithImg;
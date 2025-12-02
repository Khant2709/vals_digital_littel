import React from 'react';
import Image from "next/image";
import styles from './about.module.scss';
import img from "@assets/about-img.png";
import {ButtonMain} from "@components/ui/buttons/buttons";


const About: React.FC = () => {
    return (
        <section className={styles.section}>
            <h2>О компании</h2>
            <div className={styles.inner}>
                <div className={styles.content}>
                    <p>
                        VALS.digital - современное маркетинговое агентство полного цикла. Компания существует с 2017
                        года и активно развивается на исследовательском рынке России и стран ближнего зарубежья.
                    </p>
                    <p>
                        Мы специализируемся на создании и внедрении маркетинговых стратегий, основанных на изучении
                        потребительских предпочтений (на основе изучения общественного мнения) и исследованиях рынков. В
                        качестве исследовательских методов применяем преимущественно качественные и количественные виды
                        маркетинговых исследований, а также обращаемся к международному опыту и практикам.
                    </p>
                    <ButtonMain text={'Подробнее'} link={'/about'} className={styles.btn}/>
                </div>
                <Image src={img} alt={'test'} className={styles.img}/>
            </div>
        </section>
    );
};

export default About;
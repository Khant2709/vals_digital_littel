import React from 'react';
import styles from './info_container.module.scss';
import Image, {StaticImageData} from "next/image";

interface Props {
    title?: string;
    children: React.ReactNode;
    img: StaticImageData;
    alt: string;
    is_reverse?: boolean;
}

const InfoContainer: React.FC<Props> = ({title, children, img, alt, is_reverse}) => {
    return (
        <section className={styles.section}>
            {title && <h2>{title}</h2>}
            <div className={`${is_reverse ? styles.content_reverse : styles.content}`}>
                <Image src={img} alt={alt} className={styles.image}/>
                <div className={styles.children}>{children}</div>
            </div>
        </section>
    );
};

export default InfoContainer;
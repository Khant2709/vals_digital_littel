import React from 'react';
import styles from "@styles/general.module.scss";


const PrivacyPageLast: React.FC = () => {
    return (
        <section className={styles.section_privacy}>
            <div className={styles.container_privacy}>
                <h2 className={styles.title_privacy}>
                    Реквизиты компании
                </h2>
                <div className={styles.content_privacy}>
                    <p>ООО «Валс Диджитал»</p>
                    <p>ИНН: 2308294653</p>
                    <p>ОГРН: 1232300068483</p>
                    <a href="mailto:sale@vals.digital">sale@vals.digital</a>
                </div>
            </div>
        </section>
    );
};

export default PrivacyPageLast;
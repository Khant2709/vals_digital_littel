import React from "react";
import {SITE_URL} from "@constants/constants";

import styles from '@styles/general.module.scss';

const PrivacyPageIntro: React.FC = () => {
    return (
        <section>
            <div className={styles.container_privacy}>
                <h1 className={styles.title_privacy}>
                    Политики и пользовательские соглашения
                </h1>

                <p>
                    На данной странице размещены документы, регулирующие порядок обработки
                    персональных данных, использование файлов cookie, а также условия
                    использования сайта {SITE_URL}. Ознакомление с данными документами
                    является обязательным для пользователей сайта. Документы разработаны в соответствии с
                    законодательством Российской Федерации.
                </p>
            </div>
        </section>
    );
};

export default PrivacyPageIntro;

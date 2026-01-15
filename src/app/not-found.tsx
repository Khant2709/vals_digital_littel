import React from "react";
import Link from "next/link";
import Image from "next/image";

import styles from "./not_found.module.scss";
import errorImage from "@assets/404.png"; // можно заменить на свою

const NotFoundPage: React.FC = () => {
    return (
        <main className={styles.section}>
            <div className={styles.container}>
                <div className={styles.text}>
                    <h1 className={styles.title}>Страница не найдена</h1>
                    <p className={styles.desc}>
                        Похоже, вы перешли по несуществующей ссылке или страница была удалена.
                        Вернитесь на главную, чтобы продолжить работу с нами.
                    </p>

                    <Link href="/" className={styles.button}>
                        На главную
                    </Link>
                </div>

                <div className={styles.image_wrap}>
                    <Image
                        src={errorImage}
                        alt="Ошибка 404 — страница не найдена"
                        priority
                        className={styles.image}
                    />
                </div>
            </div>
        </main>
    );
};

export default NotFoundPage;

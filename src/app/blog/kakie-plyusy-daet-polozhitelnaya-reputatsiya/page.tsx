import React, {Suspense} from 'react';
import styles from '@styles/general.module.scss';
import Image from "next/image";
import blog_7 from "@assets/blog/blog_7.webp";
import {mokDataBlogs} from "@constants/mok_data_blogs";
import {
    jsonLd_positive_reputation,
    meta_positive_reputation
} from "@meta/blog/kakie-plyusy-daet-polozhitelnaya-reputatsiya";
import BlogsContainer from "@components/ui/blogs_container";


const list = [mokDataBlogs[1], mokDataBlogs[5], mokDataBlogs[7]];

export const metadata = meta_positive_reputation;

const Page: React.FC = () => {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_positive_reputation)}}
            />
            <Suspense fallback={null}>
                <main className={styles.main_privacy}>
                    <Image src={blog_7} alt={'положительная репутация бизнесу'}/>
                    <h1>Какие плюсы дает положительная репутация бизнесу?</h1>
                    <p>
                        Благодаря высокой положительной репутации компания может продавать свои товары или услуги
                        дороже, чем
                        конкуренты. Если у бизнеса возникнут репутационные угрозы, он понесет гораздо меньше потерь, так
                        как у
                        потребителей уже сформирован кредит доверия.
                    </p>
                    <p>
                        Если вы активно работаете над своей репутацией, потребитель всегда будет уверен в качестве ваших
                        продуктов или услуг, даже если никогда ими не пользовался.
                    </p>
                    <p>
                        Кроме того, аудитория будет гораздо меньше верить слухам, которые распространяют в социальных
                        медиа.
                        Потребители, которые доверяют компании, будут ориентироваться на официальные заявления.
                    </p>
                    <p>
                        В первую очередь, о репутации должны заботиться первые лица компании и оперативно реагировать на
                        негатив. Если о собственниках или управляющих говорят плохо, это может негативно отразиться на
                        бизнесе.
                    </p>

                    <h2>Как защитить репутацию в кризис?</h2>
                    <p>
                        В моменты кризиса в компании необходимо принять меры сразу в трех плоскостях – юридической, PR и
                        digital
                        – и преобразовывать информационный фон из негативного в позитивный. Эту работу может выполнить
                        опытный
                        менеджер по кризисным коммуникациям. Если такого менеджера у вас нет, вам помогут специалисты
                        компании
                        Vals.Digital.
                    </p>
                    <p>
                        Мы защитим вас от незаконных действий конкурентов, в оперативные сроки нивелируем любой
                        публичный
                        негатив и обеспечим положительное присутствие компании и ее первых лиц в СМИ и социальных медиа.
                    </p>
                    <p>
                        Остались вопросы?
                    </p>
                    <p>
                        Напишите нам.
                    </p>
                    <p>
                        Найдем все репутационные уязвимости и поможем их устранить.
                    </p>
                    <p className={styles.date}>11.10.2024 г.</p>

                    <BlogsContainer list={list} title={'Вас может заинтересовать'}/>

                </main>
            </Suspense>
        </>
    );
};

export default Page;
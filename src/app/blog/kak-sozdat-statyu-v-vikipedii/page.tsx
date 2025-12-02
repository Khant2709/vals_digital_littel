import React, {Suspense} from 'react';
import styles from '@styles/general.module.scss';
import Image from "next/image";
import blog_3 from "@assets/blog/blog_3.webp";
import BlogsContainer from "@components/ui/blogs_container";
import {mokDataBlogs} from "@constants/mok_data_blogs";
import {jsonLd_wikipedia_article, meta_wikipedia_article} from "@meta/blog/kak-sozdat-statyu-v-vikipedii";


const list = [mokDataBlogs[3], mokDataBlogs[4], mokDataBlogs[6]];

export const metadata = meta_wikipedia_article;


const Page: React.FC = () => {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_wikipedia_article)}}
            />
            <Suspense fallback={null}>
                <main className={styles.main_privacy}>
                    <Image src={blog_3} alt={'Википедия'}/>
                    <h1>Как создать статью в Википедии?</h1>
                    <p>
                        Чтобы создать страницу в Википедии, нужно зарегистрировать собственный аккаунт в сервисе. Это
                        можно
                        сделать через любую страничку сайта.
                    </p>
                    <p>
                        Заходите в редактор создания статей, формируете структуру статьи и визуализируете ее при помощи
                        маркированных и нумерованных списков, разделов и таблиц.
                    </p>
                    <p>
                        Также создать Википедию про себя можно через специальный проект Википедии «Инкубатор», в котором
                        модераторы и участники проверяют вашу статью.
                    </p>
                    <p>
                        Перед публикацией модераторы какое-то время обсуждают ваш материал и вносят правки. Проверка
                        занимает в
                        среднем около часа, затем (в 90% случаев) вашу статью удаляют.
                    </p>
                    <p>
                        Чтобы не произошло удаления статьи, все факты, указанные в ней, должны быть подтверждены
                        значимыми
                        источниками – например, об этом должны писать крупные федеральные СМИ, такие, как «Коммерсантъ»,
                        Forbes,
                        Lenta.ru и прочие. Лишь после этого ее могут опубликовать в основном пространстве.
                    </p>
                    <p>
                        Википедия заботится о соблюдении авторских прав, поэтому скопированная из других источников
                        информация
                        (за исключением редких случаев) также не котируется. Информация в статье должна быть актуальной
                        и –
                        самое главное! – уникальной.
                    </p>
                    <p>
                        Если вы хотите попасть в Википедию, наша компания VALS.Digital готова вам помочь. Наши
                        специалисты
                        грамотно составят статью, которая гарантированно пройдет модерацию, и останется в энциклопедии
                        навсегда.
                    </p>
                    <p>
                        Оставьте заявку на сайте, чтобы связаться с нами.
                    </p>
                    <p className={styles.date}>11.10.2024 г.</p>

                    <BlogsContainer list={list} title={'Вас может заинтересовать'}/>
                </main>
            </Suspense>
        </>
    );
};

export default Page;
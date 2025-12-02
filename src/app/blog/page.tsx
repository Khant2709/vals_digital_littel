import React, {Suspense} from 'react';
import Link from "next/link";
import Image from "next/image";

import styles from './blog.module.scss';

import {mokDataBlogs} from "@constants/mok_data_blogs";
import {jsonLd_blog, meta_blog} from "@meta/meta_blogs";


export const metadata = meta_blog;

const BlogPage: React.FC = () => {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd_blog)}}
            />
            <Suspense fallback={null}>
                <main className={styles.main}>
                    <h1 className={styles.title}>Последние статьи</h1>
                    <div className={styles.container_cards}>
                        {mokDataBlogs.map((item) => (
                            <Link href={`/blog/${item.slug}`} key={item.slug}>
                                <article className={styles.card}>
                                    <div className={styles.wrapper_image}>
                                        <Image src={item.image} alt={`Картинка превью для ${item.title}`}/>
                                    </div>
                                    <div className={styles.content}>
                                        <h2>{item.title}</h2>
                                        <p>{item.description}</p>
                                        <span>Читать полностью &rarr;</span>
                                        <div className={styles.note}>
                                            <span className={styles.category}>#{item.category}</span>
                                            <span className={styles.date}>{item.date}г.</span>
                                        </div>
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>
                </main>
            </Suspense>
        </>
    );
};

export default BlogPage;
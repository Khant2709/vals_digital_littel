import React from 'react';
import BlogCard from "@components/ui/blog_card/blog_card";
import {MokDataBlogs} from "@constants/mok_data_blogs";

import styles from '@styles/general.module.scss';

interface Props {
    title: string;
    list: MokDataBlogs[];
}

const BlogsContainer: React.FC<Props> = ({title, list}) => {
    return (
        <section className={styles.section_blog}>
            <h2>{title}</h2>
            <div className={styles.containers_blog}>
                {list.map((item) => (
                    <BlogCard key={item.slug} {...item}/>
                ))}
            </div>
        </section>
    );
};

export default BlogsContainer;
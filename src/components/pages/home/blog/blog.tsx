import React from 'react';
import styles from './blog.module.scss';
import {MokDataBlogs} from "@constants/mok_data_blogs";
import {ButtonMain} from "@components/ui/buttons/buttons";
import BlogCard from "@components/ui/blog_card/blog_card";

interface Props {
    blogs: MokDataBlogs[];
}

const Blog: React.FC<Props> = ({blogs}) => {
    return (
        <section className={styles.section}>
            <h2>Блог - полезные статьи</h2>
            <div className={styles.grid}>
                {blogs.map((item) => (
                    <BlogCard key={item.slug} {...item}/>
                ))}
            </div>
            <ButtonMain text={'Перейти в блог'} link={'/blog'}/>
        </section>
    );
};

export default Blog;
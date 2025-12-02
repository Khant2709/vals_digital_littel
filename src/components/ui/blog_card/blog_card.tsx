import React from 'react';
import styles from "./blog_card.module.scss";
import Image, {StaticImageData} from "next/image";
import Link from "next/link";

interface Props {
    image: StaticImageData;
    title: string;
    description: string;
    slug: string;
}

const BlogCard: React.FC<Props> = ({image, title, description, slug}) => (
    <Link href={`/blog/${slug}`}>
        <article className={styles.card}>
            <div className={styles.wrapper_image}>
                <Image src={image} alt={`Картинка превью для ${title}`} fill/>
            </div>
            <div className={styles.content}>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </article>
    </Link>
);

export default BlogCard;
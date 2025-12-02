import React from "react";
import styles from "./StageTimeline.module.scss";

interface Props {
    title: string;
    list: string[];
}

const StageTimeline:React.FC<Props> = ({title, list}) => {
    return (
        <section className={styles.section}>
            <h2>{title}</h2>

            <div className={styles.timeline}>
                {list.map((item, index) => (
                    <div key={index} className={styles.stage}>
                        <div className={styles.point} />
                        <p className={styles.text}>{item}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default StageTimeline;

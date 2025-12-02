import React from 'react';
import styles from '@styles/general.module.scss';
import ButtonClient from "@components/ui/buttons/button_client";

interface Props {
    text: string;
    buttonText: string;
}

const MiniBanner: React.FC<Props> = ({text, buttonText}) => {
    return (
        <div className={styles.mini_banner}>
            <p>{text}</p>
            <ButtonClient text={buttonText} params={'45'}/>
        </div>
    );
};

export default MiniBanner;
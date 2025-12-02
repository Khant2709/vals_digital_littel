'use client'

import React from 'react';
import styles from "./buttons.module.scss";
import {useModal} from "@utils/useModalContext";

interface Props {
    text: string;
    className?: string;
    params?: string;
}

const ButtonClient: React.FC<Props> = ({text, className, params}) => {
    const {openModal} = useModal();

    return (
        <button className={`${className} ${styles.btn}`} onClick={() => openModal(params)}>
            {text}
        </button>
    );
};

export default ButtonClient;
'use client'

import React from 'react';
import Image from "next/image";

import {useModal} from "@utils/useModalContext";

import icon from '@assets/icons/ico25.svg';
import sendIcon from "@assets/icons/tg.svg";

import styles from './modal_feedback.module.scss';


const ModalFeedback: React.FC = () => {
    const {openModal} = useModal();

    return (
        <div className={styles.main}>
            <a href={'https://t.me/valsD_bot'} target={'_blank'} rel={'noreferrer'} className={styles.wrapper_tg}>
                <Image src={sendIcon} alt={'иконка телеграма'}/>
            </a>

            <div className={styles.wrapper_image} onClick={() => openModal()}>
                <Image src={icon} alt={'Иконка для связи'}/>
            </div>
        </div>
    );
};

export default ModalFeedback;
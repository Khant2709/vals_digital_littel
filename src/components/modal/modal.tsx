'use client'

import React from 'react';
import {useModal} from "@utils/useModalContext";
import styles from './modal.module.scss';
import Form from "@components/ui/form/form";

const Modal: React.FC = () => {
    const {closeModal, param} = useModal();

    const handleOverlayClick = () => closeModal();
    const handleModalClick = (e: React.MouseEvent) => e.stopPropagation();

    return (
        <div className={styles.window} onClick={handleOverlayClick}>
            <section className={styles.modal} onClick={handleModalClick}>
                <h2 className={styles.title}>Отправка заявки</h2>
                <Form isModal={true} params={param} closeModal={closeModal}/>
            </section>
        </div>
    );
};

export default Modal;
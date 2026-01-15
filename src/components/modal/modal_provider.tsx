'use client'

import React from 'react';
import {ToastContainer} from "react-toastify";
import {useModal} from "@utils/useModalContext";
import Modal from "@components/modal/modal";
import ModalFeedback from "@components/modal/moda_feedback/modal_feedback";
import CookieModal from "@components/modal/cookie_modal/cookie_modal";

const ModalProvider: React.FC = () => {
    const {isOpen} = useModal();

    return (
        <>
            {isOpen && <Modal/>}
            <ModalFeedback/>
            <ToastContainer toastClassName="custom-toast"/>
            <CookieModal/>
        </>
    );
};

export default ModalProvider;
'use client'

import {createContext, useContext, useState, ReactNode, useCallback} from "react";

interface ModalContextValue {
    isOpen: boolean;
    param?: string | null;
    openModal: (param?: string) => void;
    closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

export function ModalProviderContext({children}: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const [param, setParam] = useState<string | null>(null);

    const openModal = useCallback((value?: string) => {
        setParam(value ?? null);
        setIsOpen(true);
    }, []);

    const closeModal = useCallback(() => {
        setIsOpen(false);
        setParam(null);
    }, []);

    return (
        <ModalContext.Provider value={{isOpen, param, openModal, closeModal}}>
            {children}
        </ModalContext.Provider>
    );
}

export function useModal() {
    const ctx = useContext(ModalContext);
    if (!ctx) throw new Error("useModal must be used within ModalProvider");
    return ctx;
}

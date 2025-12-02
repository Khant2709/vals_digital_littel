"use client";

import React, {
    useState,
    ChangeEvent,
    FormEvent,
    forwardRef
} from "react";
import {IMaskInput} from "react-imask";
import styles from "./form.module.scss";
import Link from "next/link";
import {notifyShowToast} from "@utils/showToast";

interface FormState {
    name: string;
    lastName: string;
    phone: string;
    email: string;
    agreement: boolean;
}

// Типизация для IMaskInput (обязательная)
interface PhoneMaskProps {
    onChange: (value: string) => void;
    value: string;
    onBlur?: () => void;
}

// Прокидываем реф, чтобы не было ошибок TS
const PhoneMask = forwardRef<HTMLInputElement, PhoneMaskProps>(
    ({onChange, value, onBlur, ...props}, ref) => (
        <IMaskInput
            {...props}
            mask="+7 (000) 000-00-00"
            lazy={false}
            unmask={true}
            placeholder="+7 (___) ___-__-__"
            inputRef={ref}
            value={value}
            onAccept={(v: string) => onChange(v || "")}
            onBlur={onBlur}
            className={styles.input}
            type="tel"
        />
    )
);

PhoneMask.displayName = "PhoneMask";

interface Props {
    isModal?: boolean;
    params?: string | null;
    closeModal?: () => void;
}

const Form: React.FC<Props> = ({isModal, params, closeModal}) => {
    const [form, setForm] = useState<FormState>({
        name: "",
        lastName: "",
        phone: "",
        email: "",
        agreement: true
    });
    const [isDisabled, setIsDisabled] = useState<boolean>(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement> | string, field?: keyof FormState) => {
        // Маска IMaskInput отдаёт строку напрямую → обрабатываем отдельно
        if (typeof e === "string" && field) {
            setForm((prev) => ({...prev, [field]: e}));
            return;
        }

        // Обычные инпуты
        const {name, value, type, checked} = (e as ChangeEvent<HTMLInputElement>).target;

        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsDisabled(true);

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const validateForm = () => {
            // Имя
            if (!form.name || form.name.trim().length < 2) {
                notifyShowToast("error", "Введите корректное имя");
                return false;
            }

            // Фамилия (только если модалка)
            if (isModal && (!form.lastName || form.lastName.trim().length < 2)) {
                notifyShowToast("error", "Введите корректную фамилию");
                return false;
            }

            // Телефон — IMask отдаёт только цифры → XXXXXXXXXX = 10 цифр
            console.log('===> ', form.phone)
            if (!form.phone || form.phone.length !== 10) {
                notifyShowToast("error", "Введите корректный номер телефона");
                return false;
            }

            // Email — если указан, проверяем
            if (form.email && !emailRegex.test(form.email)) {
                notifyShowToast("error", "Введите корректный email");
                return false;
            }

            // Чекбокс
            if (!form.agreement) {
                notifyShowToast("error", "Необходимо согласиться с политикой конфиденциальности");
                return false;
            }

            return true;
        };

        // ВАЛИДАЦИЯ ПЕРЕД ОТПРАВКОЙ
        if (!validateForm()) {
            setIsDisabled(false);
            return;
        }

        notifyShowToast("info", 'Заявка отправлена');

        try {
            const res = await fetch("https://valsdigital.ru/api/notify", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    firstName: form.name,
                    lastName: form?.lastName || null,
                    phone: form.phone,
                    email: form.email,
                    agreement: true,
                    serviceId: params
                })
            });

            if (!res.ok) {
                notifyShowToast('error', "Произошла ошибка при отправке, попробуйте снова")
            }

            notifyShowToast('success', 'Спасибо, Ваша заявка успешно отправлена, в ближайшее время с вами свяжется наш менеджер')

            setForm({
                name: "",
                lastName: "",
                phone: "",
                email: "",
                agreement: true
            });
            if (isModal && closeModal && typeof closeModal === "function") {
                closeModal();
            }
        } catch (err) {
            console.error(err);
            notifyShowToast('error', "Произошла ошибка при отправке, попробуйте снова")
        } finally {
            setIsDisabled(false);
        }
    };

    return (
        <div className={`${isModal ? styles.formModal : styles.formWrapper}`}>
            {!isModal && <p className={styles.formTitle}>Заполните форму и получите консультацию!</p>}

            <form className={styles.form} onSubmit={handleSubmit}>

                <input type="text" name="name" placeholder="Имя *"
                       className={styles.input} required value={form.name} onChange={handleChange}
                />
                {isModal && <input type="text" name="lastName" placeholder="Фамилия *"
                                   className={styles.input} required value={form.lastName} onChange={handleChange}
                />
                }

                {/* Маска телефона */}
                <PhoneMask
                    value={form.phone}
                    onChange={(v) => handleChange(v, "phone")}
                />

                <input type="email" name="email" placeholder="E-mail"
                       className={styles.input} value={form.email} onChange={handleChange}
                />

                <div className={styles.checkboxGroup}>
                    <input type="checkbox" id="agreement" name="agreement"
                           required className={styles.checkbox} checked={form.agreement} onChange={handleChange}
                    />
                    <label htmlFor="agreement" className={styles.checkboxLabel}>
                        Я соглашаюсь и принимаю условия{" "}
                        <Link href="/privacy">политики конфиденциальности</Link>
                    </label>
                </div>

                <button type="submit" className={styles.submitButton} disabled={isDisabled}>
                    Отправить
                </button>
            </form>
        </div>
    );
};

export default Form;

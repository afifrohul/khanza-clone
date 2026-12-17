import { useEffect } from "react";
import { usePage } from "@inertiajs/react";
import { useTranslation } from "react-i18next";
import { type SharedData } from "@/types";

export function useSyncLocale() {
    const { locale } = usePage<SharedData>().props;
    const { i18n } = useTranslation();

    useEffect(() => {
        if (i18n.language !== locale) {
            void i18n.changeLanguage(locale);
        }

        document.documentElement.lang = locale;
    }, [locale, i18n]);
}

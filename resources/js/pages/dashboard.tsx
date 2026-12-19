import { Head, usePage } from "@inertiajs/react";
import { PlaceholderPattern } from "@/components/ui/placeholder-pattern";
import { dashboard } from "@/routes";
import { Button } from "../components/ui/button";
import type { SharedData } from "../types";
import { useTranslation } from "react-i18next";

export default function Dashboard() {
    const { locale } = usePage<SharedData>().props;
    const { t, i18n } = useTranslation(["common", "navigation"]);

    return (
        <>
            <Head title={t("navigation:dashboard")} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="space-y-2 p-4">
                    <p>Laravel Locale: {locale}</p>
                    <p>React Locale: {i18n.language}</p>

                    <Button>{t("actions.save")}</Button>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: "navigation:dashboard",
            href: dashboard(),
        },
    ],
};

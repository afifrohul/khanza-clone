import { Head } from "@inertiajs/react";
import type { Payer } from "../../types/data";
import { Separator } from "../../components/ui/separator";
import { FormPayer } from "./partials/formPayer";
import { useTranslation } from "react-i18next";

interface PayerEditProps {
    payer: Payer;
}

export default function Edit({ payer }: PayerEditProps) {
    const { t } = useTranslation("resources/payer");
    return (
        <>
            <Head title={t("pages.edit.title")} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <div>
                        <div className="space-y-0.5">
                            <p className="font-medium">
                                {t("pages.edit.title")}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {t("pages.edit.description")}
                            </p>
                        </div>
                        <Separator className="my-4" />
                        <FormPayer
                            initialData={payer}
                            submitUrl={`/payers/${payer.id}`}
                            method="put"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        {
            title: "resources/payer:pages.edit.title",
            href: "/payers/edit",
        },
    ],
};

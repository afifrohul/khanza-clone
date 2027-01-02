import { Head } from "@inertiajs/react";
import type { Medicine } from "../../types/data";
import { Separator } from "../../components/ui/separator";
import { useTranslation } from "react-i18next";
import { FormMedicine } from "./partials/formMedicine";

interface MedicineEditProps {
    medicine: Medicine;
}

export default function Edit({ medicine }: MedicineEditProps) {
    const { t } = useTranslation("resources/medicine");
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
                        <FormMedicine
                            initialData={medicine}
                            submitUrl={`/medicines/${medicine.id}`}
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
            title: "resources/medicine:pages.edit.title",
            href: "/medicines/edit",
        },
    ],
};

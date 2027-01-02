import { Head } from "@inertiajs/react";
import type { Poly } from "../../types/data";
import { Separator } from "../../components/ui/separator";
import { FormPoly } from "./partials/formPoly";
import { useTranslation } from "react-i18next";

interface PolyEditProps {
    poly: Poly;
}

export default function Edit({ poly }: PolyEditProps) {
    const { t } = useTranslation("resources/poly");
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
                        <FormPoly
                            initialData={poly}
                            submitUrl={`/polies/${poly.id}`}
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
            title: "resources/poly:pages.edit.title",
            href: "/polies/edit",
        },
    ],
};

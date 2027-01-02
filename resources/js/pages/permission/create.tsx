import { Head } from "@inertiajs/react";
import { Separator } from "../../components/ui/separator";
import { useTranslation } from "react-i18next";
import { FormPermission } from "./partials/formPermission";

export default function Create() {
    const { t } = useTranslation("resources/permission");

    return (
        <>
            <Head title={t("pages.create.title")} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <div>
                        <div className="space-y-0.5">
                            <p className="font-medium">
                                {t("pages.create.title")}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {t("pages.create.description")}
                            </p>
                        </div>
                        <Separator className="my-4" />
                        <FormPermission
                            submitUrl={`/permissions`}
                            method="post"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

Create.layout = {
    breadcrumbs: [
        {
            title: "resources/permission:pages.create.title",
            href: "/permissions/create",
        },
    ],
};

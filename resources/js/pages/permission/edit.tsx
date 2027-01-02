import { Head } from "@inertiajs/react";
import type { Permission } from "../../types/data";
import { Separator } from "../../components/ui/separator";
import { useTranslation } from "react-i18next";
import { FormPermission } from "./partials/formPermission";

interface PermissionEditProps {
    permission: Permission;
}

export default function Edit({ permission }: PermissionEditProps) {
    const { t } = useTranslation("resources/permission");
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
                        <FormPermission
                            initialData={permission}
                            submitUrl={`/permissions/${permission.id}`}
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
            title: "resources/permission:pages.edit.title",
            href: "/permissions/edit",
        },
    ],
};

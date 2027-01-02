import { Head } from "@inertiajs/react";
import type { Role } from "../../types/data";
import { Separator } from "../../components/ui/separator";
import { useTranslation } from "react-i18next";
import { FormRole } from "./partials/formRole";

interface RoleEditProps {
    role: Role;
    permissions: {
        id: number;
        label: string;
        value: string;
    }[];
}

export default function Edit({ role, permissions }: RoleEditProps) {
    const { t } = useTranslation("resources/role");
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
                        <FormRole
                            initialData={role}
                            submitUrl={`/roles/${role.id}`}
                            method="put"
                            permissions={permissions}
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
            title: "resources/role:pages.edit.title",
            href: "/roles/edit",
        },
    ],
};

import { Head } from "@inertiajs/react";
import { Separator } from "../../components/ui/separator";
import { useTranslation } from "react-i18next";
import { FormRole } from "./partials/formRole";

interface UserCreateProps {
    permissions: {
        id: number;
        label: string;
        value: string;
    }[];
}

export default function Create({ permissions }: UserCreateProps) {
    const { t } = useTranslation("resources/role");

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
                        <FormRole
                            submitUrl={`/roles`}
                            method="post"
                            permissions={permissions}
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
            title: "resources/role:pages.create.title",
            href: "/roles/create",
        },
    ],
};

import { Head } from "@inertiajs/react";
import type { Poly, User } from "../../types/data";
import { Separator } from "../../components/ui/separator";
import { useTranslation } from "react-i18next";
import { FormUser } from "./partials/formUser";

interface UserEditProps {
    user: User;
    roles: {
        id: number;
        label: string;
        value: string;
    }[];
}

export default function Edit({ user, roles }: UserEditProps) {
    const { t } = useTranslation("resources/user");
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
                        <FormUser
                            initialData={user}
                            submitUrl={`/users/${user.id}`}
                            method="put"
                            roles={roles}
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
            title: "resources/user:pages.edit.title",
            href: "/users/edit",
        },
    ],
};

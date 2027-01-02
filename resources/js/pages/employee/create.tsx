import { Head } from "@inertiajs/react";
import { Separator } from "../../components/ui/separator";
import { FormEmployee } from "./partials/formEmployee";
import { useTranslation } from "react-i18next";
import type { EmployeePosition, User } from "../../types/data";

interface EmployeeCreateProps {
    users: User[];
    employeePositions: EmployeePosition[];
}

export default function Create({
    users,
    employeePositions,
}: EmployeeCreateProps) {
    const { t } = useTranslation("resources/employee");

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
                        <FormEmployee
                            submitUrl={`/employees`}
                            method="post"
                            users={users}
                            employeePositions={employeePositions}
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
            title: "resources/employee:pages.create.title",
            href: "/employees/create",
        },
    ],
};

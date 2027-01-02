import { Head } from "@inertiajs/react";
import type { Employee, EmployeePosition, User } from "../../types/data";
import { Separator } from "../../components/ui/separator";
import { FormEmployee } from "./partials/formEmployee";
import { useTranslation } from "react-i18next";

interface EmployeeEditProps {
    employee: Employee;
    users: User[];
    employeePositions: EmployeePosition[];
}

export default function Edit({
    employee,
    users,
    employeePositions,
}: EmployeeEditProps) {
    const { t } = useTranslation("resources/employee");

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
                        <FormEmployee
                            initialData={employee}
                            submitUrl={`/employees/${employee.id}`}
                            method="put"
                            users={users}
                            employeePositions={employeePositions}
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
            title: "resources/employee:pages.edit.title",
            href: "/employees/edit",
        },
    ],
};

import { Head } from "@inertiajs/react";
import type { EmployeePosition } from "../../types/data";
import { Separator } from "../../components/ui/separator";
import { FormEmployeePosition } from "./partials/formEmployeePosition";
import { useTranslation } from "react-i18next";

interface EmployeePositionEditProps {
    employee_position: EmployeePosition;
}

export default function Edit({ employee_position }: EmployeePositionEditProps) {
    const { t } = useTranslation("resources/employeePosition");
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
                        <FormEmployeePosition
                            initialData={employee_position}
                            submitUrl={`/employee-positions/${employee_position.id}`}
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
            title: "resources/employeePosition:pages.edit.title",
            href: "/employee-positions/edit",
        },
    ],
};

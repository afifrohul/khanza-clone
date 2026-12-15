import { Head } from "@inertiajs/react";
import type { EmployeePosition } from "../../types/data";
import { Separator } from "../../components/ui/separator";
import { FormEmployeePosition } from "./partials/formEmployeePosition";

interface EmployeePositionEditProps {
    employee_position: EmployeePosition;
}

export default function Edit({ employee_position }: EmployeePositionEditProps) {
    return (
        <>
            <Head title="Edit Employee Position" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4">
                    <div>
                        <p className="font-medium">Edit Employee Position</p>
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
            title: "Employee Position",
            href: "/employee-positions/edit",
        },
    ],
};

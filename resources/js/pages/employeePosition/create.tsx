import { Head } from "@inertiajs/react";
import { Separator } from "../../components/ui/separator";
import { FormEmployeePosition } from "./partials/formEmployeePosition";

export default function Create() {
    return (
        <>
            <Head title="Create Employee Position" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4">
                    <div>
                        <p className="font-medium">Create Employee Position</p>
                        <Separator className="my-4" />
                        <FormEmployeePosition
                            submitUrl={`/employee-positions`}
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
            title: "Create Employee Position",
            href: "/employee-positions/create",
        },
    ],
};

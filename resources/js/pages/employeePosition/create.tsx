import { Head } from "@inertiajs/react";
import { Separator } from "../../components/ui/separator";
import { FormEmployeePosition } from "./partials/formEmployeePosition";
import { useTranslation } from "react-i18next";

export default function Create() {
    const { t } = useTranslation("resources/employeePosition");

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
            title: "resources/employeePosition:pages.create.title",
            href: "/employee-positions/create",
        },
    ],
};

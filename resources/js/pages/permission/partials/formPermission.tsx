import type { Permission } from "../../../types/data";
import { Button } from "@/components/ui/button";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { router, useForm } from "@inertiajs/react";
import { useTranslation } from "react-i18next";

interface FormPermissionProps {
    initialData?: Permission;
    method?: "post" | "put";
    submitUrl: string;
}

export function FormPermission({
    initialData,
    submitUrl,
    method,
}: FormPermissionProps) {
    const { t } = useTranslation(["resources/permission", "common"]);

    const { data, setData, post, put, processing, errors } = useForm({
        name: initialData?.name || "",
    });

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (method === "post") {
            post(submitUrl);
        } else {
            put(submitUrl);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <FieldGroup>
                <FieldGroup className="grid gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="name"
                            className={`${errors.name ? "text-destructive" : ""}`}
                        >
                            {t("form.name.label")}
                        </FieldLabel>
                        <FieldDescription className="text-xs">
                            {t("form.name.description")}
                        </FieldDescription>
                        <Input
                            id="name"
                            type="text"
                            name="name"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            placeholder={t("form.name.placeholder")}
                            autoComplete="off"
                            className={`${errors.name ? "border-destructive" : ""}`}
                            required
                        />
                        {errors.name && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.name}
                            </FieldDescription>
                        )}
                    </Field>
                </FieldGroup>
            </FieldGroup>
            <div className="mt-4 flex justify-end gap-2">
                <Button
                    type="button"
                    variant="outline"
                    disabled={processing}
                    onClick={() => router.get("/permissions")}
                >
                    {t("common:actions.cancel")}
                </Button>
                <Button type="submit" disabled={processing}>
                    {processing
                        ? t("common:actions.loading")
                        : method === "post"
                          ? t("common:actions.create")
                          : t("common:actions.save")}
                </Button>
            </div>
        </form>
    );
}

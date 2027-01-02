import type { Role } from "../../../types/data";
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
import { MultiSelect } from "../../../components/multi-select";

interface FormRoleProps {
    initialData?: Role;
    method?: "post" | "put";
    submitUrl: string;
    permissions: {
        id: number;
        label: string;
        value: string;
    }[];
}

export function FormRole({
    initialData,
    submitUrl,
    method,
    permissions,
}: FormRoleProps) {
    const { t } = useTranslation(["resources/role", "common"]);

    const { data, setData, post, put, processing, errors } = useForm({
        name: initialData?.name || "",
        permissions: initialData?.permissions || ([] as string[]),
    });

    console.log(data.permissions);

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
                <FieldGroup className="grid gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="permissions"
                            className={`${errors.permissions ? "text-destructive" : ""}`}
                        >
                            {t("form.permissions.label")}
                        </FieldLabel>
                        <MultiSelect
                            options={permissions}
                            onValueChange={(value) =>
                                setData("permissions", value)
                            }
                            defaultValue={data.permissions.map((permission) =>
                                typeof permission === "string"
                                    ? permission
                                    : permission.name,
                            )}
                            placeholder={t("form.permissions.placeholder")}
                            maxCount={8}
                            className=""
                        />
                        {errors.permissions && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.permissions}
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
                    onClick={() => router.get("/roles")}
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

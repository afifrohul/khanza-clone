import type { User } from "../../../types/data";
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

interface FormUserProps {
    initialData?: User;
    method?: "post" | "put";
    submitUrl: string;
    roles: {
        id: number;
        label: string;
        value: string;
    }[];
}

export function FormUser({
    initialData,
    submitUrl,
    method,
    roles,
}: FormUserProps) {
    const { t } = useTranslation(["resources/user", "common"]);

    const { data, setData, post, put, processing, errors } = useForm({
        name: initialData?.name || "",
        email: initialData?.email || "",
        password: initialData?.password || "",
        roles: initialData?.roles || ([] as string[]),
    });

    console.log(data.roles)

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
                <FieldGroup className="grid grid-cols-3 gap-4">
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
                    <Field>
                        <FieldLabel
                            htmlFor="email"
                            className={`${errors.email ? "text-destructive" : ""}`}
                        >
                            {t("form.email.label")}
                        </FieldLabel>
                        <Input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            placeholder={t("form.email.placeholder")}
                            autoComplete="off"
                            className={`${errors.email ? "border-destructive" : ""}`}
                            required
                        />
                        {errors.email && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.email}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="password"
                            className={`${errors.password ? "text-destructive" : ""}`}
                        >
                            {t("form.password.label")}
                        </FieldLabel>
                        <Input
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            placeholder={t("form.password.placeholder")}
                            autoComplete="off"
                            className={`${errors.password ? "border-destructive" : ""}`}
                        />
                        {errors.password && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.password}
                            </FieldDescription>
                        )}
                    </Field>
                </FieldGroup>
                <FieldGroup className="grid gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="roles"
                            className={`${errors.roles ? "text-destructive" : ""}`}
                        >
                            {t("form.roles.label")}
                        </FieldLabel>
                        <MultiSelect
                            options={roles}
                            onValueChange={(value) => setData("roles", value)}
                            defaultValue={data.roles.map((role) =>
                                typeof role === "string" ? role : role.name,
                            )}
                            placeholder={t("form.roles.placeholder")}
                            maxCount={8}
                        />
                        {errors.roles && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.roles}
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
                    onClick={() => router.get("/users")}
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

import type { Medicine } from "../../../types/data";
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

interface FormMedicineProps {
    initialData?: Medicine;
    method?: "post" | "put";
    submitUrl: string;
}

export function FormMedicine({
    initialData,
    submitUrl,
    method,
}: FormMedicineProps) {
    const { t } = useTranslation(["resources/medicine", "common"]);

    const { data, setData, post, put, processing, errors } = useForm({
        name: initialData?.name || "",
        unit: initialData?.unit || "",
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
                <FieldGroup className="grid grid-cols-2 gap-4">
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
                            htmlFor="unit"
                            className={`${errors.unit ? "text-destructive" : ""}`}
                        >
                            {t("form.unit.label")}
                        </FieldLabel>
                        <Input
                            id="unit"
                            type="text"
                            name="unit"
                            value={data.unit}
                            onChange={(e) => setData("unit", e.target.value)}
                            placeholder={t("form.unit.placeholder")}
                            autoComplete="off"
                            className={`${errors.unit ? "border-destructive" : ""}`}
                            required
                        />
                        {errors.unit && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.unit}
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
                    onClick={() => router.get("/medicines")}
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

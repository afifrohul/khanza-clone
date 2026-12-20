import type { EmployeePosition, Poly } from "../../../types/data";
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../../components/ui/select";

interface FormPolyProps {
    initialData?: Poly;
    method?: "post" | "put";
    submitUrl: string;
}

export function FormPoly({ initialData, submitUrl, method }: FormPolyProps) {
    const { t } = useTranslation(["resources/poly", "common"]);

    const { data, setData, post, put, processing, errors } = useForm({
        kode_unit: initialData?.kode_unit || "",
        nama_unit: initialData?.nama_unit || "",
        is_active: initialData?.is_active || "",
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
                <FieldGroup className="grid grid-cols-3 gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="kode_unit"
                            className={`${errors.kode_unit ? "text-destructive" : ""}`}
                        >
                            {t("form.kode_unit.label")}
                        </FieldLabel>
                        <Input
                            id="kode_unit"
                            type="text"
                            name="kode_unit"
                            value={data.kode_unit}
                            onChange={(e) =>
                                setData("kode_unit", e.target.value)
                            }
                            placeholder={t("form.kode_unit.placeholder")}
                            autoComplete="off"
                            className={`${errors.kode_unit ? "border-destructive" : ""}`}
                            required
                        />
                        {errors.kode_unit && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.kode_unit}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="nama_unit"
                            className={`${errors.nama_unit ? "text-destructive" : ""}`}
                        >
                            {t("form.nama_unit.label")}
                        </FieldLabel>
                        <Input
                            id="nama_unit"
                            type="text"
                            name="nama_unit"
                            value={data.nama_unit}
                            onChange={(e) =>
                                setData("nama_unit", e.target.value)
                            }
                            placeholder={t("form.nama_unit.placeholder")}
                            autoComplete="off"
                            className={`${errors.nama_unit ? "border-destructive" : ""}`}
                            required
                        />
                        {errors.nama_unit && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.nama_unit}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="is_active"
                            className={`${errors.is_active ? "text-destructive" : ""}`}
                        >
                            {t("form.is_active.label")}
                        </FieldLabel>
                        <Select
                            value={String(data.is_active)}
                            onValueChange={(value) =>
                                setData("is_active", value)
                            }
                        >
                            <SelectTrigger id="is_active" className="w-full">
                                <SelectValue
                                    placeholder={t(
                                        "form.is_active.placeholder",
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent position="item-aligned">
                                <SelectItem value="1">
                                    {t("columns.is_active.value.1")}
                                </SelectItem>
                                <SelectItem value="0">
                                    {t("columns.is_active.value.0")}
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </Field>
                </FieldGroup>
            </FieldGroup>
            <div className="mt-4 flex justify-end gap-2">
                <Button
                    type="button"
                    variant="outline"
                    disabled={processing}
                    onClick={() => router.get("/polies")}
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

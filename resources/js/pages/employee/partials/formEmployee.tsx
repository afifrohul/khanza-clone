import type { Employee, EmployeePosition, User } from "../../../types/data";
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
} from "@/components/ui/select";
import { Separator } from "../../../components/ui/separator";

interface FormEmployeeProps {
    initialData?: Employee;
    method?: "post" | "put";
    submitUrl: string;
    users: User[];
    employeePositions: EmployeePosition[];
}

export function FormEmployee({
    initialData,
    submitUrl,
    method,
    users,
    employeePositions,
}: FormEmployeeProps) {
    const { t } = useTranslation(["resources/employee", "common"]);

    const { data, setData, post, put, processing, errors } = useForm({
        user_id:
            initialData?.user_id == undefined
                ? ""
                : String(initialData?.user_id),
        employee_position_id:
            initialData?.employee_position_id == undefined
                ? ""
                : String(initialData?.employee_position_id),

        gelar_depan: initialData?.gelar_depan || "",
        gelar_belakang: initialData?.gelar_belakang || "",
        no_telp: initialData?.no_telp || "",
        alamat: initialData?.alamat || "",
        jenis_kelamin: initialData?.jenis_kelamin || "",
        is_active: initialData?.is_active || "",

        nip: initialData?.employee_medical_personnel.nip || "",
        nik: initialData?.employee_medical_personnel.nik || "",
        no_str: initialData?.employee_medical_personnel.no_str || "",
        no_sip: initialData?.employee_medical_personnel.no_sip || "",
        kode_dpjp_bpjs:
            initialData?.employee_medical_personnel.kode_dpjp_bpjs || "",
        ihs_practitioner_id:
            initialData?.employee_medical_personnel.ihs_practitioner_id || "",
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
                        <FieldLabel htmlFor="user">
                            {t("form.user.label")}
                        </FieldLabel>
                        <Select
                            value={data.user_id}
                            onValueChange={(value) => setData("user_id", value)}
                        >
                            <SelectTrigger id="user" className="w-full">
                                <SelectValue
                                    placeholder={t("form.user.placeholder")}
                                />
                            </SelectTrigger>
                            <SelectContent position="item-aligned">
                                {users?.map((item) => (
                                    <SelectItem
                                        key={item.id}
                                        value={String(item.id)}
                                    >
                                        {item.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FieldDescription>
                            {t("form.user.note")}
                        </FieldDescription>
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="jabatan">
                            {t("form.jabatan.label")}
                        </FieldLabel>
                        <Select
                            value={data.employee_position_id}
                            onValueChange={(value) =>
                                setData("employee_position_id", value)
                            }
                        >
                            <SelectTrigger id="jabatan" className="w-full">
                                <SelectValue
                                    placeholder={t("form.jabatan.placeholder")}
                                />
                            </SelectTrigger>
                            <SelectContent position="item-aligned">
                                {employeePositions?.map((item) => (
                                    <SelectItem
                                        key={item.id}
                                        value={String(item.id)}
                                    >
                                        {item.nama_posisi}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FieldDescription>
                            {t("form.jabatan.note")}
                        </FieldDescription>
                    </Field>
                </FieldGroup>
                <FieldGroup className="grid grid-cols-3 gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="gelar_depan"
                            className={`${errors.gelar_depan ? "text-destructive" : ""}`}
                        >
                            {t("form.gelar_depan.label")}
                            <span className="font-light">
                                ({t("common:optional")})
                            </span>
                        </FieldLabel>
                        <Input
                            id="gelar_depan"
                            type="text"
                            name="gelar_depan"
                            value={data.gelar_depan}
                            onChange={(e) =>
                                setData("gelar_depan", e.target.value)
                            }
                            placeholder={t("form.gelar_depan.placeholder")}
                            autoComplete="off"
                            className={`${errors.gelar_depan ? "border-destructive" : ""}`}
                        />
                        {errors.gelar_depan && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.gelar_depan}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="gelar_belakang"
                            className={`${errors.gelar_belakang ? "text-destructive" : ""}`}
                        >
                            {t("form.gelar_belakang.label")}
                            <span className="font-light">
                                ({t("common:optional")})
                            </span>
                        </FieldLabel>
                        <Input
                            id="gelar_belakang"
                            type="text"
                            name="gelar_belakang"
                            value={data.gelar_belakang}
                            onChange={(e) =>
                                setData("gelar_belakang", e.target.value)
                            }
                            placeholder={t("form.gelar_belakang.placeholder")}
                            autoComplete="off"
                            className={`${errors.gelar_belakang ? "border-destructive" : ""}`}
                        />
                        {errors.gelar_belakang && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.gelar_belakang}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="no_telp"
                            className={`${errors.no_telp ? "text-destructive" : ""}`}
                        >
                            {t("form.no_telp.label")}
                        </FieldLabel>
                        <Input
                            id="no_telp"
                            type="text"
                            name="no_telp"
                            value={data.no_telp}
                            onChange={(e) => setData("no_telp", e.target.value)}
                            placeholder={t("form.no_telp.placeholder")}
                            autoComplete="off"
                            className={`${errors.no_telp ? "border-destructive" : ""}`}
                        />
                        {errors.no_telp && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.no_telp}
                            </FieldDescription>
                        )}
                    </Field>
                </FieldGroup>
                <FieldGroup className="grid gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="alamat"
                            className={`${errors.alamat ? "text-destructive" : ""}`}
                        >
                            {t("form.alamat.label")}
                        </FieldLabel>
                        <Input
                            id="alamat"
                            type="text"
                            name="alamat"
                            value={data.alamat}
                            onChange={(e) => setData("alamat", e.target.value)}
                            placeholder={t("form.alamat.placeholder")}
                            autoComplete="off"
                            className={`${errors.alamat ? "border-destructive" : ""}`}
                        />
                        {errors.alamat && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.alamat}
                            </FieldDescription>
                        )}
                    </Field>
                </FieldGroup>
                <FieldGroup className="grid grid-cols-2 gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="jenis_kelamin"
                            className={`${errors.jenis_kelamin ? "text-destructive" : ""}`}
                        >
                            {t("form.jenis_kelamin.label")}
                        </FieldLabel>
                        <Select
                            value={data.jenis_kelamin}
                            onValueChange={(value) =>
                                setData("jenis_kelamin", value)
                            }
                        >
                            <SelectTrigger
                                id="jenis_kelamin"
                                className="w-full"
                            >
                                <SelectValue
                                    placeholder={t(
                                        "form.jenis_kelamin.placeholder",
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent position="item-aligned">
                                <SelectItem value="L">
                                    {t("columns.jenis_kelamin.value.L")}
                                </SelectItem>
                                <SelectItem value="P">
                                    {t("columns.jenis_kelamin.value.P")}
                                </SelectItem>
                            </SelectContent>
                        </Select>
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
                <Separator />
                <FieldGroup className="grid grid-cols-3 gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="nip"
                            className={`${errors.nip ? "text-destructive" : ""}`}
                        >
                            {t("form.nip.label")}
                            <span className="font-light">
                                ({t("common:optional")})
                            </span>
                        </FieldLabel>
                        <Input
                            id="nip"
                            type="text"
                            name="nip"
                            value={data.nip}
                            onChange={(e) => setData("nip", e.target.value)}
                            placeholder={t("form.nip.placeholder")}
                            autoComplete="off"
                            className={`${errors.nip ? "border-destructive" : ""}`}
                        />
                        {errors.nip && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.nip}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="nik"
                            className={`${errors.nik ? "text-destructive" : ""}`}
                        >
                            {t("form.nik.label")}
                            <span className="font-light">
                                ({t("common:optional")})
                            </span>
                        </FieldLabel>
                        <Input
                            id="nik"
                            type="text"
                            name="nik"
                            value={data.nik}
                            onChange={(e) => setData("nik", e.target.value)}
                            placeholder={t("form.nik.placeholder")}
                            autoComplete="off"
                            className={`${errors.nik ? "border-destructive" : ""}`}
                        />
                        {errors.nik && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.nik}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="no_str"
                            className={`${errors.no_str ? "text-destructive" : ""}`}
                        >
                            {t("form.no_str.label")}
                            <span className="font-light">
                                ({t("common:optional")})
                            </span>
                        </FieldLabel>
                        <Input
                            id="no_str"
                            type="text"
                            name="no_str"
                            value={data.no_str}
                            onChange={(e) => setData("no_str", e.target.value)}
                            placeholder={t("form.no_str.placeholder")}
                            autoComplete="off"
                            className={`${errors.no_str ? "border-destructive" : ""}`}
                        />
                        {errors.no_str && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.no_str}
                            </FieldDescription>
                        )}
                    </Field>
                </FieldGroup>
                <FieldGroup className="grid grid-cols-3 gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="no_sip"
                            className={`${errors.no_sip ? "text-destructive" : ""}`}
                        >
                            {t("form.no_sip.label")}
                            <span className="font-light">
                                ({t("common:optional")})
                            </span>
                        </FieldLabel>
                        <Input
                            id="no_sip"
                            type="text"
                            name="no_sip"
                            value={data.no_sip}
                            onChange={(e) => setData("no_sip", e.target.value)}
                            placeholder={t("form.no_sip.placeholder")}
                            autoComplete="off"
                            className={`${errors.no_sip ? "border-destructive" : ""}`}
                        />
                        {errors.no_sip && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.no_sip}
                            </FieldDescription>
                        )}
                    </Field>

                    <Field>
                        <FieldLabel
                            htmlFor="kode_dpjp_bpjs"
                            className={`${errors.kode_dpjp_bpjs ? "text-destructive" : ""}`}
                        >
                            {t("form.kode_dpjp_bpjs.label")}
                            <span className="font-light">
                                ({t("common:optional")})
                            </span>
                        </FieldLabel>
                        <Input
                            id="kode_dpjp_bpjs"
                            type="text"
                            name="kode_dpjp_bpjs"
                            value={data.kode_dpjp_bpjs}
                            onChange={(e) =>
                                setData("kode_dpjp_bpjs", e.target.value)
                            }
                            placeholder={t("form.kode_dpjp_bpjs.placeholder")}
                            autoComplete="off"
                            className={`${errors.kode_dpjp_bpjs ? "border-destructive" : ""}`}
                        />
                        {errors.kode_dpjp_bpjs && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.kode_dpjp_bpjs}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="ihs_practitioner_id"
                            className={`${errors.ihs_practitioner_id ? "text-destructive" : ""}`}
                        >
                            {t("form.ihs_practitioner_id.label")}
                            <span className="font-light">
                                ({t("common:optional")})
                            </span>
                        </FieldLabel>
                        <Input
                            id="ihs_practitioner_id"
                            type="text"
                            name="ihs_practitioner_id"
                            value={data.ihs_practitioner_id}
                            onChange={(e) =>
                                setData("ihs_practitioner_id", e.target.value)
                            }
                            placeholder={t(
                                "form.ihs_practitioner_id.placeholder",
                            )}
                            autoComplete="off"
                            className={`${errors.ihs_practitioner_id ? "border-destructive" : ""}`}
                        />
                        {errors.ihs_practitioner_id && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.ihs_practitioner_id}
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
                    onClick={() => router.get("/employees")}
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

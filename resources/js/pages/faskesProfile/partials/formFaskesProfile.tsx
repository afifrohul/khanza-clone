import type { FaskesProfile } from "../../../types/data";
import { Button } from "@/components/ui/button";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { router, useForm } from "@inertiajs/react";
import { Asterisk } from "lucide-react";

interface FormFaskesProfileProps {
    initialData?: FaskesProfile;
    method?: "put";
    submitUrl: string;
}

export function FormFaskesProfile({
    initialData,
    submitUrl,
    method = "put",
}: FormFaskesProfileProps) {
    const { data, setData, put, processing, errors } = useForm({
        nama_faskes: initialData?.nama_faskes || "",
        alamat: initialData?.alamat || "",
        kota: initialData?.kota || "",
        provinsi: initialData?.provinsi || "",
        email: initialData?.email || "",
        no_telp: initialData?.no_telp || "",
        kode_faskes_bpjs: initialData?.kode_faskes_bpjs || "",
        kode_faskes_kemenkes: initialData?.kode_faskes_kemenkes || "",
        ihs_organization_id: initialData?.ihs_organization_id || "",
    });

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        put(submitUrl);
    };

    return (
        <form onSubmit={handleSubmit}>
            <FieldGroup>
                <FieldGroup className="grid grid-cols-3 gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="name"
                            className={`${errors.nama_faskes ? "text-destructive" : ""}`} 
                        >
                            Nama Faskes
                        </FieldLabel>
                        <Input
                            id="nama_faskes"
                            type="text"
                            name="nama_faskes"
                            value={data.nama_faskes}
                            onChange={(e) =>
                                setData("nama_faskes", e.target.value)
                            }
                            placeholder="Masukkan nama faskes"
                            autoComplete="off"
                            className={`${errors.nama_faskes ? "border-destructive" : ""}`}
                            required
                        />
                        {errors.nama_faskes && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.nama_faskes}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="name"
                            className={`${errors.email ? "text-destructive" : ""}`}
                         >
                            Email
                        </FieldLabel>
                        <Input
                            id="email"
                            type="text"
                            name="email"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            placeholder="Masukkan nama faskes"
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
                            htmlFor="name"
                            className={`${errors.no_telp ? "text-destructive" : ""}`}
                         >
                            No. Telepon
                        </FieldLabel>
                        <Input
                            id="no_telp"
                            type="text"
                            name="no_telp"
                            value={data.no_telp}
                            onChange={(e) => setData("no_telp", e.target.value)}
                            placeholder="Masukkan nama faskes"
                            autoComplete="off"
                            className={`${errors.no_telp ? "border-destructive" : ""}`}
                             required
                        />
                        {errors.no_telp && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.no_telp}
                            </FieldDescription>
                        )}
                    </Field>
                </FieldGroup>
                <FieldGroup className="grid grid-cols-3 gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="name"
                            className={`${errors.alamat ? "text-destructive" : ""}`}
                         >
                            Alamat
                        </FieldLabel>
                        <Input
                            id="alamat"
                            type="text"
                            name="alamat"
                            value={data.alamat}
                            onChange={(e) => setData("alamat", e.target.value)}
                            placeholder="Masukkan nama faskes"
                            autoComplete="off"
                            className={`${errors.alamat ? "border-destructive" : ""}`}
                             required
                        />
                        {errors.alamat && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.alamat}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="name"
                            className={`${errors.kota ? "text-destructive" : ""}`}
                         >
                            Kota
                        </FieldLabel>
                        <Input
                            id="kota"
                            type="text"
                            name="kota"
                            value={data.kota}
                            onChange={(e) => setData("kota", e.target.value)}
                            placeholder="Masukkan nama faskes"
                            autoComplete="off"
                            className={`${errors.kota ? "border-destructive" : ""}`}
                             required
                        />
                        {errors.kota && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.kota}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="name"
                            className={`${errors.provinsi ? "text-destructive" : ""}`}
                         >
                            Provinsi
                        </FieldLabel>
                        <Input
                            id="provinsi"
                            type="text"
                            name="provinsi"
                            value={data.provinsi}
                            onChange={(e) =>
                                setData("provinsi", e.target.value)
                            }
                            placeholder="Masukkan nama faskes"
                            autoComplete="off"
                            className={`${errors.provinsi ? "border-destructive" : ""}`}
                             required
                        />
                        {errors.provinsi && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.provinsi}
                            </FieldDescription>
                        )}
                    </Field>
                </FieldGroup>
                <FieldGroup className="grid grid-cols-3 gap-4">
                    <Field>
                        <FieldLabel
                            htmlFor="name"
                            className={`${errors.kode_faskes_bpjs ? "text-destructive" :  ""}`}
                        >
                            Kode Faskes BPJS{" "}
                            <span className="font-light">(opsional)</span>
                        </FieldLabel>
                        <Input
                            id="kode_faskes_bpjs"
                            type="text"
                            name="kode_faskes_bpjs"
                            value={data.kode_faskes_bpjs}
                            onChange={(e) =>
                                setData("kode_faskes_bpjs", e.target.value)
                            }
                            placeholder="Masukkan nama faskes"
                            autoComplete="off"
                            className={`${errors.kode_faskes_bpjs ? "border-destructive"  : ""}`}
                            required
                        />
                        {errors.kode_faskes_bpjs && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.kode_faskes_bpjs}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="name"
                            className={`${errors.kode_faskes_kemenkes ? "text-destructive " : ""}`}
                        >
                            Kode Faskes Kemenkes{" "}
                            <span className="font-light">(opsional)</span>
                        </FieldLabel>
                        <Input
                            id="kode_faskes_kemenkes"
                            type="text"
                            name="kode_faskes_kemenkes"
                            value={data.kode_faskes_kemenkes}
                            onChange={(e) =>
                                setData("kode_faskes_kemenkes", e.target.value)
                            }
                            placeholder="Masukkan nama faskes"
                            autoComplete="off"
                            className={`${errors.kode_faskes_kemenkes ? "border-destructi ve" : ""}`}
                            required
                        />
                        {errors.kode_faskes_kemenkes && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.kode_faskes_kemenkes}
                            </FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel
                            htmlFor="name"
                            className={`${errors.ihs_organization_id ? "text-destructive"  : ""}`}
                        >
                            IHS Organization ID{" "}
                            <span className="font-light">(opsional)</span>
                        </FieldLabel>
                        <Input
                            id="ihs_organization_id"
                            type="text"
                            name="ihs_organization_id"
                            value={data.ihs_organization_id}
                            onChange={(e) =>
                                setData("ihs_organization_id", e.target.value)
                            }
                            placeholder="Masukkan nama faskes"
                            autoComplete="off"
                            className={`${errors.ihs_organization_id ? "border-destructiv e" : ""}`}
                            required
                        />
                        {errors.ihs_organization_id && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.ihs_organization_id}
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
                    onClick={() => router.get("/faskes-profiles")}
                >
                    Cancel
                </Button>
                <Button type="submit" disabled={processing}>
                    {processing ? "Saving..." : "Update"}
                </Button>
            </div>
        </form>
    );
}

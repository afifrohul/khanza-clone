import type { EmployeePosition } from '../../../types/data';
import { Button } from '@/components/ui/button';
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { router, useForm } from '@inertiajs/react';

interface FormEmployeePositionProps {
    initialData?: EmployeePosition;
    method?: 'post' | 'put';
    submitUrl: string;
}

export function FormEmployeePosition({
    initialData,
    submitUrl,
    method,
}: FormEmployeePositionProps) {
    const { data, setData, post, put, processing, errors } = useForm({
        nama_posisi: initialData?.nama_posisi || '',
    });

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (method === 'post') {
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
                            className={`${errors.nama_posisi ? 'text-destructive' : ''}`}
                        >
                            Nama Jabatan
                        </FieldLabel>
                        <Input
                            id="nama_posisi"
                            type="text"
                            name="nama_posisi"
                            value={data.nama_posisi}
                            onChange={(e) =>
                                setData('nama_posisi', e.target.value)
                            }
                            placeholder="Masukkan nama jabatan pegawai"
                            autoComplete="off"
                            className={`${errors.nama_posisi ? 'border-destructive' : ''}`}
                            required
                        />
                        {errors.nama_posisi && (
                            <FieldDescription className="text-xs text-destructive">
                                {errors.nama_posisi}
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
                    onClick={() => router.get('/employee-positions')}
                >
                    Batal
                </Button>
                <Button type="submit" disabled={processing}>
                    {processing
                        ? 'Menyimpan...'
                        : method === 'post'
                          ? 'Tambah'
                          : 'Simpan Perubahan'}
                </Button>
            </div>
        </form>
    );
}

import { Head } from "@inertiajs/react";
import type { FaskesProfile } from "../../types/data";
import EditButton from "../../components/button/edit-button";

interface FaskesProfileIndexProps {
    faskes_profile: FaskesProfile;
}

export default function Index({ faskes_profile }: FaskesProfileIndexProps) {
    return (
        <>
            <Head title="Profil Faskes" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <div className="flex justify-between">
                        <div>
                            <img
                                src={`/assets/${faskes_profile.logo}`}
                                alt="Logo fasilitas kesehatan"
                                className="h-20 border p-2"
                            />
                            <div className="mt-4 text-sm">
                                <table>
                                    <tbody>
                                        <tr>
                                            <td className="w-64 text-muted-foreground">
                                                Nama Faskes:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.nama_faskes}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="w-64 text-muted-foreground">
                                                Alamat:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.alamat}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="w-64 text-muted-foreground">
                                                Kota:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.kota}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="w-64 text-muted-foreground">
                                                Provinsi:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.provinsi}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="w-64 text-muted-foreground">
                                                No Telpon:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.no_telp}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="w-64 text-muted-foreground">
                                                Email:
                                            </td>
                                            <td className="font-medium">
                                                {faskes_profile.email}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="w-64 text-muted-foreground">
                                                Kode Faskes BPJS:
                                            </td>
                                            <td className="font-medium">
                                                {
                                                    faskes_profile.kode_faskes_bpjs
                                                }
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="w-64 text-muted-foreground">
                                                Kode Faskes Kemenkes:
                                            </td>
                                            <td className="font-medium">
                                                {
                                                    faskes_profile.kode_faskes_kemenkes
                                                }
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="w-64 text-muted-foreground">
                                                ID Organisasi IHS:
                                            </td>
                                            <td className="font-medium">
                                                {
                                                    faskes_profile.ihs_organization_id
                                                }
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <EditButton
                            url={`/faskes-profiles/${faskes_profile.id}/edit`}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: "Profil Faskes",
            href: "/faskes-profiles",
        },
    ],
};

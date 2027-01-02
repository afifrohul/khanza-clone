import { Head } from "@inertiajs/react";
import type { FaskesProfile } from "../../types/data";
import { Separator } from "../../components/ui/separator";
import { FormFaskesProfile } from "./partials/formFaskesProfile";

interface FaskesProfileEditProps {
    faskes_profile: FaskesProfile;
}

export default function Edit({ faskes_profile }: FaskesProfileEditProps) {
    return (
        <>
            <Head title="Ubah Profil Faskes" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <div>
                        <p className="font-medium">Ubah Profil Faskes</p>
                        <Separator className="my-4" />
                        <FormFaskesProfile
                            initialData={faskes_profile}
                            submitUrl={`/faskes-profiles/${faskes_profile.id}`}
                            method="put"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        {
            title: "Ubah Profil Faskes",
            href: "/faskes-profiles/edit",
        },
    ],
};

import { Head } from "@inertiajs/react";
import type { Payer, PaymentMethod } from "../../types/data";
import { Separator } from "../../components/ui/separator";
import { useTranslation } from "react-i18next";
import { FormPaymentMethod } from "./partials/formPaymentMethod";

interface PayerEditProps {
    payment_method: PaymentMethod;
}

export default function Edit({ payment_method }: PayerEditProps) {
    const { t } = useTranslation("resources/paymentMethod");
    return (
        <>
            <Head title={t("pages.edit.title")} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="border p-4 bg-card">
                    <div>
                        <div className="space-y-0.5">
                            <p className="font-medium">
                                {t("pages.edit.title")}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {t("pages.edit.description")}
                            </p>
                        </div>
                        <Separator className="my-4" />
                        <FormPaymentMethod
                            initialData={payment_method}
                            submitUrl={`/payment-methods/${payment_method.id}`}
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
            title: "resources/payer:pages.edit.title",
            href: "/payment-methods/edit",
        },
    ],
};

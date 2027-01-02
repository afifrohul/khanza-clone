import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { router } from "@inertiajs/react";
import { Trash } from "lucide-react";
import { ReactElement, useState } from "react";
import { useTranslation } from "react-i18next";

type DeleteButtonProps = React.ComponentProps<typeof Button> & {
    url: string;
    label?: string | ReactElement;
};

export default function DeleteButton({
    url,
    label,
    ...props
}: DeleteButtonProps) {
    const [open, setOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const displayLabel = label ?? <Trash />;
    const handleDelete = () => {
        setIsSubmitting(true);
        router.delete(url, {
            preserveScroll: true,
            onSuccess: () => {
                setOpen(false);
                setIsSubmitting(false);
            },
        });
    };

    const { t } = useTranslation("common");

    return (
        <Dialog
            open={open}
            onOpenChange={(isOpen) => {
                setOpen(isOpen);
            }}
        >
            <DialogTrigger asChild>
                <Button size="sm" variant="destructive" {...props}>
                    {displayLabel}
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-106.25">
                <DialogHeader>
                    <DialogTitle>{t("dialogs.delete.title")}</DialogTitle>
                    <DialogDescription>
                        {t("dialogs.delete.description")}
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">{t("actions.cancel")}</Button>
                    </DialogClose>
                    <Button disabled={isSubmitting} onClick={handleDelete}>
                        {isSubmitting
                            ? t("actions.loading")
                            : t("actions.continue")}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

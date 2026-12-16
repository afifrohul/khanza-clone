import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { router } from '@inertiajs/react';
import { Trash } from 'lucide-react';
import { ReactElement, useState } from 'react';

type DeleteButtonProps = React.ComponentProps<typeof Button> & {
    url: string;
    confirmMessage?: string;
    label?: string | ReactElement;
};

export default function DeleteButton({
    url,
    confirmMessage = 'Apakah Anda yakin ingin menghapus data ini?',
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

    return (
        <Dialog
            open={open}
            onOpenChange={(isOpen) => {
                setOpen(isOpen);
            }}
        >
            <DialogTrigger asChild>
                <Button size="sm" variant="default" {...props}>
                    {displayLabel}
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-106.25">
                <DialogHeader>
                    <DialogTitle>Konfirmasi penghapusan</DialogTitle>
                    <DialogDescription>{confirmMessage}</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Batal</Button>
                    </DialogClose>
                    <Button disabled={isSubmitting} onClick={handleDelete}>
                        {isSubmitting ? 'Memproses...' : 'Lanjutkan'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

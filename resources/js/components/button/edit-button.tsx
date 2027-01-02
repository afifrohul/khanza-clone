import { Button } from "@/components/ui/button";
import { router } from "@inertiajs/react";
import { Pencil } from "lucide-react";
import { ReactElement } from "react";

type EditButtonProps = React.ComponentProps<typeof Button> & {
    url: string;
    label?: string | ReactElement;
};

export default function EditButton({ url, label, ...props }: EditButtonProps) {
    const displayLabel = label ?? <Pencil />;
    return (
        <Button
            size="sm"
            variant="secondary"
            onClick={() => router.get(url)}
            {...props}
        >
            {displayLabel}
        </Button>
    );
}

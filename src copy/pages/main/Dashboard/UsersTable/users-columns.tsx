import { Button } from "@/components/ui/button";
import type User from "@/types/user"
import { type ColumnDef } from "@tanstack/react-table"
import { Cog, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import OptionsDropdown from "./OptionsDropdown";

function PasswordCell({ value }: { value: string }) {
    const [showText, setShowText] = useState(false)

    return (
        <div className="flex items-center gap-2">
            <p>{showText ? value : '********'}</p>

            <Button
                variant="outline"
                className="size-6"
                onClick={() => setShowText(prev => !prev)}
            >
                {showText ? <Eye /> : <EyeOff />}
            </Button>
        </div>
    )
}



export const usersColumns: ColumnDef<User>[] = [
    {
        id: 'row',
        header: 'row',
        cell: ({ row }) => +row.id + 1 + '.',
    },
    {
        accessorKey: 'username'
    },
    {
        accessorKey: 'role'
    },
    {
        accessorKey: 'firstName'
    },
    {
        accessorKey: 'lastName'
    },
    {
        accessorKey: 'email'
    },
    {
        accessorKey: 'phone'
    },
    {
        accessorKey: 'gender'
    },
    {
        accessorKey: 'maritalStatus'
    },
    {
        accessorKey: 'id'
    },
    {
        accessorKey: 'birthDate'
    },
    {
        accessorKey: 'password',
        cell: ({ getValue }) => <PasswordCell value={String(getValue())} />
    },
    {
        id: 'options',
        header: () => <Cog className="size-5" />,
        cell: ({ row }) => <OptionsDropdown user={row.original} />
    }
]
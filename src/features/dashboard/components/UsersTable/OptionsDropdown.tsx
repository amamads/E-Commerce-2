import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { EllipsisVertical, Trash2 } from 'lucide-react'
import React from 'react'
import EditUserDialog from './EditUserDialog'
import type User from '@/types/user'
import DeleteUserDialog from '../molecules/DeleteUserDialog'

export default function OptionsDropdown({ user }: { user: User }) {
    const id = user.id
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant='ghost' size='icon-sm'>
                    <EllipsisVertical />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem asChild>
                    <EditUserDialog user={user} />
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <DeleteUserDialog id={id} />
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import type User from '@/types/user'
import { UserPen } from 'lucide-react'

export default function EditDialog({ user }: { user: User }) {
    return (
        <Dialog open>
            <DialogTrigger asChild>
                <Button variant='ghost' size='icon-sm'>
                    <UserPen />
                </Button>
            </DialogTrigger>
            <DialogContent>
                yahohohoohohohohohoho
            </DialogContent>
        </Dialog>
    )
}

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import type User from '@/types/user'
import { UserPen } from 'lucide-react'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Select, SelectItem, SelectTrigger, SelectContent, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ChevronDownIcon } from 'lucide-react';
import CalendarWithSelection from '@/components/calendar';
import useGetUsers from '@/features/auth/hooks/use-get-users';
import isMobilePhone from 'validator/lib/isMobilePhone'
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { selectIsLogged, useUserStore } from '@/store/user-store';
import { ScrollArea } from '@/components/ui/scroll-area'
import useEditUser from '@/hooks/use-edit-user'

export default function EditUserDialog({ user }: { user: User }) {
    const [open, setOpen] = useState(false)
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant='ghost' className='h-6 w-full flex gap-3'>
                    <UserPen />
                    <p>edit</p>
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle className="text-center text-4xl">EDIT USER</DialogTitle>
                <EditForm value={user} setOpen={setOpen} />
            </DialogContent>
        </Dialog>
    )
}


const genderStatus = [{ value: 'male', text: 'Male' }, { value: 'female', text: 'Female' }]
const maritalStatus = [{ value: 'single', text: 'Single' }, { value: 'married', text: 'Married' }]
const roleStatus = [{ value: 'admin', text: 'Admin' }, { value: 'user', text: 'User' }]

const createSchema = (usernames?: string[]) =>
    z.object({
        username: z.string()
            .min(3)
            .refine(
                value => !usernames?.some((username: string) => username === value),
                'This is a duplicate username'
            ),
        email: z.string().min(1).email(),
        password: z.string().min(8),
        firstName: z.string().min(2).regex(/^[A-Za-z\s]+$/, 'Only letters are allowed'),
        lastName: z.string().min(2).regex(/^[A-Za-z\s]+$/, 'Only letters are allowed'),
        phone: z
            .string()
            .refine(
                (val) => isMobilePhone(val, "fa-IR"),
                { message: "Phone number is invalid" }
            ).nullable(),
        gender: z.enum(genderStatus.map(opt => opt.value)),
        maritalStatus: z.enum(maritalStatus.map(opt => opt.value)),
        role: z.enum(roleStatus.map(opt => opt.value)),
        birthDate: z.date().nullable(),
    })



const EditForm = ({ value, setOpen }: { value: User, setOpen: Function }) => {
    const { id, birthDate, ...defaultValues2 } = value;

    const defaultValues = { ...defaultValues2, birthDate: new Date(String(birthDate)) };

    const userIsLogged = useUserStore(selectIsLogged)
    const { data: users } = useGetUsers()
    const { mutate: editUser } = useEditUser();
    const navigate = useNavigate();

    const usernames = users
        ?.map(user => user.username)
        .filter(user => user !== defaultValues.username);

    const schema = useMemo(
        () => createSchema(usernames),
        [usernames]
    )

    type RegisterFormFieldes = z.infer<typeof schema>;

    const form = useForm<RegisterFormFieldes>({
        resolver: zodResolver(schema),
        defaultValues
    })
    const { control, formState: { errors, isSubmitting } } = form;

    async function formOnSubmit(data: RegisterFormFieldes) {
        console.log(data);
        await new Promise(res => setTimeout(res, 1000))
        editUser({ id, data })
        setOpen(false);
    }

    return (
        <ScrollArea className='h-[75vh]'>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(formOnSubmit)}
                    className="grid gap-5 px-7"
                >

                    <FormField
                        control={control}
                        name="username"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormLabel>Username</FormLabel>
                                <FormControl>
                                    <Input {...field} value={field.value ?? ''} placeholder="Enter username" />
                                </FormControl>
                                {errors.username && <FormDescription>{errors.username?.message}</FormDescription>}
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name="email"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input {...field} value={field.value ?? ''} placeholder="Enter Email" />
                                </FormControl>
                                {errors.email && <FormDescription>{errors.email?.message}</FormDescription>}
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name="password"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormLabel>Password</FormLabel>
                                <FormControl>
                                    <Input {...field} value={field.value ?? ''} placeholder="Enter Password" />
                                </FormControl>
                                {errors.password && <FormDescription>{errors.password?.message}</FormDescription>}
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name="firstName"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormLabel>First Name</FormLabel>
                                <FormControl>
                                    <Input {...field} value={field.value ?? ''} placeholder="Enter First Name" />
                                </FormControl>
                                {errors.firstName && <FormDescription>{errors.firstName?.message}</FormDescription>}
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name="lastName"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormLabel>Last name</FormLabel>
                                <FormControl>
                                    <Input {...field} value={field.value ?? ''} placeholder="Enter Last name" />
                                </FormControl>
                                {errors.lastName && <FormDescription>{errors.lastName?.message}</FormDescription>}
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem className="w-full">
                                <FormLabel>Phone number</FormLabel>
                                <FormControl>
                                    <Input {...field} value={field.value ?? ''} placeholder="Enter Phone number" />
                                </FormControl>
                                {errors.phone && <FormDescription>{errors.phone?.message}</FormDescription>}
                            </FormItem>
                        )}
                    />

                    <div className='grid grid-cols-2 gap-y-5 gap-x-3'>
                        <FormField
                            control={control}
                            name="gender"
                            render={({ field }) => (
                                <FormItem className="w-full">
                                    <FormLabel>gender</FormLabel>
                                    <FormControl>
                                        <Select
                                            defaultValue={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder='Select your gender' />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {genderStatus.map(({ value, text }, i) => (
                                                    <SelectItem key={i} value={value}>{text}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormControl>
                                    {errors.gender && <FormDescription>{errors.gender?.message}</FormDescription>}
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={control}
                            name="maritalStatus"
                            render={({ field }) => (
                                <FormItem className="w-full">
                                    <FormLabel>maritalStatus</FormLabel>
                                    <FormControl>
                                        <Select
                                            defaultValue={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder='Select your maritalStatus' />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {maritalStatus.map(({ value, text }, i) => (
                                                    <SelectItem key={i} value={value}>{text}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormControl>
                                    {errors.maritalStatus && <FormDescription>{errors.maritalStatus?.message}</FormDescription>}
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={control}
                            name="role"
                            render={({ field }) => (
                                <FormItem className="w-full">
                                    <FormLabel>Role</FormLabel>
                                    <FormControl>
                                        <Select
                                            defaultValue={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder='Select your Role' />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {roleStatus.map(({ value, text }, i) => (
                                                    <SelectItem key={i} value={value}>{text}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormControl>
                                    {errors.role && <FormDescription>{errors.role?.message}</FormDescription>}
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={control}
                            name="birthDate"
                            render={({ field }) => (
                                <FormItem className="w-full">
                                    <FormLabel htmlFor='calendar'>Date of birth</FormLabel>
                                    <FormControl>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button
                                                    variant='outline'
                                                    id='calendar'
                                                    className='text-muted-foreground'
                                                >
                                                    {field.value ? field.value.toLocaleDateString() : 'Select date'}
                                                    <ChevronDownIcon />
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent>
                                                <CalendarWithSelection
                                                    defaultValue={field.value}
                                                    onSelect={field.onChange}
                                                />
                                            </PopoverContent>
                                        </Popover>
                                    </FormControl>
                                    {errors.birthDate && <FormDescription>{errors.birthDate?.message}</FormDescription>}
                                </FormItem>
                            )}
                        />
                    </div>


                    <Button type="submit" className="text-lg">
                        {isSubmitting ? 'Editing...' : "Edited"}
                    </Button>
                </form>
            </Form>
        </ScrollArea>
    );
};
import { Card } from '@/components/ui/card'
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Select, SelectContent, SelectValue } from '@/components/ui/select';
import { SelectItem, SelectTrigger } from '@radix-ui/react-select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from 'lucide-react';
import CalendarWithAdvanceSelectionDemo from '@/components/shadcn-studio/calendar/calendar-21';


const schema = z.object({
  username: z.string().min(4),
  email: z.string().min(1).email(),
  password: z.string().min(8),
  firstName: z.string().min(4),
  lastName: z.string().min(4),
  gender: z.enum(['male', 'female']),
  birthDate: z.string(),
  maritalStatus: z.enum(['single', 'married']),
  phone: z.string(),
  role: z.enum(['admin', 'user'])
  // role: z.string()
})
export type FormFieldesStep1 = z.infer<typeof schema>;

export const Register = () => {

  const form = useForm<FormFieldesStep1>({
    resolver: zodResolver(schema),
    // defaultValues: {
    // }
  })
  const { control, formState: { errors, isSubmitting } } = form

  // function fromOnSubmit(data: SubmitHandler<FormFieldesStep1>) {
  function fromOnSubmit(data: FormFieldesStep1) {
    console.log(data);
  }

  return (
    <Card>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(fromOnSubmit)}
          className="space-y-8 grid"
        >
          <h1 className="text-center text-4xl">REGISTER</h1>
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

          <FormField
            control={control}
            name="gender"
            render={({ field }) => (
              <FormItem className="w-full">
                {/* <FormLabel>gender</FormLabel> */}
                <FormControl>
                  <Select
                    defaultValue={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Select your gender' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='male'>Male</SelectItem>
                      <SelectItem value='female'>Female</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                {errors.gender && <FormDescription>{errors.gender?.message}</FormDescription>}
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="birthDate"
            render={({ field }) => (
              <FormItem className="w-full">
                {/* <FormLabel>birthDate</FormLabel> */}
                <FormControl>
                  <Popover open>
                    <PopoverTrigger asChild>
                      <Button>
                        <Calendar />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent>
                      <CalendarWithAdvanceSelectionDemo />
                    </PopoverContent>
                  </Popover>
                </FormControl>
                {errors.birthDate && <FormDescription>{errors.birthDate?.message}</FormDescription>}
              </FormItem>
            )}
          />

          <Button type="submit" className="text-lg">
            {isSubmitting ? 'درحال ثبت ...' : "مرحله بعد"}
          </Button>
        </form>
      </Form>
    </Card>
  );
};
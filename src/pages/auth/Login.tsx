import { Card, CardTitle } from '@/components/ui/card'
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import useGetUsers from '@/hooks/use-get-users';
import type User from '@/types/user';
import { useNavigate } from 'react-router';
import { selectIsLogged, selectLogin, useUserStore } from '@/store/user-store';
import { ROUTES } from '@/router';
import LogoutComponent from '@/components/LogoutComponent';

const schema = z.object({
  username: z.string().min(3),
  password: z.string().min(8),
})

type RegisterFormFieldes = z.infer<typeof schema>;


export const Login = () => {
  const userIsLogged = useUserStore(selectIsLogged)
  const { data: users } = useGetUsers()
  const login = useUserStore(selectLogin);
  const navigate = useNavigate();

  const form = useForm<RegisterFormFieldes>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: "user21",
      password: "12345678",
    }
  })
  const { control, formState: { errors, isSubmitting }, setError } = form;

  async function formOnSubmit({ password, username }: RegisterFormFieldes) {
    // await new Promise(res => setTimeout(res, 1000))

    const targetUser: User | undefined = users?.find(user =>
      user.username === username && user.password === password
    )

    if (!targetUser)
      return setError('root', { message: 'The username or password is incorrect' })

    login(targetUser);
    navigate(ROUTES.default.home)
    // console.log(targetUser);
  }

  if (userIsLogged) return <LogoutComponent title='login' />

  return (
    <Card className='mx-auto md:w-2/3 lg:w-1/2 '>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(formOnSubmit)}
          className="grid gap-5 px-7"
        >
          <CardTitle className="text-center text-4xl">LOGIN</CardTitle>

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
          <Button type="submit" className="text-lg">
            {isSubmitting ? 'Loading...' : "Login"}
          </Button>
          {errors.root && <FormDescription className='text-destructive'>{errors.root?.message}</FormDescription>}
        </form>
      </Form>
    </Card>
  );
};
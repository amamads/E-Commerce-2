import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/router";
import type User from "@/types/user";
import { useMemo } from "react";
import { useNavigate } from "react-router";
import type z from "zod";
import useAddUser from "../../hooks/use-add-user";
import useGetUsers from "../../hooks/use-get-users";
import {
  createRegisterSchema,
  genderStatus,
  maritalStatus,
  roleStatus,
} from "../../schemas/register-schema";
import BirthDatePicker from "../molecules/BirthDatePicker";
import FormTextInput from "../molecules/FormTextInput";
import { CardTitle } from "@/components/ui/card";
import FormSelectInput from "../molecules/FormSelectInput";

export default function RegisterForm() {
  const { data: users } = useGetUsers();
  const { mutate: addUser } = useAddUser();
  const navigate = useNavigate();

  const usernames = users?.map((user) => user.username);

  const schema = useMemo(() => createRegisterSchema(usernames), [usernames]);

  type RegisterFormFieldes = z.infer<typeof schema>;

  const form = useForm<RegisterFormFieldes>({
    resolver: zodResolver(schema),
    defaultValues: {
      // username: "amamads",
      // email: "demo@text.as",
      // password: "12345678",
      // firstName: "ams",
      // lastName: "rad",
      // phone: "09192777157",
      // gender: "female",
      // maritalStatus: "married",
      // role: "admin",
      // birthDate: new Date('2006-04-10')
    },
  });

  async function formOnSubmit(data: RegisterFormFieldes) {
    await new Promise((res) => setTimeout(res, 1000));
    const newUser: User = {
      ...data,
      id: crypto.randomUUID(),
    };
    addUser(newUser);
    navigate(ROUTES.auth.login);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(formOnSubmit)}
        className="grid gap-5 px-7 lg:grid-cols-2"
      >
        <CardTitle className="text-center text-4xl lg:col-span-2">
          REGISTER
        </CardTitle>
        <FormTextInput
          name="username"
          control={form.control}
          error={form.formState.errors.username}
        />
        <FormTextInput
          name="email"
          control={form.control}
          error={form.formState.errors.email}
        />
        <FormTextInput
          name="password"
          control={form.control}
          error={form.formState.errors.password}
        />
        <FormTextInput
          name="firstName"
          control={form.control}
          error={form.formState.errors.firstName}
        />
        <FormTextInput
          name="lastName"
          control={form.control}
          error={form.formState.errors.lastName}
        />
        <FormTextInput
          name="phone"
          control={form.control}
          error={form.formState.errors.phone}
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-3 lg:col-span-2">
          <FormSelectInput
            name="gender"
            control={form.control}
            error={form.formState.errors.gender}
            values={genderStatus}
          />
          <FormSelectInput
            name="maritalStatus"
            control={form.control}
            error={form.formState.errors.maritalStatus}
            values={maritalStatus}
          />
          <FormSelectInput
            name="role"
            control={form.control}
            error={form.formState.errors.role}
            values={roleStatus}
          />
          <BirthDatePicker
            name="birthDate"
            control={form.control}
            error={form.formState.errors.birthDate}
          />
        </div>

        <Button type="submit" className="text-lg lg:col-span-2">
          {form.formState.isSubmitting ? "submitting..." : "submit"}
        </Button>
      </form>
    </Form>
  );
}

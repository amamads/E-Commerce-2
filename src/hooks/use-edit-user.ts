import usersApi from "@/api/users";
import type User from "@/types/user";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useEditUser() {
    const queryClient = useQueryClient();
    return useMutation<void, Error, { id: string, data: Partial<User> }>({
        mutationFn: ({ id, data }) => usersApi.patch(`/${id}`, data),
        onSuccess(data) {
            queryClient.invalidateQueries({ queryKey: ['users'] })
            // console.log(data);
        }
    })
}
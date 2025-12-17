import usersApi from "@/api/users";
import type User from "@/types/user";
import { useQuery } from "@tanstack/react-query";

export default function useGetUsers() {
    return useQuery<User[]>({
        queryKey: ['users'],
        queryFn: async () => (await usersApi.get('')).data,
        staleTime: 5000
    })
}
import usersApi from "@/api/users";
import type User from "@/types/user";
import { useQuery } from "@tanstack/react-query";

export default function useGetUsers() {
    return useQuery<User[]>({
        queryKey: ['users'],
        queryFn: () => usersApi.get(''),
        staleTime: 5000
    })
}
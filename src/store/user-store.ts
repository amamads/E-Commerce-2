import { create } from 'zustand';
import { persist } from "zustand/middleware";

type UserType = {
    id: number,
    username: string,
    email: string,
    firstName: string,
    lastName: string,
    gender: 'male' | 'female',
    birthDate: string,
    maritalStatus: 'single' | 'married',
    phone: string,
    role: 'admin' | 'user'
}
type UserStoreState = {
    user: UserType | null,
    login: (data: UserType) => void;
    logout: () => void;

}

export const useUserStore = create<UserStoreState>()(
    persist(
        (set) => ({
            user: null,
            login(data) {
                set({ user: data })
            },
            logout() {
                set({ user: null })
            },
        }),
        {
            name: 'user'
        }
    )
)

export const SelectUser = (s: any) => s.user;
export const SelectLogin = (s: any) => s.login;
export const SelectLogout = (s: any) => s.logout;
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/router';
import { useUserStore, selectLogout, selectIsLogged, selectUser } from '@/store/user-store'
import type User from '@/types/user';
import { useNavigate } from 'react-router';
import { Navigate } from 'react-router-dom'
import UsersTable from './UsersTable';


export const Dashboard = () => {
    const user: User = useUserStore(selectUser)
    const navigate = useNavigate();

    // console.log(!user || user.role !== 'admin');
    if (!user || user.role !== 'admin') return <Navigate to={ROUTES.default.home} />

    const userIsLogged = useUserStore(selectIsLogged)
    const logout = useUserStore(selectLogout)



    return (
        <div className='space-y-8'>
            <h1 className='text-primary uppercase text-3xl text-center'>Dashboard</h1>

            <UsersTable />
        </div >
    )
}

import { Button } from '@/components/ui/button'
import { ROUTES } from '@/router';
import { useUserStore,selectUser } from '@/store/user-store'
import type User from '@/types/user';
import { useNavigate } from 'react-router';
import { Navigate } from 'react-router-dom'
import UsersTable from '../../../features/dashboard/components/organisms/';


export const Dashboard = () => {
    const user: User = useUserStore(selectUser)

    if (!user || user.role !== 'admin') return <Navigate to={ROUTES.default.home} />
    return (
        <div className='space-y-8'>
            <h1 className='text-primary uppercase text-3xl text-center'>Dashboard</h1>

            <UsersTable />
        </div >
    )
}

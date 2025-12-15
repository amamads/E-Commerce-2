import React from 'react'
import AMSLogo from '@/assets/amsLogo'
import ThemeDropdown from './ThemeDropdown'
import SelectBox from './SelectBox'
import { Button } from '../ui/button'
import { SelectUser, useUserStore } from '@/store/user-store'
import { Link, useNavigate } from 'react-router'
import { ROUTES } from '@/router'
import { motion } from 'motion/react'

const LinkMotion = motion(Link);

export function Navbar() {
    const navigate = useNavigate();

    const user = useUserStore(SelectUser)

    return (
        <div className='flex justify-between py-5'>
            <SelectBox />

            <LinkMotion
                to={ROUTES.default.home}
                whileHover={{ scale: 1.2 }}
            >
                <AMSLogo />
            </LinkMotion>

            <div className='flex items-center gap-1'>
                <ThemeDropdown />
                <Button
                    onClick={() => {
                        user
                            ? navigate(ROUTES.main.dashboard)
                            : navigate(ROUTES.auth.login)
                    }}
                >
                    {user ? user.username : 'login'}
                </Button>
            </div>
        </div >
    )
}

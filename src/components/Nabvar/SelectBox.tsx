import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../ui/select'
import { ROUTES } from '@/router'
import { useLocation, useNavigate } from 'react-router'

export default function SelectBox() {
    const navigate = useNavigate();
    const { pathname } = useLocation()

    const routesArr = Object.entries(ROUTES)
        .map(section => {
            const routes = Object
                .entries(section[1])
                .map(route => ({ text: route[0].toUpperCase(), href: route[1] }))
            return { title: section[0], routes }
        })

    return (
        <Select
            onValueChange={e => navigate(e)}
            value={pathname}
        >
            <SelectTrigger>
                <SelectValue placeholder="Pages" />
            </SelectTrigger>
            <SelectContent>
                {routesArr.map(({ routes, title }, i) => (
                    <SelectGroup key={i}>
                        <SelectLabel>{title}</SelectLabel>
                        {routes.map(({ text, href }, i) => (
                            <SelectItem key={i} value={href}>{text}</SelectItem>
                        ))}
                    </SelectGroup>
                ))}
            </SelectContent>
        </Select>
    )
}

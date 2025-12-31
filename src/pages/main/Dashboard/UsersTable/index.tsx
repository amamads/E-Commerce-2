import React, { useState } from 'react'
import type {
    VisibilityState,
    RowSelectionState,
} from '@tanstack/react-table'
import {
    getCoreRowModel,
    getSortedRowModel,
    type SortingState,
    useReactTable,
    type ColumnFiltersState,
    getFilteredRowModel,
    getPaginationRowModel
} from "@tanstack/react-table"
import useGetUsers from '@/features/auth/hooks/use-get-users'
import { usersColumns } from './users-columns'
import type User from '@/types/user'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import SearchInput from './SearchInput'
import Table from './Table'
import { ViewColumnsPopover } from './ViewColumnsPopover'
import PaginationBtns from './PaginationBtns'
import Footer from './Fotter'

export default function UsersTable() {
    const { data: users, isLoading, isError, error } = useGetUsers();

    const [sorting, setSorting] = useState<SortingState>([])
    const [globalFilter, setGlobalFilter] = useState('')
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 5
    })
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

    // const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
        firstName: false,
        lastName: false,
        phone: false,
        id: false,
        birthDate: false,
        maritalStatus: false,
    })

    const table = useReactTable({
        data: users as User[],
        columns: usersColumns,
        getCoreRowModel: getCoreRowModel(),

        getSortedRowModel: getSortedRowModel(),
        onSortingChange: setSorting,

        getFilteredRowModel: getFilteredRowModel(),
        onGlobalFilterChange: setGlobalFilter,
        onColumnFiltersChange: setColumnFilters,

        getPaginationRowModel: getPaginationRowModel(),
        onPaginationChange: setPagination,

        onRowSelectionChange: setRowSelection,

        onColumnVisibilityChange: setColumnVisibility,

        state: {
            sorting,
            globalFilter,
            columnFilters,
            pagination,
            rowSelection,
            columnVisibility
        },
    });

    if (isLoading) return <h1 className='text-center text-2xl font-bold'>Loading...</h1>
    if (isError) return <h1 className='text-center text-2xl font-bold'>{error.message}</h1>

    return (
        <Card>
            <CardHeader className='flex flex-col gap-6 items-center'>
                <CardTitle
                    className='col-span-2 text-center text-2xl text-primary'
                >Users Table</CardTitle>

                <div className=' flex items-end justify-between w-full'>
                    <SearchInput table={table} />
                    <ViewColumnsPopover table={table} />
                </div>
            </CardHeader>
            <CardContent>
                <Table table={table} />
            </CardContent>
            <Footer table={table} />
        </Card>
    )
}

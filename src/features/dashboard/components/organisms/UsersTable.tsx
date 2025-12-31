import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import useGetUsers from '@/features/auth/hooks/use-get-users'
// import type User from '@/types/user'
// import type {
//     RowSelectionState,
//     VisibilityState,
// } from '@tanstack/react-table'
// import {
//     type ColumnFiltersState,
//     getCoreRowModel,
//     getFilteredRowModel,
//     getPaginationRowModel,
//     getSortedRowModel,
//     type SortingState,
//     useReactTable
// } from "@tanstack/react-table"
// import { useState } from 'react'
// import Footer from '../molecules/Footer'
// import SearchInput from '../molecules/SearchInput'
// import Table from '../molecules/Table'
// import { usersColumns } from '../../table/users-columns'
import { ViewColumnsPopover } from "../molecules/ViewColumnsPopover";
import useUserTable from "../../table/useUserTable";
import SearchInput from "../molecules/SearchInput";
import Table from "../molecules/Table";
import Footer from "../molecules/Footer";

export default function UsersTable() {
  // const { data: users, isLoading, isError, error } = useGetUsers();

  // const [sorting, setSorting] = useState<SortingState>([])
  // const [globalFilter, setGlobalFilter] = useState('')
  // const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  // const [pagination, setPagination] = useState({
  //     pageIndex: 0,
  //     pageSize: 5
  // })
  // const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  // // const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  // const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
  //     firstName: false,
  //     lastName: false,
  //     phone: false,
  //     id: false,
  //     birthDate: false,
  //     maritalStatus: false,
  // })

  // const table = useReactTable({
  //     data: users as User[],
  //     columns: usersColumns,
  //     getCoreRowModel: getCoreRowModel(),

  //     getSortedRowModel: getSortedRowModel(),
  //     onSortingChange: setSorting,

  //     getFilteredRowModel: getFilteredRowModel(),
  //     onGlobalFilterChange: setGlobalFilter,
  //     onColumnFiltersChange: setColumnFilters,

  //     getPaginationRowModel: getPaginationRowModel(),
  //     onPaginationChange: setPagination,

  //     onRowSelectionChange: setRowSelection,

  //     onColumnVisibilityChange: setColumnVisibility,

  //     state: {
  //         sorting,
  //         globalFilter,
  //         columnFilters,
  //         pagination,
  //         rowSelection,
  //         columnVisibility
  //     },
  // });

  const { table, isLoading, isError, error } = useUserTable();

  if (isLoading)
    return <h1 className="text-center text-2xl font-bold">Loading...</h1>;
  if (isError)
    return <h1 className="text-center text-2xl font-bold">{error?.message}</h1>;

  return (
    <Card>
      <CardHeader className="flex flex-col gap-6 items-center">
        <CardTitle className="col-span-2 text-center text-2xl text-primary">
          Users Table
        </CardTitle>

        <div className=" flex items-end justify-between w-full">
          <SearchInput table={table} />
          <ViewColumnsPopover table={table} />
        </div>
      </CardHeader>
      <CardContent>
        <Table table={table} />
      </CardContent>
      <Footer table={table} />
    </Card>
  );
}

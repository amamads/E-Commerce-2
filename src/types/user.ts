export default interface User {
    id: number,
    username: string,
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    gender: 'male' | 'female',
    birthDate: string,
    maritalStatus: 'single' | 'married',
    phone: string,
    role: 'admin' | 'user'

}
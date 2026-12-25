export type UserRole = 'student' | 'applicant'

export type AuthUser = {
  id: string
  userId: string
  name: string
  role: UserRole
}

export type FeeInvoice = {
  id: string
  title: string
  amount: number
  dueDate: string
  status: 'unpaid' | 'paid' | 'overdue'
}

export type StudentDashboard = {
  user: AuthUser
  program: string
  invoices: FeeInvoice[]
  applications: Array<{
    id: string
    eventTitle: string
    status: string
  }>
}

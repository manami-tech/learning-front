import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import type { User } from '../data/users'

type UserTableProps = {
  users: User[]
}

export default function UserTable({ users }: UserTableProps) {
  return (
    <TableContainer component={Paper}>
      <Table size="small" aria-label="ユーザー一覧">
        <TableHead>
          <TableRow>
            <TableCell>名前</TableCell>
            <TableCell>メールアドレス</TableCell>
            <TableCell>権限</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <Typography fontWeight={600}>{user.name}</Typography>
              </TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

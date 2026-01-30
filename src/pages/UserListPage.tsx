import { Button, Card, CardContent, Grid, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import AppLayout from '../components/AppLayout'
import UserTable from '../components/UserTable'
import { users } from '../data/users'

type UserListPageProps = {
  action?: ReactNode
  onCreate?: () => void
}

export default function UserListPage({ action, onCreate }: UserListPageProps) {
  return (
    <AppLayout title="ユーザー一覧" action={action}>
      <Grid container justifyContent="center">
        <Grid item xs={12} md={10}>
          <Card>
            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <Stack spacing={2}>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={1}
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  justifyContent="space-between"
                >
                  <Typography variant="h6">登録ユーザー</Typography>
                  <Button variant="contained" onClick={onCreate}>
                    新規登録
                  </Button>
                </Stack>
                <UserTable users={users} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </AppLayout>
  )
}

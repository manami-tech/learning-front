import { useState } from 'react'
import { Button, Stack } from '@mui/material'
import LoginPage from './pages/LoginPage'
import UserListPage from './pages/UserListPage'
import RegistrationPage from './pages/RegistrationPage'
import RegistrationConfirmPage from './pages/RegistrationConfirmPage'
import RegistrationCompletePage from './pages/RegistrationCompletePage'
import type { RegistrationData } from './types/registration'

export default function App() {
  const [page, setPage] = useState<
    'login' | 'users' | 'register' | 'confirm' | 'complete'
  >('login')
  const [registration, setRegistration] = useState<RegistrationData>({
    name: '',
    email: '',
    role: '閲覧者',
  })

  return (
    <>
      {page === 'login' ? (
        <LoginPage
          onSuccess={() => setPage('users')}
          action={
            <Stack direction="row" spacing={1}>
              <Button
                color="inherit"
                size="small"
                onClick={() => setPage('users')}
              >
                ユーザー一覧
              </Button>
            </Stack>
          }
        />
      ) : page === 'users' ? (
        <UserListPage
          onCreate={() => setPage('register')}
          action={
            <Stack direction="row" spacing={1}>
              <Button
                color="inherit"
                size="small"
                onClick={() => setPage('login')}
              >
                ログイン
              </Button>
            </Stack>
          }
        />
      ) : page === 'register' ? (
        <RegistrationPage
          data={registration}
          onChange={setRegistration}
          onNext={() => setPage('confirm')}
          action={
            <Stack direction="row" spacing={1}>
              <Button
                color="inherit"
                size="small"
                onClick={() => setPage('users')}
              >
                一覧へ戻る
              </Button>
            </Stack>
          }
        />
      ) : page === 'confirm' ? (
        <RegistrationConfirmPage
          data={registration}
          onBack={() => setPage('register')}
          onSubmit={() => setPage('complete')}
          action={
            <Stack direction="row" spacing={1}>
              <Button
                color="inherit"
                size="small"
                onClick={() => setPage('users')}
              >
                一覧へ戻る
              </Button>
            </Stack>
          }
        />
      ) : (
        <RegistrationCompletePage
          onBackToList={() => setPage('users')}
          action={
            <Stack direction="row" spacing={1}>
              <Button
                color="inherit"
                size="small"
                onClick={() => setPage('users')}
              >
                一覧へ戻る
              </Button>
            </Stack>
          }
        />
      )}
    </>
  )
}

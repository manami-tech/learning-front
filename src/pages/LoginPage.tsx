import {
  Alert,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import type { ReactNode } from 'react'
import AppLayout from '../components/AppLayout'

type LoginPageProps = {
  action?: ReactNode
  onSuccess?: () => void
}

type SnackbarState = {
  open: boolean
  message: string
  severity: 'success' | 'error'
}

export default function LoginPage({ action, onSuccess }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  )
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: '',
    severity: 'success',
  })

  const validate = () => {
    const nextErrors: { email?: string; password?: string } = {}
    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      nextErrors.email = 'メールアドレスを入力してください'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'メールアドレスの形式が正しくありません'
    }

    if (!password) {
      nextErrors.password = 'パスワードを入力してください'
    } else if (password.length < 8) {
      nextErrors.password = '8文字以上で入力してください'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) {
      setSnackbar({
        open: true,
        message: '入力内容を確認してください',
        severity: 'error',
      })
      return
    }

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSnackbar({
        open: true,
        message: 'ログインに成功しました',
        severity: 'success',
      })
      onSuccess?.()
    }, 1000)
  }

  return (
    <AppLayout title="サンプルログイン" action={action}>
      <Grid container justifyContent="center">
        <Grid item xs={12} sm={8} md={5}>
          <Card sx={{ width: '100%' }}>
            <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
              <Stack
                component="form"
                onSubmit={handleSubmit}
                spacing={{ xs: 2, sm: 3 }}
                noValidate
              >
                <Typography variant="h6">ログイン</Typography>
                <TextField
                  label="メールアドレス"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                  fullWidth
                />
                <TextField
                  label="パスワード"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  error={Boolean(errors.password)}
                  helperText={errors.password}
                  fullWidth
                />
                <Button
                  variant="contained"
                  size="large"
                  type="submit"
                  disabled={isSubmitting}
                  fullWidth
                >
                  {isSubmitting ? (
                    <Stack direction="row" spacing={1} alignItems="center">
                      <CircularProgress color="inherit" size={18} />
                      <span>ログイン中...</span>
                    </Stack>
                  ) : (
                    'ログイン'
                  )}
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </AppLayout>
  )
}

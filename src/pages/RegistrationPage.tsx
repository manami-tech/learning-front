import {
  Button,
  Card,
  CardContent,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import type { ReactNode } from 'react'
import AppLayout from '../components/AppLayout'
import type { RegistrationData } from '../types/registration'

type RegistrationPageProps = {
  action?: ReactNode
  data: RegistrationData
  onChange: (data: RegistrationData) => void
  onNext: () => void
}

export default function RegistrationPage({
  action,
  data,
  onChange,
  onNext,
}: RegistrationPageProps) {
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})

  const handleChange = (key: keyof RegistrationData, value: string) => {
    onChange({ ...data, [key]: value })
  }

  const validate = () => {
    const nextErrors: { name?: string; email?: string } = {}
    if (!data.name.trim()) {
      nextErrors.name = '氏名を入力してください'
    }
    if (!data.email.trim()) {
      nextErrors.email = 'メールアドレスを入力してください'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleNext = () => {
    if (validate()) {
      onNext()
    }
  }

  return (
    <AppLayout title="新規登録" action={action}>
      <Grid container justifyContent="center">
        <Grid item xs={12} sm={9} md={6}>
          <Card>
            <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
              <Stack spacing={{ xs: 2, sm: 3 }}>
                <Typography variant="h6">ユーザー情報</Typography>
                <TextField
                  label="氏名"
                  value={data.name}
                  onChange={(event) => handleChange('name', event.target.value)}
                  error={Boolean(errors.name)}
                  helperText={errors.name}
                  fullWidth
                />
                <TextField
                  label="メールアドレス"
                  type="email"
                  value={data.email}
                  onChange={(event) => handleChange('email', event.target.value)}
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                  fullWidth
                />
                <TextField
                  label="権限"
                  select
                  value={data.role}
                  onChange={(event) => handleChange('role', event.target.value)}
                  fullWidth
                >
                  <MenuItem value="管理者">管理者</MenuItem>
                  <MenuItem value="編集者">編集者</MenuItem>
                  <MenuItem value="閲覧者">閲覧者</MenuItem>
                </TextField>
                <Button variant="contained" size="large" onClick={handleNext}>
                  確認へ進む
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </AppLayout>
  )
}

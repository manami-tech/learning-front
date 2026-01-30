import { Button, Card, CardContent, Grid, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import AppLayout from '../components/AppLayout'

type RegistrationCompletePageProps = {
  action?: ReactNode
  onBackToList: () => void
}

export default function RegistrationCompletePage({
  action,
  onBackToList,
}: RegistrationCompletePageProps) {
  return (
    <AppLayout title="登録完了" action={action}>
      <Grid container justifyContent="center">
        <Grid item xs={12} sm={8} md={5}>
          <Card>
            <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
              <Stack spacing={3} alignItems="center">
                <Typography variant="h6">登録が完了しました</Typography>
                <Typography color="text.secondary">
                  ユーザー一覧に戻って内容を確認できます。
                </Typography>
                <Button variant="contained" onClick={onBackToList}>
                  一覧へ戻る
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </AppLayout>
  )
}

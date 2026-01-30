import {
  Button,
  Card,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import type { ReactNode } from 'react'
import AppLayout from '../components/AppLayout'
import type { RegistrationData } from '../types/registration'

type RegistrationConfirmPageProps = {
  action?: ReactNode
  data: RegistrationData
  onBack: () => void
  onSubmit: () => void
}

export default function RegistrationConfirmPage({
  action,
  data,
  onBack,
  onSubmit,
}: RegistrationConfirmPageProps) {
  return (
    <AppLayout title="登録確認" action={action}>
      <Grid container justifyContent="center">
        <Grid item xs={12} sm={9} md={6}>
          <Card>
            <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
              <Stack spacing={3}>
                <Typography variant="h6">入力内容の確認</Typography>
                <List>
                  <ListItem divider>
                    <ListItemText primary="氏名" secondary={data.name} />
                  </ListItem>
                  <ListItem divider>
                    <ListItemText primary="メールアドレス" secondary={data.email} />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="権限" secondary={data.role} />
                  </ListItem>
                </List>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button variant="outlined" onClick={onBack} fullWidth>
                    修正する
                  </Button>
                  <Button variant="contained" onClick={onSubmit} fullWidth>
                    登録する
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </AppLayout>
  )
}

import type { ReactNode } from 'react'
import { AppBar, Box, Toolbar, Typography } from '@mui/material'

type AppLayoutProps = {
  title: string
  action?: ReactNode
  children: ReactNode
}

export default function AppLayout({ title, action, children }: AppLayoutProps) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#f6f5f2',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <AppBar position="static" color="primary">
        <Toolbar sx={{ px: { xs: 2, sm: 3 } }}>
          <Typography variant="h6" component="h1" sx={{ flex: 1 }}>
            {title}
          </Typography>
          {action}
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, px: { xs: 2, sm: 4 }, py: { xs: 4, sm: 6 } }}>
        {children}
      </Box>
    </Box>
  )
}

import { useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime'
import { AppBar, Stack, Typography } from '@mui/material'
import LogoutIcon from '@mui/icons-material/Logout'

import { authApi } from '@/api/authApi'

import { useAppData } from '@/providers/AppDataProvider'

import useAuth from '@/hooks/useAuth'

import { AppbarContainer, LogoutButton, NameWrapper, ProfileLogo, StyledContainer } from './style'

export default function Navbar() {
  const router: AppRouterInstance = useRouter()
  const { isAuthEnabled, userDisplayName, userProfileImgUrl } = useAuth()
  const { handleShowNotification } = useAppData()

  const handleLogout = useCallback(async () => {
    if (!isAuthEnabled) {
      router.push('/login')
      return
    }

    const isSuccess: boolean = await authApi.logout()
    if (!isSuccess) {
      handleShowNotification({
        message: 'Logout failed!',
        severity: 'error',
      })
      return
    }
    handleShowNotification({
      message: 'Logout successful!',
      severity: 'success',
    })
    router.push('/login')
  }, [isAuthEnabled, handleShowNotification, router])

  return (
    <AppBar position="fixed" color="secondary">
      <StyledContainer>
        <AppbarContainer direction="row">
          <NameWrapper direction="row" spacing={2}>
            {userProfileImgUrl ? (
              <ProfileLogo src={userProfileImgUrl} alt="Google Icon" width={40} height={40} />
            ) : null}
            <Stack>
              <Typography>Hello,</Typography>
              <Typography>{userDisplayName}</Typography>
            </Stack>
          </NameWrapper>
          <LogoutButton onClick={handleLogout}>
            <LogoutIcon />
          </LogoutButton>
        </AppbarContainer>
      </StyledContainer>
    </AppBar>
  )
}

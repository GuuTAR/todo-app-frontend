import Image from 'next/image'
import { Container, IconButton, Stack, styled } from '@mui/material'

export const StyledContainer = styled(Container)(() => ({
  height: 60,
}))

export const AppbarContainer = styled(Stack)(() => ({
  height: '100%',
  justifyContent: 'space-between',
  alignItems: 'center',
}))

export const NameWrapper = styled(Stack)(() => ({
  alignItems: 'center',
}))

export const ProfileLogo = styled(Image)(() => ({
  borderRadius: '50%',
}))

export const LogoutButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

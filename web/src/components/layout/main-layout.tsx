import { Box, Container, useMediaQuery, useTheme } from '@mui/material'
import { FC, ReactNode, useState } from 'react'
import Header from './header'
import Sidebar from './sidebar'

interface MainLayoutProps {
	children: ReactNode
}

/**
 * Main application layout component
 * Provides header, sidebar, and main content area
 */
export const MainLayout: FC<MainLayoutProps> = ({ children }) => {
	const theme = useTheme()
	const isMobile = useMediaQuery(theme.breakpoints.down('md'))
	const [sidebarOpen, setSidebarOpen] = useState(false)

	const handleMenuClick = () => {
		setSidebarOpen(true)
	}

	const handleSidebarClose = () => {
		setSidebarOpen(false)
	}

	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
			<Header onMenuClick={isMobile ? handleMenuClick : undefined} />
			{isMobile && (
				<Sidebar open={sidebarOpen} onClose={handleSidebarClose} />
			)}
			<Box
				component="main"
				sx={{
					flexGrow: 1,
					p: 3,
					mt: '64px', // Account for AppBar height
					minHeight: 'calc(100vh - 64px)',
				}}
			>
				<Container maxWidth="lg">{children}</Container>
			</Box>
		</Box>
	)
}

export default MainLayout

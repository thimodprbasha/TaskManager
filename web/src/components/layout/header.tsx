import {
	AppBar,
	Toolbar,
	Typography,
	IconButton,
	Box,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { FC } from 'react'

interface HeaderProps {
	onMenuClick?: () => void
	title?: string
}

/**
 * Application header component
 * Displays app title and navigation menu
 */
export const Header: FC<HeaderProps> = ({
	onMenuClick,
	title = 'NoteTaker',
}) => {
	return (
		<AppBar position="sticky" elevation={2}>
			<Toolbar>
				{onMenuClick && (
					<IconButton
						color="inherit"
						edge="start"
						onClick={onMenuClick}
						sx={{ mr: 2 }}
					>
						<MenuIcon />
					</IconButton>
				)}
				<Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
					{title}
				</Typography>
				<Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
					{/* User menu will be added here */}
				</Box>
			</Toolbar>
		</AppBar>
	)
}

export default Header

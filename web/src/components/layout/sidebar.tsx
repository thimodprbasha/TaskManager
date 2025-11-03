import {
	Drawer,
	List,
	ListItem,
	ListItemButton,
	ListItemIcon,
	ListItemText,
	Toolbar,
} from '@mui/material'
import { FC } from 'react'
import { useNavigate } from 'react-router-dom'

interface SidebarProps {
	open: boolean
	onClose: () => void
	width?: number
}

interface NavItem {
	label: string
	icon?: React.ReactNode
	path: string
}

const navItems: NavItem[] = [
	{ label: 'Notes', path: '/notes' },
	{ label: 'Calendar', path: '/calendar' },
	{ label: 'Settings', path: '/settings' },
]

/**
 * Sidebar navigation component
 * Provides navigation menu for the application
 */
export const Sidebar: FC<SidebarProps> = ({
	open,
	onClose,
	width = 240,
}) => {
	const navigate = useNavigate()

	const handleNavigation = (path: string) => {
		navigate(path)
		onClose()
	}

	return (
		<Drawer
			variant="temporary"
			open={open}
			onClose={onClose}
			sx={{
				width,
				flexShrink: 0,
				'& .MuiDrawer-paper': {
					width,
					boxSizing: 'border-box',
				},
			}}
		>
			<Toolbar />
			<List>
				{navItems.map((item) => (
					<ListItem key={item.path} disablePadding>
						<ListItemButton onClick={() => handleNavigation(item.path)}>
							{item.icon && (
								<ListItemIcon>{item.icon}</ListItemIcon>
							)}
							<ListItemText primary={item.label} />
						</ListItemButton>
					</ListItem>
				))}
			</List>
		</Drawer>
	)
}

export default Sidebar

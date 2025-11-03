import { Box, Typography, Button } from '@mui/material'
import { FC } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * 404 Not Found page component
 */
export const NotFoundPage: FC = () => {
	const navigate = useNavigate()

	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				minHeight: '60vh',
				textAlign: 'center',
			}}
		>
			<Typography variant="h1" component="h1" gutterBottom>
				404
			</Typography>
			<Typography variant="h5" component="h2" gutterBottom>
				Page Not Found
			</Typography>
			<Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
				The page you are looking for does not exist.
			</Typography>
			<Button variant="contained" onClick={() => navigate('/')}>
				Go Home
			</Button>
		</Box>
	)
}

export default NotFoundPage

import { Typography, Box } from '@mui/material'
import { FC } from 'react'

/**
 * Home page component
 */
export const HomePage: FC = () => {
	return (
		<Box>
			<Typography variant="h4" component="h1" gutterBottom>
				Welcome to NoteTaker
			</Typography>
			<Typography variant="body1" color="text.secondary">
				Your personal note-taking application
			</Typography>
		</Box>
	)
}

export default HomePage

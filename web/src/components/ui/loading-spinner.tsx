import { Box, CircularProgress, Typography } from '@mui/material'
import { FC } from 'react'

interface LoadingSpinnerProps {
	message?: string
	fullScreen?: boolean
}

/**
 * Loading spinner component
 * Displays a loading indicator with optional message
 */
export const LoadingSpinner: FC<LoadingSpinnerProps> = ({
	message,
	fullScreen = false,
}) => {
	const content = (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				gap: 2,
				...(fullScreen && {
					position: 'fixed',
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					backgroundColor: 'rgba(0, 0, 0, 0.5)',
					zIndex: 9999,
				}),
			}}
		>
			<CircularProgress />
			{message && (
				<Typography variant="body2" color="text.secondary">
					{message}
				</Typography>
			)}
		</Box>
	)

	return content
}

export default LoadingSpinner

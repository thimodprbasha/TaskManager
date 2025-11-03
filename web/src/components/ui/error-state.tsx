import { Alert, AlertTitle, Box, Button } from '@mui/material'
import { FC } from 'react'

interface ErrorStateProps {
	title?: string
	message?: string
	onRetry?: () => void
	retryLabel?: string
}

/**
 * Error state component
 * Displays error message with optional retry action
 */
export const ErrorState: FC<ErrorStateProps> = ({
	title = 'Something went wrong',
	message = 'An error occurred while loading this content.',
	onRetry,
	retryLabel = 'Retry',
}) => {
	return (
		<Box sx={{ p: 3 }}>
			<Alert severity="error">
				<AlertTitle>{title}</AlertTitle>
				{message}
				{onRetry && (
					<Box sx={{ mt: 2 }}>
						<Button variant="contained" onClick={onRetry}>
							{retryLabel}
						</Button>
					</Box>
				)}
			</Alert>
		</Box>
	)
}

export default ErrorState

import { ThemeProvider, CssBaseline } from '@mui/material'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { theme } from './styles/theme'
import { store } from './store/store'
import MainLayout from './components/layout/main-layout'
import HomePage from './pages/home-page'
import NotFoundPage from './pages/not-found-page'

/**
 * Main App component
 * Sets up routing, theme provider, and Redux store
 */
function App() {
	return (
		<Provider store={store}>
			<ThemeProvider theme={theme}>
				<CssBaseline />
				<BrowserRouter>
					<Routes>
						<Route path="/" element={<MainLayout />}>
							<Route index element={<HomePage />} />
							<Route path="*" element={<NotFoundPage />} />
						</Route>
					</Routes>
				</BrowserRouter>
			</ThemeProvider>
		</Provider>
	)
}

export default App
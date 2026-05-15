import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/(auth)')({
	component: AuthRoot,
})

function AuthRoot() {
	return (
		<div className="p-8">
			<Outlet />
		</div>
	)
}

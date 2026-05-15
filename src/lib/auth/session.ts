import { getRequest } from '@tanstack/react-start/server'
import { auth } from './'

export async function getSession() {
	const request = getRequest()

	return auth.api.getSession({
		headers: request.headers,
	})
}

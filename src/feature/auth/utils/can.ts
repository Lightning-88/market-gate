import type { Permission } from '../constants/permissions'
import { ROLE_PERMISSIONS } from '../constants/role-permissions'
import type { Role } from '../constants/roles'

export function can(role: Role, permission: Permission) {
	const permissions = ROLE_PERMISSIONS[role]

	return permissions.includes(permission)
}

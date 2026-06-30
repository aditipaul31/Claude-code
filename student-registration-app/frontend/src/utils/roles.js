// Central definition of roles + small RBAC helpers used across the app.

export const ROLES = {
  ADMIN: 'ADMIN',
  STUDENT: 'STUDENT',
};

// Which roles are allowed to view each named feature/route.
export const PERMISSIONS = {
  home: [ROLES.ADMIN, ROLES.STUDENT],
  register: [ROLES.ADMIN, ROLES.STUDENT],
  login: [ROLES.ADMIN, ROLES.STUDENT],
  dashboard: [ROLES.ADMIN], // student history + add/delete is admin-only
};

export function canAccess(feature, role) {
  const allowed = PERMISSIONS[feature];
  if (!allowed) return false;
  return allowed.includes(role);
}

export function isAdmin(role) {
  return role === ROLES.ADMIN;
}

import { db } from '../../db'
import { auditLogs, employees } from '../../db/schema'
import { and, eq, ilike } from 'drizzle-orm'
import { getPagination } from '../../utils/pagination'
import { AppError } from '../../utils/AppError'
import { logAudit } from '../audit/audit.service'
import { assertExists } from '../../utils/assertExists'
import { SYSTEM_USER_ID } from '../../constants/system'

export const createEmployee = async (data: any, userId?: string) => {
  //const [employee] = await db.insert(employees).values(data).returning()
  const result = await db.insert(employees).values(data).returning()

  const employee = assertExists(result[0], 'Failed to create employee')

  await logAudit({
    tableName: 'employees',
    recordId: employee.id,
    action: 'CREATE',
    oldData: null,
    newData: employee,
    performedBy: userId,
  })

  return employee
}

export const getEmployeeById = async (id: string) => {
  return db.query.employees.findFirst({
    where: eq(employees.id, id),
  })
}

export const updateEmployee = async (
  id: string,
  data: any,
  version: number,
  userId?: string,
) => {
  return db.transaction(async (tx) => {
    // 1️⃣ Fetch existing inside transaction
    const existing = await tx.query.employees.findFirst({
      where: eq(employees.id, id),
    })

    if (!existing) {
      throw new AppError('Employee not found', 404)
    }

    // 2️⃣ Update with optimistic locking
    const result = await tx
      .update(employees)
      .set({ ...data, version: version + 1 })
      .where(and(eq(employees.id, id), eq(employees.version, version)))
      .returning()

    const updated = result[0]

    if (!updated) {
      throw new AppError('Version conflict', 409)
    }

    // 3️⃣ Insert audit inside same transaction
    await tx.insert(auditLogs).values({
      tableName: 'employees',
      recordId: id,
      action: 'UPDATE',
      oldData: existing,
      newData: updated,
      performedBy: userId ?? SYSTEM_USER_ID,
    })

    return updated
  })
}

export const softDeleteEmployee = async (id: string, userId?: string) => {
  return db.transaction(async (tx) => {
    // 1️⃣ Fetch existing employee
    const existing = await tx.query.employees.findFirst({
      where: eq(employees.id, id),
    })

    if (!existing) {
      throw new Error('Employee not found')
    }

    // 2️⃣ Perform soft delete
    await tx
      .update(employees)
      .set({
        archivedAt: new Date(),
        isDeleted: true,
        archivedBy: userId ?? SYSTEM_USER_ID,
        version: existing.version + 1,
      })
      .where(eq(employees.id, id))

    // 3️⃣ Log audit
    await tx.insert(auditLogs).values({
      tableName: 'employees',
      recordId: id,
      action: 'DELETE',
      oldData: existing,
      newData: null,
      performedBy: userId,
    })

    return true
  })
}

export const listEmployees = async (query: any) => {
  const { page, limit, search, departmentId, employeeId } = query
  const { offset } = getPagination(page, limit)

  const filters = [eq(employees.isDeleted, false)]

  if (employeeId) {
    filters.push(eq(employees.id, employeeId))
  }

  if (departmentId) {
    filters.push(eq(employees.departmentId, departmentId))
  }

  if (search) {
    filters.push(ilike(employees.firstName, `%${search}%`))
  }

  if (departmentId) {
    filters.push(eq(employees.departmentId, departmentId))
  }

  //if (status) {
  //  filters.push(eq(employees.employmentStatus, status))
  //}

  return db.query.employees.findMany({
    where: filters.length ? and(...filters) : undefined,
    limit,
    offset,
  })
}

import { db } from '../../db'
import { auditLogs } from '../../db/schema'

export const logAudit = async ({
  tableName,
  recordId,
  action,
  oldData,
  newData,
  performedBy,
}: any) => {
  await db.insert(auditLogs).values({
    tableName,
    recordId,
    action,
    oldData,
    newData,
    performedBy,
  })
}

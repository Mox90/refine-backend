import { Request, Response } from 'express'
import * as service from './employees.service'
import {
  createEmployeeSchema,
  updateEmployeeSchema,
  listEmployeeQuerySchema,
} from './employees.schema'
import { asyncHandler } from '../../utils/asyncHandler'
import { AppError } from '../../utils/AppError'

export const create = async (req: Request, res: Response) => {
  const data = createEmployeeSchema.parse(req.body)
  const result = await service.createEmployee(data)
  res.status(201).json(result)
}

export const getById = asyncHandler(
  async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params
    if (!id) {
      return res.status(400).json({ message: 'Employee ID is required' })
    }

    const result = await service.getEmployeeById(id)

    if (!result) {
      throw new AppError('Employee not found', 404)
    }

    res.json(result)
  },
)

export const update = asyncHandler(
  async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params
    if (!id) {
      return res.status(400).json({ message: 'Employee ID is required' })
    }

    const data = updateEmployeeSchema.parse(req.body)
    const version = Number(req.headers['x-version'])

    //const result = await service.updateEmployee(id, data, version, 'system')
    const result = await service.updateEmployee(id, data, version)
    res.json(result)
  },
)

export const remove = asyncHandler(
  async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params
    if (!id) {
      return res.status(400).json({ message: 'Employee ID is required' })
    }

    await service.softDeleteEmployee(id)
    res.status(204).send()
  },
)

export const list = asyncHandler(async (req: Request, res: Response) => {
  const query = listEmployeeQuerySchema.parse(req.query)
  const result = await service.listEmployees(query)
  res.json(result)
})

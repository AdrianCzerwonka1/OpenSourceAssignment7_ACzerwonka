const { buildSchema } = require('graphql')
const Employee = require('../models/Employee')

// define the schema
const schema = buildSchema(`
    type Employee {
        id: ID
        firstName: String
        lastName: String
        department: String
        startDate: String
        jobTitle: String
        salary: Float
    }

    type Query {
        getAllEmployees: [Employee]
        getEmployee(id: ID!): Employee
    }

    type Mutation {
        createEmployee(
            firstName: String!
            lastName: String!
            department: String!
            startDate: String!
            jobTitle: String!
            salary: Float!
        ): Employee

        updateEmployee(
            id: ID!
            firstName: String
            lastName: String
            department: String
            startDate: String
            jobTitle: String
            salary: Float
        ): Employee

        deleteEmployee(id: ID!): String
    }
`)


const root = {
    // get all employees
    getAllEmployees: async () => {
        try {
            const emps = await Employee.find().lean()
            return emps.map(e => ({
                ...e,
                id: e._id.toString(),
                startDate: e.startDate ? e.startDate.toISOString().split('T')[0] : ''
            }))
        } catch(err) {
            console.log(err)
            throw new Error('Error fetching employees')
        }
    },

    // get one employee by id
    getEmployee: async ({ id }) => {
        try {
            const emp = await Employee.findById(id).lean()
            return {
                ...emp,
                id: emp._id.toString(),
                startDate: emp.startDate ? emp.startDate.toISOString().split('T')[0] : ''
            }
        } catch(err) {
            console.log(err)
            throw new Error('Error fetching employee')
        }
    },

    // create employee
    createEmployee: async ({ firstName, lastName, department, startDate, jobTitle, salary }) => {
        try {
            const newEmp = new Employee({ firstName, lastName, department, startDate, jobTitle, salary })
            const saved = await newEmp.save()
            return {
                ...saved.toObject(),
                id: saved._id.toString(),
                startDate: saved.startDate ? saved.startDate.toISOString().split('T')[0] : ''
            }
        } catch(err) {
            console.log(err)
            throw new Error('Error creating employee')
        }
    },

    // update employee
    updateEmployee: async ({ id, firstName, lastName, department, startDate, jobTitle, salary }) => {
        try {
            const updated = await Employee.findByIdAndUpdate(
                id,
                { firstName, lastName, department, startDate, jobTitle, salary },
                { new: true }
            ).lean()
            return {
                ...updated,
                id: updated._id.toString(),
                startDate: updated.startDate ? updated.startDate.toISOString().split('T')[0] : ''
            }
        } catch(err) {
            console.log(err)
            throw new Error('Error updating employee')
        }
    },

    // delete employee
    deleteEmployee: async ({ id }) => {
        try {
            const emp = await Employee.findByIdAndDelete(id)
            return emp.firstName + ' ' + emp.lastName + ' has been deleted'
        } catch(err) {
            console.log(err)
            throw new Error('Error deleting employee')
        }
    }
}

module.exports = { schema, rootValue: root }

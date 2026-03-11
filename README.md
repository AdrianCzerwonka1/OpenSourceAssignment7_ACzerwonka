
npm install --legacy-peer-deps

Make sure your MongoDB Atlas connection string is in app.js

Run the app
```
node app.js


http://localhost:3000


http://localhost:3000/graphql
```

Get all employees:
```graphql
query {
    getAllEmployees {
        id
        firstName
        lastName
        department
        startDate
        jobTitle
        salary
    }
}
```

Get one employee:
```graphql
query {
    getEmployee(id: "EMPLOYEE_ID") {
        firstName
        lastName
    }
}
```


Create:
```graphql
mutation {
    createEmployee(
        firstName: "John",
        lastName: "Doe",
        department: "Engineering",
        startDate: "2024-01-15",
        jobTitle: "Developer",
        salary: 75000
    ) {
        id
        firstName
    }
}
```

Update:
```graphql
mutation {
    updateEmployee(id: "EMPLOYEE_ID", salary: 80000) {
        id
        salary
    }
}
```

Delete:
```graphql
mutation {
    deleteEmployee(id: "EMPLOYEE_ID")
}
```

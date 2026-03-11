const express = require('express')
const hbs = require('hbs')
const mongoose = require('mongoose')
const { graphqlHTTP } = require('express-graphql')
const path = require('path')

const { schema, rootValue } = require('./graphql/schema')

const app = express()

// connect to mongodb atlas
mongoose.connect('mongodb+srv://cashlessbow9_db_user:XYqJwrSG4Gt9ztrl@cluster0.d4ma2q4.mongodb.net/Empl?appName=Cluster0')
.then(() => {
    console.log('connected to mongodb')
})
.catch((err) => {
    console.log(err)
})

// set up hbs
app.set('view engine', 'hbs')
app.set('views', path.join(__dirname, 'views'))
hbs.registerPartials(path.join(__dirname, 'views/partials'))

// middleware
app.use(express.urlencoded({ extended: false }))
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))


app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: rootValue,
    graphiql: true
}))

// views
app.get('/', (req, res) => {
    res.render('index', { title: 'Add Employee' })
})

app.get('/employees', (req, res) => {
    res.render('employees', { title: 'All Employees' })
})

app.get('/employees/:id/edit', (req, res) => {
    res.render('edit', { title: 'Edit Employee', id: req.params.id })
})

// start server
app.listen(3000, () => {
    console.log('server started on port 3000')
})

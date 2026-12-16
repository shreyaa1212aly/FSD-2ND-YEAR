
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Define schema
const schema = buildSchema(`
    type Student {
        id: ID!
        name: String!
        age: Int!
        course: String!
    }

    type Query {
        hello: String
        getStudents: [Student]
        getStudent(id: ID!): Student
    }

    type Mutation {
        addStudent(name: String!, age: Int!, course: String!): Student
    }
`);

// Student data
let students = [
    { id: "1", name: "Rahul", age: 21, course: "CSE" },
    { id: "2", name: "Priya", age: 20, course: "IT" }
];

// Resolvers
const root = {
    hello: () => "Hello GraphQL!",

    getStudents: () => students,

    getStudent: ({ id }) =>
        students.find(student => student.id === id),

    addStudent: ({ name, age, course }) => {
        const student = {
            id: String(students.length + 1),
            name,
            age,
            course
        };

        students.push(student);
        return student;
    }
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log("GraphQL API running at http://localhost:4000/graphql");
});

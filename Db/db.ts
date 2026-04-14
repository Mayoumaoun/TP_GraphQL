export const DB={
     users : [
            { id: 1, name: "Alice", email: "alice@example.com" , role: "ADMIN"},
            { id: 2, name: "Bob", email: "bob@example.com", role: "USER" },
            { id: 3, name: "Charlie", email: "charlie@example.com", role: "USER" },
            ],
    skills : [
            { id: 1, designation: "TypeScript" },
            { id: 2, designation: "GraphQL" },
            { id: 3, designation: "Docker" },
            { id: 4, designation: "React" },
            ],
    cvs : [
            { id: 1, userId: 1, name: "Alice's CV", age: 35, job: "teacher" },
            { id: 2, userId: 2, name: "Bob's CV", age: 41, job: "engineer" },
            { id: 3, userId: 3, name: "Charlie's CV", age: 39, job: "architect" },
            ],
    cvSkills : [
            { cvId: 1, skillId: 1 }, // Alice knows TypeScript
            { cvId: 1, skillId: 2 }, // Alice knows GraphQL
            { cvId: 2, skillId: 3 }, // Bob knows Docker
            { cvId: 2, skillId: 4 }, // Bob knows React
            { cvId: 3, skillId: 1 }, // Charlie knows TypeScript
            { cvId: 3, skillId: 4 }, // Charlie knows React
            ]

}

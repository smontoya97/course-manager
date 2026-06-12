import type { Author, Course } from "./types";

export const mockedCoursesList: Course[] = [
  {
    id: "de5aaa59-90f5-4dbc-b8a9-aaf205c551ba",
    title: "JavaScript",
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
                    has been the industry's standard dummy text ever since the 1500s, when an unknown
                    printer took a galley of type and scrambled it to make a type specimen book. It has survived
                    not only five centuries, but also the leap into electronic typesetting, remaining essentially
                    unchanged.`,
    creationDate: "08/03/2021",
    duration: 160,
    authors: [
      "27cc3006-e93a-4748-8ca8-73d06aa93b6d",
      "f762978b-61eb-4096-812b-ebde22838167",
    ],
  },
  {
    id: "b5630fdd-7bf7-4d39-b75a-2b5906fd0916",
    title: "Angular",
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
                    has been the industry's standard dummy text ever since the 1500s, when an unknown
                    printer took a galley of type and scrambled it to make a type specimen book.`,
    creationDate: "10/11/2020",
    duration: 210,
    authors: [
      "df32994e-b23d-497c-9e4d-84e4dc02882f",
      "095a1817-d45b-4ed7-9cf7-b2417bcbf748",
    ],
  },
  {
    id: "c9d7f3f2-8b12-4e6a-9c0f-2f7a1d4c5b61",
    title: "React",
    description: `React is a JavaScript library for building user interfaces with reusable components and a
                    declarative approach to rendering. It helps create modern, interactive web experiences.`,
    creationDate: "15/04/2022",
    duration: 120,
    authors: [
      "27cc3006-e93a-4748-8ca8-73d06aa93b6d",
      "df32994e-b23d-497c-9e4d-84e4dc02882f",
    ],
  },
  {
    id: "a4f1c2e8-3b9d-4f7a-8c22-91d6b67e3a4f",
    title: "Node.js",
    description: `Node.js enables server-side JavaScript execution and is commonly used to build fast and
                    scalable applications, APIs, and backend services.`,
    creationDate: "22/09/2021",
    duration: 180,
    authors: [
      "f762978b-61eb-4096-812b-ebde22838167",
      "095a1817-d45b-4ed7-9cf7-b2417bcbf748",
    ],
  },
  {
    id: "e7b18c4a-5f2d-4d7b-8a23-6bb9c8f1d0e2",
    title: "TypeScript",
    description: `TypeScript adds static typing to JavaScript, making code more predictable and easier to
                    maintain in large applications and teams.`,
    creationDate: "03/01/2023",
    duration: 140,
    authors: [
      "27cc3006-e93a-4748-8ca8-73d06aa93b6d",
      "095a1817-d45b-4ed7-9cf7-b2417bcbf748",
    ],
  },
];

export const mockedAuthorsList: Author[] = [
  {
    id: "27cc3006-e93a-4748-8ca8-73d06aa93b6d",
    name: "Vasiliy Dobkin",
  },
  {
    id: "f762978b-61eb-4096-812b-ebde22838167",
    name: "Nicolas Kim",
  },
  {
    id: "df32994e-b23d-497c-9e4d-84e4dc02882f",
    name: "Anna Sidorenko",
  },
  {
    id: "095a1817-d45b-4ed7-9cf7-b2417bcbf748",
    name: "Valentina Larina",
  },
  {
    id: "6a5bcf1d-9b1e-4f2a-8e3d-3d6f4b7c2a11",
    name: "Dmitriy Petrov",
  },
  {
    id: "2c4e7f9a-1d3b-4b6c-9f2e-5a8d7c1e4b29",
    name: "Olga Sokolova",
  },
];

export interface User {
  id: string;
  email: string;
  name: string;
}

export const users: User[] = [
  {
    id: "1",
    email: "john.doe@example.com",
    name: "John Doe",
  },
  {
    id: "2",
    email: "jane.smith@example.com",
    name: "Jane Smith",
  },
];

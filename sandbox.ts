let nextUserId = 1;

type User = {
  id: number;
  username: string;
  role: "member" | "contributor" | "admin";
};

type UpdatedUser = Partial<User>;

const users: User[] = [
  { id: nextUserId++, username: "john_doe", role: "member" },
  { id: nextUserId++, username: "jane_smith", role: "contributor" },
  { id: nextUserId++, username: "alice_jones", role: "admin" },
  { id: nextUserId++, username: "charlie_brown", role: "member" },
];

const updateUser = (id: number, updates: UpdatedUser) => {
  const foundUser = users.find((user) => user.id === id);
  if (!foundUser) {
    console.error("User not found for the given id: ", id);
    return;
  }
  Object.assign(foundUser, updates);
};

const addNewUser = (newUser: Omit<User, "id">): User => {
  const user: User = { id: nextUserId++, ...newUser };
  users.push(user);
  return user;
};

// updateUser(1, { username: "new_john_doe" });
// updateUser(4, { role: "contributor" });

addNewUser({ username: "joe_schema", role: "member" });

console.log(users);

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

const gameScores = [14, 21, 33, 42, 59];
const favoriteThings = ["raindrops on roses", "whiskers on kittens", "bright copper kettles", "warm woolen mittens"];
const voters = [
  { name: "Alice", age: 42 },
  { name: "Bob", age: 77 },
];

const getLastItem = <PlaceholderType>(array: PlaceholderType[]): PlaceholderType | undefined => {
  return array[array.length - 1];
};

/**
 * Mini-challenge: call `getLastItem` (and console.log the returned value)
 * on each of the 3 arrays above. Hover over different values to see what the Intellisense
 * says about the types for each one.
 */
const a = getLastItem(gameScores);
const b = getLastItem(favoriteThings);
const c = getLastItem(voters);

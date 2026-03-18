let idCount = 1;

let users = [];

//##### Add user #####

export const addUser = (req, res) => {
  const { name, email } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || (!name.trim() && !email)) {
    return res.status(400).send("Invalid Characters");
  }
  if (!name || !name.trim() || !email) {
    return res.status(400).send("All fields are required");
  }
  if (!emailRegex.test(email)) {
    return res.status(400).send("Invalid email");
  }

  // check if name already exists

  const userName = users.find((user) => user.name === name.toLowerCase());
  if (userName) {
    return res
      .status(400)
      .send(`user, ${userName.name} already exists. Choose another name.`);
  }

  // check if email already exists

  const userEmail = users.find((user) => user.email === email);
  if (userEmail) {
    return res.status(409).send(`Email already exists. Choose another email.`);
  }

  //add user to database

  users.push({ id: idCount++, name: name.toLowerCase(), email });

  //return user added successfully if name and email is not empty and email is not invalid

  res.status(201).send(`User, ${name} created successfully`);
  console.log(users);
};

//###### Get all users #####

export const getAllUsers = (req, res) => {
  return res.status(200).json(users);
};

//get user by id

export const getUserById = (req, res) => {
  //destructure id from query parameter
  const id = req.params.id;
  console.log(id);
  //find user from user array
  const user = users.find((user) => user.id === Number(id));
  console.log(user);

  //send error message if user is not found
  if (!user) return res.status(404).send("User not found");

  //return success if user is found
  res.status(200).json(user);
};

//##### Update user #####

export const updateUser = (req, res) => {
  const id = req.params.id;
  const { name, email } = req.body;

  if (!name || !name.trim() || !email || !email.trim()) {
    return res.status(400).send("Fields cannot be empty");
  }

  const user = users.find((user) => user.id === Number(id));
  console.log(user);
  if (!user) return res.status(404).send("User not found");
  user.name = name.toLowerCase();
  user.email = email;

  res.status(200).json({
    message: `user name and email updated to ${user.name} and ${user.email}`,
    data: { name: user.name, email: user.email },
  });

  console.log(users);
};

//##### Delete user #####

export const deleteUser = (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  if (!user) return res.status(404).send("user not found");

  // delete user fro data base

  users = users.filter((user) => user.id !== id);

  res.status(200).send(`user, ${user.name} deleted successfully`);

  console.log(users);
};

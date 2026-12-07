const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());

//*--Q1: Create an API that adds a new user to your users stored in a JSON file.
app.post('/user', (req, res) => {
  const { name, age, email } = req.body;
  const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'));
  if (users.some((u) => u.email === email)) {
    return res.status(409).json({message:'Email already exists.'});
  }
  const id = users.length ? Math.max(...users.map((u) => u.id)) + 1:1;
  users.push({ id, name, age, email });
  fs.writeFileSync('./users.json', JSON.stringify(users));
  res.status(201).json({message:'User added successfully.'});
});

//*--Q2: Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params.
app.patch('/user/:id', (req, res) => {
  const id = Number(req.params.id);
  const { name, age, email } = req.body;
  const users = JSON.parse(fs.readFileSync('./users.json','utf8'));
  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({message: 'User ID not found.'});
  }
  const updated = [];
  if (name !== undefined) { user.name = name; updated.push('name'); }
  if (age !== undefined) { user.age = age; updated.push('age'); }
  if (email !== undefined) { user.email = email; updated.push('email'); }
  fs.writeFileSync('./users.json', JSON.stringify(users));
  const field = updated.length === 1 ? ` ${updated[0]}` : '';
  res.json({ message: `User${field} updated successfully.` });
});

//*--Q3: Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params.
app.delete(['/user', '/user/:id'], (req, res) => {
  const id = Number(req.params.id || req.body?.id);
  const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'));
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    return res.status(404).json({message: 'User ID not found.'});
  }
  users.splice(index, 1);
  fs.writeFileSync('./users.json', JSON.stringify(users));
  res.json({message: 'User deleted successfully.'});
});

//*--Q4: Create an API that gets a user by their name. The name will be provided as a query parameter.
app.get('/user/getByName', (req, res) => {
  const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'));
  const user = users.find((u) => u.name === req.query.name);
  if (!user) {
    return res.status(404).json({message: 'User name not found.'});
  }
  res.json(user);
});

//*--Q5: Create an API that gets all users from the JSON file.
app.get('/user', (req, res) => {
  const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'));
  res.json(users);
});

//*--Q6: Create an API that filters users by minimum age.
app.get('/user/filter', (req, res) => {
  const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'));
  const filtered = users.filter((u) => u.age >= Number(req.query.minAge));
  if (!filtered.length) {
    return res.status(404).json({message: 'no user found'});
  }
  res.json(filtered);
});

//*--Q7: Create an API that gets User by ID.
app.get('/user/:id', (req, res) => {
  const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'));
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({message: 'User not found.'});
  }
  res.json(user);
});

app.listen(3000, () => console.log('Server running on port 3000'));
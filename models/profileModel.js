let profiles = [
  {
    id: 1,
    name: "Aliya Nurova",
    email: "aliya@example.com",
    title: "Backend Developer",
    bio: "I build REST APIs with Node.js and Express."
  }
];

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find((p) => p.id === id);
}

module.exports = { getAll, getById };
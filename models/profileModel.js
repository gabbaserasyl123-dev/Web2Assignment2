let profiles = [
  {
    id: 1,
    name: "Aliya Nurova",
    email: "aliya@example.com",
    title: "Backend Developer",
    bio: "I build REST APIs with Node.js and Express."
  }
];

let nextId = 2;

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find((p) => p.id === id);
}

function create(data) {
  const profile = {
    id: nextId++,
    name: data.name,
    email: data.email,
    title: data.title,
    bio: data.bio
  };
  profiles.push(profile);
  return profile;
}

function update(id, data) {
  const profile = getById(id);
  if (!profile) {
    return null;
  }
  profile.name = data.name;
  profile.email = data.email;
  profile.title = data.title;
  profile.bio = data.bio;
  return profile;
}

function remove(id) {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) {
    return null;
  }
  const deleted = profiles.splice(index, 1);
  return deleted[0];
}

module.exports = { getAll, getById, create, update, remove };
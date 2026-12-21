const Profile = require("../models/profileModel");

function getAllProfiles(req, res) {
  res.status(200).json(Profile.getAll());
}

function getProfileById(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "ID must be a number" });
  }
  const profile = Profile.getById(id);
  if (!profile) {
    return res.status(404).json({ error: "Profile not found" });
  }
  res.status(200).json(profile);
}

module.exports = { getAllProfiles, getProfileById };
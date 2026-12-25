
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Chauffeur = require("../models/Chouffeur");
const generateToken = require("../utils/generateToken");
const asyncHandler = require("../utils/asyncHandler");

// Création d'un compte chauffeur
const register = asyncHandler(async (req, res) => {
  const {
    nom,
    prenom,
    email,
    password,
    telephone,
    CIN,
    permisConduire
  } = req.body;

  if (!nom || !prenom || !email || !password || !CIN || !permisConduire) {
    return res.status(400).json({
      message: "Veuillez remplir tous les champs obligatoires"
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingChauffeur = await Chauffeur.findOne({
    $or: [{ email: normalizedEmail }, { CIN }]
  });

  if (existingChauffeur) {
    return res.status(409).json({
      message: "Email ou CIN déjà utilisé"
    });
  }

  // Le mot de passe du chauffeur est hashé
  const hashedPassword = await bcrypt.hash(password, 12);

  const chauffeur = await Chauffeur.create({
    nom,
    prenom,
    email: normalizedEmail,
    password: hashedPassword,
    telephone,
    CIN,
    permisConduire
  });

  res.status(201).json({
    message: "Chauffeur créé avec succès",
    chauffeur: {
      id: chauffeur._id,
      nom: chauffeur.nom,
      prenom: chauffeur.prenom,
      email: chauffeur.email,
      telephone: chauffeur.telephone,
      CIN: chauffeur.CIN,
      permisConduire: chauffeur.permisConduire,
      disponibilite: chauffeur.disponibilite
    },
    token: generateToken(chauffeur._id)
  });
});

// Connexion administrateur et chauffeur
const login = asyncHandler(async (req, res) => {
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email et mot de passe obligatoires"
    });
  }

  // 1. Vérification administrateur (sans hash)
  if (
    email === process.env.ADMIN_EMAIL?.trim().toLowerCase() &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = jwt.sign(
      { role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    return res.status(200).json({
      message: "Connexion réussie",
      role: "admin",
      token,
      redirect: "/admin/dashboard"
    });
  }

  // 2. Vérification chauffeur
  const chauffeur = await Chauffeur.findOne({ email })
    .select("+password");

  if (
    !chauffeur ||
    !(await bcrypt.compare(password, chauffeur.password))
  ) {
    return res.status(401).json({
      message: "Identifiants incorrects"
    });
  }

  const token = jwt.sign(
    { id: chauffeur._id, role: "chauffeur" },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );

  return res.status(200).json({
    message: "Connexion réussie",
    role: "chauffeur",
    chauffeur: {
      id: chauffeur._id,
      nom: chauffeur.nom,
      prenom: chauffeur.prenom,
      email: chauffeur.email
    },
    token,
    redirect: "/chauffeur/dashboard"
  });
});

module.exports = { register, login };

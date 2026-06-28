const Usuario = require('../models/usuarios');
const usuarioController = {};

usuarioController.getUsuarios = async (req, res) => {
    const usuarios = await Usuario.find();
    res.json(usuarios);
};

usuarioController.addUsuario = async (req, res) => {
    const usuario = new Usuario(req.body);
    await usuario.save();
    res.json({ status: 'Usuario guardado' });
};

module.exports = usuarioController;
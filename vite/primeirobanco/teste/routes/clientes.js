const express = require('express');
const crypto = require('crypto');
const router = express.Router();

const prisma = require('../prisma/client');

// Guarda a senha como "salt:hash" (97 caracteres, cabe no VarChar(100) do schema).
function gerarHash(senha) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(senha, salt, 32).toString('hex');
  return `${salt}:${hash}`;
}

// CADASTRAR CLIENTE
// POST /clientes
router.post('/', async function (req, res) {
  try {
    const { nome, email, telefone, senha } = req.body;

    if (typeof nome !== 'string' || typeof email !== 'string' || typeof senha !== 'string'
      || !nome.trim() || !email.trim() || !senha) {
      return res.status(400).json({ error: 'Nome, e-mail e senha são obrigatórios.' });
    }

    if (senha.length < 6) {
      return res.status(400).json({ error: 'A senha precisa ter pelo menos 6 caracteres.' });
    }

    const cliente = await prisma.cliente.create({
      data: {
        nome: nome.trim(),
        email: email.trim().toLowerCase(),
        telefone: typeof telefone === 'string' && telefone.trim() ? telefone.trim() : null,
        senha: gerarHash(senha),
      },
    });

    // Nunca devolve a senha.
    return res.status(201).json({
      idCliente: cliente.idCliente,
      nome: cliente.nome,
      email: cliente.email,
    });
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'Já existe uma conta com esse e-mail.' });
    }
    console.error('Erro ao cadastrar cliente:', error?.message || error);
    return res.status(500).json({ error: 'Falha ao salvar o cadastro.' });
  }
});

module.exports = router;

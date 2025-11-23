import express from 'express';
import { CreateContact, DeleteContact, getContacts } from '../services/contact.js';


const router = express.Router();

router.post('/contato', async (req, res) => {
    const { name } = req.body;

    if (!name || name.length < 2) {
        return res.json({ error: 'O nome precisa ter pelo menos 2 caracteres' });
    }

    await CreateContact(name);


    res.status(201).json({ contato: name });
});

router.get('/contato', async (req, res) => {
    let list = await getContacts();

    res.json({ contatos: list });
});

router.delete('/contato', async (req, res) => {
    const { name } = req.query;

    if (!name) {
        return res.json({ error: 'Nome é obrigatório para excluir' });
    }

   await DeleteContact(name as string);

    res.json({ message: `Contato ${name} excluído com sucesso` });;
});

export default router;

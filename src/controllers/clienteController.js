const clienteService = require('../services/clienteService');

function telefoneValido(telefone) {
    const apenasDigitos = telefone.replace(/\D/g, '');
    return apenasDigitos.length >= 8;
}

module.exports = {
    async create(req, res) {
        try {
            const { nome, telefone, email, status } = req.body;

            if (!nome || !email) {
                return res.status(400).json({ message: 'Nome e email são obrigatórios.' });
            }

            if (telefone && !telefoneValido(telefone)) {
                return res.status(400).json({ message: 'Telefone deve ter no mínimo 8 dígitos.' });
            }

            const existente = await clienteService.findByEmail(email);
            if (existente) {
                return res.status(400).json({ message: 'Email já cadastrado.' });
            }

            const cliente = await clienteService.create({
                nome,
                telefone: telefone ?? null,
                email,
                status: status ?? 1
            });

            return res.status(200).json({ message: 'Cliente criado com sucesso.', data: cliente });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao criar cliente.', error: error.message });
        }
    },

    async findAll(req, res) {
        try {
            const clientes = await clienteService.findAll();
            return res.status(200).json({ message: 'Clientes listados com sucesso.', data: clientes });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao listar clientes.', error: error.message });
        }
    },

    async findById(req, res) {
        try {
            const id = Number(req.params.id);
            const cliente = await clienteService.findById(id);

            if (!cliente) {
                return res.status(400).json({ message: 'Cliente não encontrado.' });
            }

            return res.status(200).json({ message: 'Cliente encontrado com sucesso.', data: cliente });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao buscar cliente.', error: error.message });
        }
    },

    async update(req, res) {
        try {
            const id = Number(req.params.id);
            const { nome, telefone, email, status } = req.body;

            const cliente = await clienteService.findById(id);
            if (!cliente) {
                return res.status(400).json({ message: 'Cliente não encontrado.' });
            }

            if (!nome || !email) {
                return res.status(400).json({ message: 'Nome e email são obrigatórios.' });
            }

            if (telefone && !telefoneValido(telefone)) {
                return res.status(400).json({ message: 'Telefone deve ter no mínimo 8 dígitos.' });
            }

            const existente = await clienteService.findByEmail(email);
            if (existente && existente.id !== id) {
                return res.status(400).json({ message: 'Email já cadastrado.' });
            }

            const updated = await clienteService.update(id, {
                nome,
                telefone: telefone ?? null,
                email,
                status: status ?? cliente.status
            });

            return res.status(200).json({ message: 'Cliente atualizado com sucesso.', data: updated });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao atualizar cliente.', error: error.message });
        }
    },

    async delete(req, res) {
        try {
            const id = Number(req.params.id);

            const cliente = await clienteService.findById(id);
            if (!cliente) {
                return res.status(400).json({ message: 'Cliente não encontrado.' });
            }

            const totalPets = await clienteService.countPetsByCliente(id);
            if (totalPets > 0) {
                return res.status(400).json({ message: 'Não é permitido deletar cliente que possua pets cadastrados.' });
            }

            await clienteService.delete(id);

            return res.status(200).json({ message: 'Cliente deletado com sucesso.' });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao deletar cliente.', error: error.message });
        }
    }
};

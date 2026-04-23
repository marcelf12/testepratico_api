const petService = require('../services/petService');
const clienteService = require('../services/clienteService');

module.exports = {
    async create(req, res) {
        try {
            const { nome, especie, raca, data_nasc, sexo, cliente_id, status } = req.body;

            if (!nome || !especie || !cliente_id) {
                return res.status(400).json({ message: 'Nome, espécie e cliente_id são obrigatórios.' });
            }

            const cliente = await clienteService.findById(Number(cliente_id));
            if (!cliente) {
                return res.status(400).json({ message: 'Cliente não encontrado.' });
            }

            const existente = await petService.findByClienteAndNome(Number(cliente_id), nome);
            if (existente) {
                return res.status(400).json({ message: 'Já existe um pet com esse nome para este cliente.' });
            }

            const pet = await petService.create({
                nome,
                especie,
                raca: raca ?? null,
                data_nasc: data_nasc ? new Date(data_nasc) : null,
                sexo: sexo ?? null,
                cliente_id: Number(cliente_id),
                status: status ?? 1
            });

            return res.status(200).json({ message: 'Pet criado com sucesso.', data: pet });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao criar pet.', error: error.message });
        }
    },

    async findAll(req, res) {
        try {
            const pets = await petService.findAll();
            return res.status(200).json({ message: 'Pets listados com sucesso.', data: pets });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao listar pets.', error: error.message });
        }
    },

    async findById(req, res) {
        try {
            const id = Number(req.params.id);
            const pet = await petService.findById(id);

            if (!pet) {
                return res.status(400).json({ message: 'Pet não encontrado.' });
            }

            return res.status(200).json({ message: 'Pet encontrado com sucesso.', data: pet });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao buscar pet.', error: error.message });
        }
    },

    async update(req, res) {
        try {
            const id = Number(req.params.id);
            const { nome, especie, raca, data_nasc, sexo, cliente_id, status } = req.body;

            const pet = await petService.findById(id);
            if (!pet) {
                return res.status(400).json({ message: 'Pet não encontrado.' });
            }

            if (!nome || !especie) {
                return res.status(400).json({ message: 'Nome e espécie são obrigatórios.' });
            }

            const clienteAlvo = cliente_id ? Number(cliente_id) : pet.cliente_id;

            if (cliente_id) {
                const cliente = await clienteService.findById(clienteAlvo);
                if (!cliente) {
                    return res.status(400).json({ message: 'Cliente não encontrado.' });
                }
            }

            const existente = await petService.findByClienteAndNome(clienteAlvo, nome);
            if (existente && existente.id !== id) {
                return res.status(400).json({ message: 'Já existe um pet com esse nome para este cliente.' });
            }

            const updated = await petService.update(id, {
                nome,
                especie,
                raca: raca ?? pet.raca,
                data_nasc: data_nasc ? new Date(data_nasc) : pet.data_nasc,
                sexo: sexo ?? pet.sexo,
                cliente_id: clienteAlvo,
                status: status ?? pet.status
            });

            return res.status(200).json({ message: 'Pet atualizado com sucesso.', data: updated });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao atualizar pet.', error: error.message });
        }
    },

    async delete(req, res) {
        try {
            const id = Number(req.params.id);
            const { confirmarCancelamento } = req.body;

            const pet = await petService.findById(id);
            if (!pet) {
                return res.status(400).json({ message: 'Pet não encontrado.' });
            }

            if (confirmarCancelamento !== true) {
                return res.status(400).json({
                    message: 'O tutor precisa confirmar positivamente o cancelamento para remover o pet da fila.'
                });
            }

            const updated = await petService.inactivate(id);

            return res.status(200).json({
                message: 'Pet inativado com sucesso. Os atendimentos permaneceram no banco.',
                data: updated
            });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao deletar pet.', error: error.message });
        }
    }
};

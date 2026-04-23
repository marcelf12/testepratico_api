const veterinarioService = require('../services/veterinarioService');

module.exports = {
    async create(req, res) {
        try {
            const { nome, crmv, especialidade, status } = req.body;

            if (!nome || !crmv || !especialidade) {
                return res.status(400).json({
                    message: 'Nome, CRMV e especialidade são obrigatórios.'
                });
            }

            const existente = await veterinarioService.findByCrmv(crmv);
            if (existente) {
                return res.status(400).json({
                    message: 'CRMV já cadastrado.'
                });
            }

            const veterinario = await veterinarioService.create({
                nome,
                crmv,
                especialidade,
                status: status ?? 1
            });

            return res.status(200).json({
                message: 'Veterinário criado com sucesso.',
                data: veterinario
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao criar veterinário.',
                error: error.message
            });
        }
    },

    async findAll(req, res) {
        try {
            const veterinarios = await veterinarioService.findAll();

            return res.status(200).json({
                message: 'Veterinários listados com sucesso.',
                data: veterinarios
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao listar veterinários.',
                error: error.message
            });
        }
    },

    async findById(req, res) {
        try {
            const id = Number(req.params.id);
            const veterinario = await veterinarioService.findById(id);

            if (!veterinario) {
                return res.status(400).json({
                    message: 'Veterinário não encontrado.'
                });
            }

            return res.status(200).json({
                message: 'Veterinário encontrado com sucesso.',
                data: veterinario
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao buscar veterinário.',
                error: error.message
            });
        }
    },

    async update(req, res) {
        try {
            const id = Number(req.params.id);
            const { nome, crmv, especialidade, status } = req.body;

            const veterinario = await veterinarioService.findById(id);
            if (!veterinario) {
                return res.status(400).json({
                    message: 'Veterinário não encontrado.'
                });
            }

            if (!nome || !crmv || !especialidade) {
                return res.status(400).json({
                    message: 'Nome, CRMV e especialidade são obrigatórios.'
                });
            }

            const existente = await veterinarioService.findByCrmv(crmv);
            if (existente && existente.id !== id) {
                return res.status(400).json({
                    message: 'CRMV já cadastrado.'
                });
            }

            const updated = await veterinarioService.update(id, {
                nome,
                crmv,
                especialidade,
                status: status ?? veterinario.status
            });

            return res.status(200).json({
                message: 'Veterinário atualizado com sucesso.',
                data: updated
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao atualizar veterinário.',
                error: error.message
            });
        }
    },

    async delete(req, res) {
        try {
            const id = Number(req.params.id);
            const veterinario = await veterinarioService.findById(id);

            if (!veterinario) {
                return res.status(400).json({
                    message: 'Veterinário não encontrado.'
                });
            }

            const now = new Date();

            const updated = await veterinarioService.inactivate(id);
            await veterinarioService.cancelFutureAppointments(id, now);

            return res.status(200).json({
                message: 'Veterinário inativado com sucesso. Consultas futuras agendadas foram canceladas e o histórico foi mantido.',
                data: updated
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao deletar veterinário.',
                error: error.message
            });
        }
    }
};
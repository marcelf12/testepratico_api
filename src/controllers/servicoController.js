const servicoService = require('../services/servicoService');

module.exports = {
    async create(req, res) {
        try {
            const { nome, preco_base, duracao_estimada, status } = req.body;

            if (!nome || preco_base === undefined || duracao_estimada === undefined) {
                return res.status(400).json({
                    message: 'Nome, preco_base e duracao_estimada são obrigatórios.'
                });
            }

            if (Number(preco_base) < 0) {
                return res.status(400).json({
                    message: 'Preço base não pode ser negativo.'
                });
            }

            if (Number(duracao_estimada) < 10) {
                return res.status(400).json({
                    message: 'Duração mínima do serviço é 10 minutos.'
                });
            }

            const existente = await servicoService.findByNome(nome);
            if (existente) {
                return res.status(400).json({
                    message: 'Nome do serviço já cadastrado.'
                });
            }

            const servico = await servicoService.create({
                nome,
                preco_base: Number(preco_base),
                duracao_estimada: Number(duracao_estimada),
                status: status ?? 1
            });

            return res.status(200).json({
                message: 'Serviço criado com sucesso.',
                data: servico
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao criar serviço.',
                error: error.message
            });
        }
    },

    async findAll(req, res) {
        try {
            const servicos = await servicoService.findAll();

            return res.status(200).json({
                message: 'Serviços listados com sucesso.',
                data: servicos
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao listar serviços.',
                error: error.message
            });
        }
    },

    async findById(req, res) {
        try {
            const id = Number(req.params.id);
            const servico = await servicoService.findById(id);

            if (!servico) {
                return res.status(400).json({
                    message: 'Serviço não encontrado.'
                });
            }

            return res.status(200).json({
                message: 'Serviço encontrado com sucesso.',
                data: servico
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao buscar serviço.',
                error: error.message
            });
        }
    },

    async update(req, res) {
        try {
            const id = Number(req.params.id);
            const { nome, preco_base, duracao_estimada, status } = req.body;

            const servico = await servicoService.findById(id);
            if (!servico) {
                return res.status(400).json({
                    message: 'Serviço não encontrado.'
                });
            }

            if (!nome || preco_base === undefined || duracao_estimada === undefined) {
                return res.status(400).json({
                    message: 'Nome, preco_base e duracao_estimada são obrigatórios.'
                });
            }

            if (Number(preco_base) < 0) {
                return res.status(400).json({
                    message: 'Preço base não pode ser negativo.'
                });
            }

            if (Number(duracao_estimada) < 10) {
                return res.status(400).json({
                    message: 'Duração mínima do serviço é 10 minutos.'
                });
            }

            const existente = await servicoService.findByNome(nome);
            if (existente && existente.id !== id) {
                return res.status(400).json({
                    message: 'Nome do serviço já cadastrado.'
                });
            }

            const updated = await servicoService.update(id, {
                nome,
                preco_base: Number(preco_base),
                duracao_estimada: Number(duracao_estimada),
                status: status ?? servico.status
            });

            return res.status(200).json({
                message: 'Serviço atualizado com sucesso.',
                data: updated
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao atualizar serviço.',
                error: error.message
            });
        }
    },

    async delete(req, res) {
        try {
            const id = Number(req.params.id);
            const servico = await servicoService.findById(id);

            if (!servico) {
                return res.status(400).json({
                    message: 'Serviço não encontrado.'
                });
            }

            const updated = await servicoService.inactivate(id);

            return res.status(200).json({
                message: 'Serviço inativado com sucesso.',
                data: updated
            });
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao deletar serviço.',
                error: error.message
            });
        }
    }
};
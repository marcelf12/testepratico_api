const atendimentoService = require('../services/atendimentoService');
const petService = require('../services/petService');
const servicoService = require('../services/servicoService');
const veterinarioService = require('../services/veterinarioService');

module.exports = {
    async create(req, res) {
        try {
            const { pet_id, servico_id, veterinario_id, data, preco_final } = req.body;

            if (!pet_id || !servico_id || !veterinario_id || !data || preco_final === undefined) {
                return res.status(400).json({
                    message: 'pet_id, servico_id, veterinario_id, data e preco_final são obrigatórios.'
                });
            }

            const pet = await petService.findById(Number(pet_id));
            if (!pet || pet.status !== 1) {
                return res.status(400).json({ message: 'Pet inválido ou inativo.' });
            }

            const servico = await servicoService.findById(Number(servico_id));
            if (!servico || servico.status !== 1) {
                return res.status(400).json({ message: 'Serviço inválido ou inativo.' });
            }

            const veterinario = await veterinarioService.findById(Number(veterinario_id));
            if (!veterinario || veterinario.status !== 1) {
                return res.status(400).json({ message: 'Veterinário inválido ou inativo.' });
            }

            if (Number(preco_final) < Number(servico.preco_base)) {
                return res.status(400).json({
                    message: 'preco_final não pode ser menor que o preco_base do serviço.'
                });
            }

            const dataAtendimento = new Date(data);
            const agora = new Date();

            if (dataAtendimento < agora) {
                return res.status(400).json({
                    message: 'Data do atendimento não pode estar no passado para agendamento.'
                });
            }

            const duplicado = await atendimentoService.findDuplicate(
                Number(pet_id),
                Number(servico_id),
                data
            );

            if (duplicado) {
                return res.status(400).json({
                    message: 'Não pode existir duplicidade de mesmo pet, mesmo serviço e mesma data.'
                });
            }

            const atendimento = await atendimentoService.create({
                pet_id: Number(pet_id),
                servico_id: Number(servico_id),
                veterinario_id: Number(veterinario_id),
                data: dataAtendimento,
                preco_final: Number(preco_final),
                status: 'AGENDADA'
            });

            return res.status(200).json({ message: 'Atendimento criado com sucesso.', data: atendimento });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao criar atendimento.', error: error.message });
        }
    },

    async findAll(req, res) {
        try {
            const atendimentos = await atendimentoService.findAll();
            return res.status(200).json({ message: 'Atendimentos listados com sucesso.', data: atendimentos });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao listar atendimentos.', error: error.message });
        }
    },

    async findById(req, res) {
        try {
            const id = Number(req.params.id);
            const atendimento = await atendimentoService.findById(id);

            if (!atendimento) {
                return res.status(400).json({ message: 'Atendimento não encontrado.' });
            }

            return res.status(200).json({ message: 'Atendimento encontrado com sucesso.', data: atendimento });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao buscar atendimento.', error: error.message });
        }
    },

    async update(req, res) {
        try {
            const id = Number(req.params.id);
            const { pet_id, servico_id, veterinario_id, data, preco_final, status } = req.body;

            const atendimentoAtual = await atendimentoService.findById(id);
            if (!atendimentoAtual) {
                return res.status(400).json({ message: 'Atendimento não encontrado.' });
            }

            const petAlvo = pet_id ? Number(pet_id) : atendimentoAtual.pet_id;
            const servicoAlvo = servico_id ? Number(servico_id) : atendimentoAtual.servico_id;
            const veterinarioAlvo = veterinario_id ? Number(veterinario_id) : atendimentoAtual.veterinario_id;

            const pet = await petService.findById(petAlvo);
            if (!pet || pet.status !== 1) {
                return res.status(400).json({ message: 'Pet inválido ou inativo.' });
            }

            const servico = await servicoService.findById(servicoAlvo);
            if (!servico || servico.status !== 1) {
                return res.status(400).json({ message: 'Serviço inválido ou inativo.' });
            }

            const veterinario = await veterinarioService.findById(veterinarioAlvo);
            if (!veterinario || veterinario.status !== 1) {
                return res.status(400).json({ message: 'Veterinário inválido ou inativo.' });
            }

            const precoFinal = preco_final !== undefined ? Number(preco_final) : atendimentoAtual.preco_final;
            if (precoFinal < Number(servico.preco_base)) {
                return res.status(400).json({
                    message: 'preco_final não pode ser menor que o preco_base do serviço.'
                });
            }

            const dataAtendimento = data ? new Date(data) : atendimentoAtual.data;
            if (data) {
                const agora = new Date();
                if (dataAtendimento < agora) {
                    return res.status(400).json({
                        message: 'Data do atendimento não pode estar no passado para agendamento.'
                    });
                }

                const duplicado = await atendimentoService.findDuplicate(petAlvo, servicoAlvo, data);
                if (duplicado && duplicado.id !== id) {
                    return res.status(400).json({
                        message: 'Não pode existir duplicidade de mesmo pet, mesmo serviço e mesma data.'
                    });
                }
            }

            const statusValidos = ['AGENDADA', 'EM_ANDAMENTO', 'CONCLUIDA', 'CANCELADA'];
            if (status && !statusValidos.includes(status)) {
                return res.status(400).json({ message: 'Status inválido.' });
            }

            const updated = await atendimentoService.update(id, {
                pet_id: petAlvo,
                servico_id: servicoAlvo,
                veterinario_id: veterinarioAlvo,
                data: dataAtendimento,
                preco_final: precoFinal,
                status: status ?? atendimentoAtual.status
            });

            return res.status(200).json({ message: 'Atendimento atualizado com sucesso.', data: updated });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao atualizar atendimento.', error: error.message });
        }
    },

    async delete(req, res) {
        try {
            const id = Number(req.params.id);

            const atendimento = await atendimentoService.findById(id);
            if (!atendimento) {
                return res.status(400).json({ message: 'Atendimento não encontrado.' });
            }

            await atendimentoService.delete(id);

            return res.status(200).json({ message: 'Atendimento deletado com sucesso.' });
        } catch (error) {
            return res.status(400).json({ message: 'Erro ao deletar atendimento.', error: error.message });
        }
    }
};

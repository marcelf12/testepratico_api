const atendimentoRepository = require('../repositories/atendimentoRepository');

module.exports = {
    create(data) {
        return atendimentoRepository.create(data);
    },

    findAll() {
        return atendimentoRepository.findAll();
    },

    findById(id) {
        return atendimentoRepository.findById(id);
    },

    findDuplicate(pet_id, servico_id, data) {
        return atendimentoRepository.findDuplicate(pet_id, servico_id, data);
    },

    update(id, data) {
        return atendimentoRepository.update(id, data);
    },

    delete(id) {
        return atendimentoRepository.delete(id);
    }
};

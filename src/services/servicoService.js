const servicoRepository = require('../repositories/servicoRepository');

module.exports = {
    create(data) {
        return servicoRepository.create(data);
    },

    findAll() {
        return servicoRepository.findAll();
    },

    findById(id) {
        return servicoRepository.findById(id);
    },

    findByNome(nome) {
        return servicoRepository.findByNome(nome);
    },

    update(id, data) {
        return servicoRepository.update(id, data);
    },

    inactivate(id) {
        return servicoRepository.inactivate(id);
    }
};

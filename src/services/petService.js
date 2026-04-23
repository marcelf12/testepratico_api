const petRepository = require('../repositories/petRepository');

module.exports = {
    create(data) {
        return petRepository.create(data);
    },

    findAll() {
        return petRepository.findAll();
    },

    findById(id) {
        return petRepository.findById(id);
    },

    findByClienteAndNome(cliente_id, nome) {
        return petRepository.findByClienteAndNome(cliente_id, nome);
    },

    update(id, data) {
        return petRepository.update(id, data);
    },

    inactivate(id) {
        return petRepository.inactivate(id);
    }
};
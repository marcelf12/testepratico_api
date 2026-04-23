const clienteRepository = require('../repositories/clienteRepository');

module.exports = {
    create(data) {
        return clienteRepository.create(data);
    },

    findAll() {
        return clienteRepository.findAll();
    },

    findById(id) {
        return clienteRepository.findById(id);
    },

    findByEmail(email) {
        return clienteRepository.findByEmail(email);
    },

    update(id, data) {
        return clienteRepository.update(id, data);
    },

    delete(id) {
        return clienteRepository.delete(id);
    },

    countPetsByCliente(id) {
        return clienteRepository.countPetsByCliente(id);
    }
};
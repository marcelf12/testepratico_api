const veterinarioRepository = require('../repositories/veterinarioRepository');

module.exports = {
    create(data) {
        return veterinarioRepository.create(data);
    },

    findAll() {
        return veterinarioRepository.findAll();
    },

    findById(id) {
        return veterinarioRepository.findById(id);
    },

    findByCrmv(crmv) {
        return veterinarioRepository.findByCrmv(crmv);
    },

    update(id, data) {
        return veterinarioRepository.update(id, data);
    },

    inactivate(id) {
        return veterinarioRepository.inactivate(id);
    },

    cancelFutureAppointments(veterinario_id, now) {
        return veterinarioRepository.cancelFutureAppointments(veterinario_id, now);
    },

    countAtendimentos(id) {
        return veterinarioRepository.countAtendimentos(id);
    }
};
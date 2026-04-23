const prisma = require('../../prisma/client');

module.exports = {
    create(data) {
        return prisma.cliente.create({ data });
    },

    findAll() {
        return prisma.cliente.findMany({ orderBy: { id: 'asc' } });
    },

    findById(id) {
        return prisma.cliente.findUnique({ where: { id } });
    },

    findByEmail(email) {
        return prisma.cliente.findUnique({ where: { email } });
    },

    update(id, data) {
        return prisma.cliente.update({ where: { id }, data });
    },

    delete(id) {
        return prisma.cliente.delete({ where: { id } });
    },

    countPetsByCliente(id) {
        return prisma.pet.count({ where: { cliente_id: id, status: 1 } });
    }
};

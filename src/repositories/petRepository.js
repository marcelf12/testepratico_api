const prisma = require('../../prisma/client');

module.exports = {
    create(data) {
        return prisma.pet.create({ data });
    },

    findAll() {
        return prisma.pet.findMany({
            include: { cliente: true },
            orderBy: { id: 'asc' }
        });
    },

    findById(id) {
        return prisma.pet.findUnique({
            where: { id },
            include: { cliente: true }
        });
    },

    findByClienteAndNome(cliente_id, nome) {
        return prisma.pet.findUnique({
            where: { cliente_id_nome: { cliente_id, nome } }
        });
    },

    update(id, data) {
        return prisma.pet.update({ where: { id }, data });
    },

    inactivate(id) {
        return prisma.pet.update({ where: { id }, data: { status: 0 } });
    }
};

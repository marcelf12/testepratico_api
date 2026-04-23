const prisma = require('../../prisma/client');

module.exports = {
    create(data) {
        return prisma.servico.create({ data });
    },

    findAll() {
        return prisma.servico.findMany({
            orderBy: { id: 'asc' }
        });
    },

    findById(id) {
        return prisma.servico.findUnique({
            where: { id }
        });
    },

    findByNome(nome) {
        return prisma.servico.findUnique({
            where: { nome }
        });
    },

    update(id, data) {
        return prisma.servico.update({
            where: { id },
            data
        });
    },

    inactivate(id) {
        return prisma.servico.update({
            where: { id },
            data: { status: 0 }
        });
    }
};
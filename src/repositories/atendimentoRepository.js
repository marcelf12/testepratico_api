const prisma = require('../../prisma/client');

module.exports = {
    create(data) {
        return prisma.atendimento.create({ data });
    },

    findAll() {
        return prisma.atendimento.findMany({
            include: {
                servico: true,
                veterinario: true,
                pet: {
                    include: {
                        cliente: true
                    }
                }
            },
            orderBy: { id: 'asc' }
        });
    },

    findById(id) {
        return prisma.atendimento.findUnique({
            where: { id },
            include: {
                servico: true,
                veterinario: true,
                pet: {
                    include: {
                        cliente: true
                    }
                }
            }
        });
    },

    findDuplicate(pet_id, servico_id, data) {
        return prisma.atendimento.findFirst({
            where: {
                pet_id,
                servico_id,
                data: new Date(data)
            }
        });
    },

    update(id, data) {
        return prisma.atendimento.update({
            where: { id },
            data
        });
    },

    delete(id) {
        return prisma.atendimento.delete({
            where: { id }
        });
    }
};
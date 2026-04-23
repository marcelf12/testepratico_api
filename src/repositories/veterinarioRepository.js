const prisma = require('../../prisma/client');

module.exports = {
    create(data) {
        return prisma.veterinario.create({ data });
    },

    findAll() {
        return prisma.veterinario.findMany({ orderBy: { id: 'asc' } });
    },

    findById(id) {
        return prisma.veterinario.findUnique({ where: { id } });
    },

    findByCrmv(crmv) {
        return prisma.veterinario.findUnique({ where: { crmv } });
    },

    update(id, data) {
        return prisma.veterinario.update({ where: { id }, data });
    },

    inactivate(id) {
        return prisma.veterinario.update({ where: { id }, data: { status: 0 } });
    },

    cancelFutureAppointments(veterinario_id, now) {
        return prisma.atendimento.updateMany({
            where: {
                veterinario_id,
                data: { gt: now },
                status: 'AGENDADA'
            },
            data: { status: 'CANCELADA' }
        });
    },

    countAtendimentos(id) {
        return prisma.atendimento.count({ where: { veterinario_id: id } });
    }
};

const express = require('express');

const clienteRoutes = require('./routes/clienteRoutes');
const petRoutes = require('./routes/petRoutes');
const servicoRoutes = require('./routes/servicoRoutes');
const veterinarioRoutes = require('./routes/veterinarioRoutes');
const atendimentoRoutes = require('./routes/atendimentoRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    return res.status(200).json({
        message: 'API do Petshop funcionando com sucesso.'
    });
});

app.use('/clientes', clienteRoutes);
app.use('/pets', petRoutes);
app.use('/servicos', servicoRoutes);
app.use('/veterinarios', veterinarioRoutes);
app.use('/atendimentos', atendimentoRoutes);

module.exports = app;
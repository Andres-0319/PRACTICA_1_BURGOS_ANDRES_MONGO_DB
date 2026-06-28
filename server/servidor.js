const express = require('express');
const app = express();

const { mongoose } = require('./database');

app.set('port', process.env.PORT || 3000);

app.use(express.json());

app.use('/api/gastos', require('./routes/server.routes'));

app.listen(app.get('port'), () => {
    console.log('Servidor en puerto', app.get('port'));
});
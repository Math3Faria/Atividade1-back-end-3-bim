import express from 'express';
import produtoRoutes from './routes/produto.routes.js';
import categoriaRoutes from './routes/categoria.routes.js'; 

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(produtoRoutes);
app.use(categoriaRoutes);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});

import { Router } from 'express';
import produtoController from '../controllers/produto.controller.js';
import uploadImage from '../middlewares/uploadImage.middleware.js'; 

const routes = Router();

routes.post('/produtos', uploadImage, produtoController.criar);
routes.get('/produtos', produtoController.listarTodos);
routes.get('/produtos/:id', produtoController.listarUm);
routes.put('/produtos/:id', uploadImage, produtoController.editar);
routes.delete('/produtos/:id', produtoController.excluir);

export default routes;

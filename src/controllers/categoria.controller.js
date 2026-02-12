import categoriaModel from "../models/categoria.model.js";

const categoriaController = {

    async criar(req, res) {
        try {
            const { descricaoCategoria } = req.body;
            if (!descricaoCategoria) 
                return res.status(400).json({ message: "Descrição é obrigatória" });
            
            await categoriaModel.criar({ descricaoCategoria });
            res.status(201).json({ message: "Categoria criada com sucesso!" });

        } catch (error) {
            res.status(500).json({ message: "Erro ao adicionar categoria", error: error.message });
        }
    },

    async listarTodos(req, res) {
        try {
            const categorias = await categoriaModel.listar();
            res.status(200).json(categorias);
        } catch (error) {
            res.status(500).json({ message: "Erro ao listar categorias", error: error.message });
        }
    },

    async selecionarPorId(req, res) {
        try {
            const { id } = req.params;
            const categoria = await categoriaModel.selecionarPorId(id);
            
            if (!categoria) {
                return res.status(404).json({ message: "Categoria não encontrada" });
            }
            
            res.status(200).json(categoria);
        } catch (error) {
            res.status(500).json({ message: "Erro ao buscar categoria", error: error.message });
        }
    },

    async editar(req, res) {
        try {
            const { id } = req.params;
            const { descricaoCategoria } = req.body;

            if (!descricaoCategoria) {
                return res.status(400).json({ message: "Digite a descrição" });
            }

            const categoriaExistente = await categoriaModel.selecionarPorId(id);
            if (!categoriaExistente) {
                return res.status(404).json({ message: "Categoria não encontrada" });
            }

            await categoriaModel.editar(id, { descricaoCategoria });
            res.status(200).json({ message: "Categoria atualizada com sucesso!" });

        } catch (error) {
            res.status(500).json({ message: "Erro ao atualizar categoria", error: error.message });
        }
    },

    async excluir(req, res) {
        try {
            const { id } = req.params;
            
            const categoriaExistente = await categoriaModel.selecionarPorId(id);
            if (!categoriaExistente) {
                return res.status(404).json({ message: "Categoria não encontrada" });
            }

            await categoriaModel.excluir(id);
            res.status(200).json({ message: "Categoria excluída com sucesso!" });

        } catch (error) {
            res.status(500).json({ message: "Erro ao excluir categoria", error: error.message });
        }
    }
};

export default categoriaController;
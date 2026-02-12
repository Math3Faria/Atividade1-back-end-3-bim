import produtoModel from "../models/produto.model.js";

const produtoController = {

    async criar(req, res) {
        try {
            const { idCategoria, nomeProduto, valorProduto } = req.body;

            const novoProduto = {
                idCategoria,
                nomeProduto,
                valorProduto,
                vinculoImagem: req.file ? req.file.filename : null,
                dataCad: new Date()
            };

            await produtoModel.criar(novoProduto);
            res.status(201).json({ message: "O produto foi criado" });
        } catch (error) {
            res.status(500).json({ message: "Deu erro ao criar o produto", error: error.message });
        }
    },

    async listarTodos(req, res) {
        try {
            const produtos = await produtoModel.listar();
            res.status(200).json(produtos);
        } catch (error) {
            res.status(500).json({ message: "Deu erro ao tentar listar os produtos", error: error.message });
        }
    },

    async listarUm(req, res) {
        try {
            const { id } = req.params;
            const produto = await produtoModel.selecionarPorId(id);

            if (!produto) return res.status(404).json({ message: "O produto nao foi encontrado" });

            res.status(200).json(produto);
        } catch (error) {
            res.status(500).json({ message: "Deu erro ao buscar o produto", error: error.message });
        }
    },

    async editar(req, res) {
        try {

            console.log(req.body);            
            const { id } = req.params;
            const { idCategoria, nomeProduto, valorProduto } = req.body;

            const dados = { idCategoria, nomeProduto, valorProduto };
            if (req.file) dados.vinculoImagem = req.file.filename;

            await produtoModel.editar(id, dados);
            res.status(200).json({ message: "Produto editado com sucesso!" });
        } catch (error) {
            res.status(500).json({ message: "Erro ao editar produto", error: error.message });
        }
    },

    async excluir(req, res) {
        try {
            const { id } = req.params;
            await produtoModel.excluir(id);
            res.status(200).json({ message: "Produto excluído!" });
        } catch (error) {
            res.status(500).json({ message: "Erro ao excluir produto", error: error.message });
        }
    }
};

export default produtoController;

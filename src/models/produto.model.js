import conn from "../config/db.js";

const produtoModel = {

    criar: async (p) => {
        const sql = 'insert into produtos (idCategoria, nomeProduto, valorProduto, vinculoImagem, dataCad) values (?, ?, ?, ?, NOW());';
        const values = [p.idCategoria, p.nomeProduto, p.valorProduto, p.vinculoImagem];
        const [rows] = await conn.execute(sql, values);
        return rows;
    },

    listar: async () => {
        const sql = `select p.*, c.descricaoCategoria 
                     from produtos p 
                     inner join categorias c on p.idCategoria = c.idCategoria;`;
        const [rows] = await conn.execute(sql);
        return rows;
    },

    selecionarPorId: async (id) => {
        const sql = `select p.*, c.descricaoCategoria 
                     from produtos p 
                     inner join categorias c on p.idCategoria = c.idCategoria
                     where p.idProduto = ?;`;
        const [rows] = await conn.execute(sql, [id]);
        return rows[0];
    },

    editar: async (id, p) => {
        const sql = 'update produtos set idCategoria=?, nomeProduto=?, valorProduto=?, vinculoImagem=? where idProduto=?;';
        const values = [p.idCategoria, p.nomeProduto, p.valorProduto, p.vinculoImagem, id];
        const [rows] = await conn.execute(sql, values);
        return rows;
    },

    excluir: async (id) => {
        const sql = 'delete from produtos where idProduto = ?;';
        const [rows] = await conn.execute(sql, [id]);
        return rows;
    }
};

export default produtoModel;

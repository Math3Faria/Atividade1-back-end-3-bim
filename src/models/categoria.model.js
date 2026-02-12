import conn from "../config/db.js";

const categoriaModel = {
    criar: async (dados) => {
        const sql = 'insert into categorias (descricaoCategoria, dataCad) values (?, now());';
        const [rows] = await conn.execute(sql, [dados.descricaoCategoria]);
        return rows;
    },

    listar: async () => {
        const sql = 'select * from categorias;';
        const [rows] = await conn.execute(sql);
        return rows;
    },

    selecionarPorId: async (id) => {
        const sql = 'select * from categorias where idCategoria = ?;';
        const [rows] = await conn.execute(sql, [id]);
        return rows[0];
    },

    editar: async (id, descricao) => {
        const sql = 'update categorias set descricaoCategoria = ? where idCategoria = ?;';
        const [rows] = await conn.execute(sql, [descricao, id]);
        return rows;
    },

    excluir: async (id) => {
        const sql = 'delete from categorias where idCategoria = ?;';
        const [rows] = await conn.execute(sql, [id]);
        return rows;
    }
};

export default categoriaModel;

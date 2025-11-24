import * as SistemaModel from './../models/sistemasModels.js'

export  const listaTodos = async (req, res) => {
    try {
        const sistemas = await SistemaModel.encontreTodos();

        if(!sistemas || sistemas.length === 0){
            res.status(404).json({
                total: sistemas.length,
                mensagem: 'Não há sistemas na lista',
                sistemas
            })
        }

        res.status(200).json({
            total: sistemas.length,
            mensagem: 'Listar sistemas',
            sistemas

        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro interno no servidor',
            detalhes: error.message,
            status: 500
        });
    }
}

export const listarUm = async (req, res) => {
    try {
        const id =  parseInt(req.params.id);
        const sistema = await SistemaModel.encontreUm(id);
        
        if(!sistema){
            return res.status(404).json({
                erro: "Sistema não encontrado",
                mensagem: "Verifique o ID do sistema",
                id: id
            })
        }

        res.status(200).json({
            message: 'Sistema encontrado',
            sistema
        })


    } catch (error) {
        res.status(500).json({
            erro: 'Erro interno no servidor',
            detalhes: error.message,
            status: 500

        })
    }
}

export const criar = async(req, res) => {
    try {
        const{nomeBuild , processador, placaVideo, ram, armazenamento, preco, categoria, desempenho } = req.body;

        const dado = {nomeBuild , processador, placaVideo, ram, armazenamento, preco, categoria, desempenho }

    const  novoSistema = await SistemaModel.criar(req.body)

    res.status(201).json({
        mensagem: 'Sistema criado com sucesso',
        sistems: novoSistema
    })


    } catch (error) {
        res.status(500).json({
            erro: 'erro ao criar sistema',
            detalhes: error.message
        })
    }
}

export const deletar = async(req, res) => {
    try {
        const id = parseInt(req.params.id)

        const sistemaExiste = await SistemaModel.encontreUm(id);

        if(!sistemaExiste) {
            return res.status(404).json({
                erro: 'sistema com esse ID não encontrado',
                id: id
            })
        }

        await SistemaModel.deletar(id)

        res.status(200).json({
            message: 'sistema apagado com sucesso',
            sistemaRemovido: sistemaExiste
        })


    } catch (error) {
        res.status(500).json({
            erro: 'erro ao apagar sistema',
            detalhes: error.message
        })
    }
}

export const atualizar = async(req, res) => {
    try {
        const id = parseInt(req.params.id);
        const dados = req.body;

        const sistemaExiste = await SistemaModel.encontreUm(id);

        if(!sistemaExiste){
            return res.status(404).json({
                erro: 'esse sistema não existe',
                id: id
            })
        }

        const sistemaAtualizado = await SistemaModel.atualizar( id, dados)

        return res.status(200).json({
            mensagem: 'sistema atualizado com sucesso',
            sistema: sistemaAtualizado
        })
    } catch (error) {
        res.status(500).json({
            erro: 'erro ao atualizar sistema',
            detalhes: error.message
        })
    }
}
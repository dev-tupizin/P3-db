import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const encontreTodos = async () => {
    return await prisma.sistemas.findMany({
        orderBy: { id: 'asc'}
    });
}

export const encontreUm = async (id) => {
    return await prisma.sistemas.findUnique({
        where: { id: Number(id)}
    });
}

export const criar = async (dado) => {
    return await prisma.sistemas.create({
        data: {
            nomeBuild: dado.nomeBuild,
            processador: dado.processador,
            placaVideo: dado.placaVideo,
            ram: dado.ram,
            armazenamento: dado.armazenamento,
            preco: dado.preco,
            categoria: dado.categoria,
            desempenho: dado.desempenho,
        }
    })
}

export const deletar  = async (id) => {
    return await prisma.sistemas.delete({
        where: {id: Number(id)}
    })
}

export const atualizar = async (id, dado) => {
    return await prisma.sistemas.update({
        where: {id: Number(id)},
        data: {
            ...(dado.nomeBuild && {nomeBuild: dado.nomeBuild}),
            ...(dado.processador && {processador: dado.processador}),
            ...(dado.placaVideo && {placaVideo: dado.placaVideo}),
            ...(dado.ram && {ram: dado.ram}),
            ...(dado.armazenamento && {armazenamento: dado.armazenamento}),
            ...(dado.preco && {preco: dado.preco}),
            ...(dado.categoria && {categoria: dado.categoria}),
            ...(dado.desempenho && {desempenho: dado.desempenho}),
        }
    })
}
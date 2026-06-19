import { Filme } from '@/types/types';
import tmdbApi from './axios';


type Data = {
    results: Filme[];
};


export const getTrendindMovies = async () => {
    const response = await tmdbApi.get<Data>("/trending/movie/week?language=pt-BR");
    return response.data.results;
};

export const getMoviesDetails = async (id: number) : Promise<Filme | undefined> => {
    try {
        const response = await tmdbApi.get<Filme>(`/movie/${id}?language=pt-BR`);
        return response.data;
    } catch (error) {
        console.error(`Erro ao buscar detalhes do filme com ID ${id}:`, error);
        return undefined;
    }
};

export const getNowPlaying = async () => {
    const response = await tmdbApi.get<Data>("/movie/now_playing?language=pt-BR");
    return response.data.results;
};

export const getPopular= async () => {
    const response = await tmdbApi.get<Data>("/movie/popular?language=pt-BR");
    return response.data.results;
};

export const getTopMovies= async () => {
    const response = await tmdbApi.get<Data>("/movie/top_rated?language=pt-BR");
    return response.data.results;
};
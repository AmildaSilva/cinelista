import Grid from "@/app/components/Grid";
import Title from "@/app/components/Title";
import {  getPopular } from "@/lib/api/tmdb";

export const revalidate = 60;

const FilmesPopulares = async () => {
    const filmes = await getPopular();

    return (
        <>
        <Title title="Filmes Populares" />
        <Grid filmes={filmes} />
        </>
        
    )
}

export default FilmesPopulares;
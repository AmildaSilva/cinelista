import { notFound } from "next/dist/client/components/navigation";
import Link from "next/link";
import style from "./DetalheFilme.module.css";
import { getMoviesDetails } from "@/lib/api/tmdb";

type Props = {
    params: Promise<{ id: number }>;


};

export const generateMetadata = async ({ params }: Props) => {
    const { id } = await params;
    const detalhes = await getMoviesDetails(id);

    return {
        title: detalhes?.title || "Filme não encontrado",
        description: detalhes?.overview || "Descrição não disponível",
        openGraph: {
            title: detalhes?.title || "Filme não encontrado",
            description: detalhes?.overview || "Descrição não disponível",
            images: [ `${process.env.NEXT_PUBLIC_TMDB_API_IMG_URL}${detalhes?.poster_path}` ]
        }

    };
};

const DetalhesFilme = async ({ params }: Props) => {
    const { id } = await params;
    const detalhes = await getMoviesDetails(id);

    if (!detalhes) {
        return notFound();
    }
    const { title, poster_path, overview } = detalhes || {};
    return (
        <div className={style.detalhes__container}>
            <Link className={style.detalhes__voltar} href="/">
                Voltar 
            </Link>
            <section>
                <figure>
                    <img className={style.detalhes__imagem} src={ `${process.env.NEXT_PUBLIC_TMDB_API_IMG_URL}${poster_path}` } alt={`Poster do filme: ${title}`} />
                </figure>

                <article className={style.detalhes__info} >
                    <h2>{title}</h2>
                    <p>{overview}</p>
                </article>
               
                
            </section>
        </div>

    );
};

export default DetalhesFilme;
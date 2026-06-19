import Title from "../components/Title";
import Link from "next/link";


const NotFound = () => {
    return (
        <div>
            <Title title="Filme não encontrado" />
            <p> O filme que você está procurando não existe. </p>
            <Link href="/filmes"> Voltar para a lista de filmes </Link>
        </div>
    );
};

export default NotFound;
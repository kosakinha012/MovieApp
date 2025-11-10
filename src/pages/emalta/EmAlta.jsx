import React, { useEffect, useState } from 'react'
import CardMovie from '../../components/card/CardMovie'
import { useMoviesAPI } from '../../hooks/useMoviesAPI'
function EmAlta() {
    const [emAlta, setEmAlta] = useState([]);
    const { loading } = useMoviesAPI("batman");

    useEffect(() => {
        // simulação de filmes em alta — pode mudar os termos abaixo
        const termosPopulares = ['avengers', 'spider man', 'harry potter', 'batman', 'fast'];

        Promise.all(//Execução paralela de várias promessas
            termosPopulares.map(async (termo) => {
                const response = await fetch(`https://www.omdbapi.com/?apikey=e476dca&s=${termo}`);
                const data = await response.json();
                return data.Search || [];
            })
        ).then((resultados) => {
            const todos = resultados.flat();
            setEmAlta(todos);
        });
    }, []);
  return (
    <div>
        <h2>Filmes em alta</h2>
        {loading && <p>carregando filmes</p>}
        {!loading && emAlta.lenght === 0 && <p>nenhum filme encontrado</p>}
        {!loading && emAlta.lenght > 0 && <CardMovie movies={alta}/>}
    </div>
  )
}

export default EmAlta
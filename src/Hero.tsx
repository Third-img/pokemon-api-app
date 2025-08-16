import { useEffect, useState } from "react";
import Card from "./components/Card";
import PokemonInfo from "./components/PokemonInfo";
import axios from "axios";

const Hero = () => {
  const [pokeData, setPokeData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [url, setUrl] = useState("https://pokeapi.co/api/v2/pokemon/");
  const [nextUrl, setNextUrl] = useState("");
  const [prevUrl, setPrevUrl] = useState("");
  const [pokeDex, setPokeDex] = useState();

  const pokeAPI = async () => {
    setLoading(true);
    const response = await axios.get(url);
    const data = response.data;
    setNextUrl(data.next);
    setPrevUrl(data.previous);
    getPokemon(data.results);
    setLoading(false);
  };

  const getPokemon = async (res: any[]) => {
    if (!res) return;
    res.map(async (item: { url: string }) => {
      const result = await axios.get(item.url);
      setPokeData((state) => {
        state = [...state, result.data];
        state.sort((a, b) => (a.id > b.id ? 1 : -1));
        return state;
      });
    });
  };

  useEffect(() => {
    pokeAPI();
  }, [url]);
  return (
    <>
      <div className="container">
        <div className="left-section">
          <Card
            pokemon={pokeData}
            loading={loading}
            pokeInfo={(poke: any) => setPokeDex(poke)}
          />
        </div>
        <div className="page-buttons">
          {nextUrl && (
            <button
              onClick={() => {
                setPokeData([]);
                setUrl(nextUrl);
              }}
            >
              Next
            </button>
          )}
          {prevUrl && (
            <button
              onClick={() => {
                setPokeData([]);
                setUrl(prevUrl);
              }}
            >
              Previous
            </button>
          )}
        </div>
        <div className="right-section">
          <PokemonInfo data={pokeDex} />
        </div>
      </div>
    </>
  );
};

export default Hero;

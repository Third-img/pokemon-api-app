type Props = {
  data:
    | {
        name: string;
        sprites: {
          front_default: string;
        };
        abilities: {
          map: any;
          ability: { name: string }[];
        };
        stats: {
          map: any;
          base_stat: number;
          stat: { name: string }[];
        };
      }
    | undefined;
};

const PokemonInfo = ({ data }: Props) => {
  return (
    <>
      {!data ? (
        ""
      ) : (
        <>
          <div className="pokemon-container">
            <div className="pokemon-img-holder">
              <img src={data.sprites.front_default} alt="" />
            </div>
            <div className="pokemon-name">{data.name}</div>
            <div className="pokemon-abilities">
              <div className="ability-group">
                {data.abilities.map((poke: any, index: number) => {
                  return <div key={index++}>{poke.ability.name}</div>;
                })}
              </div>
            </div>
            <div className="stats-container">
              {data.stats.map((poke: any, index: number) => {
                return (
                  <div key={index++}>
                    {poke.stat.name}: {poke.base_stat}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default PokemonInfo;

type Props = {
  pokemon: any[];
  loading: boolean;
  pokeInfo: any;
};

const Card = ({ pokemon, loading, pokeInfo }: Props) => {
  return (
    <>
      {loading ? (
        <h1>Loading...</h1>
      ) : (
        pokemon.map((item) => {
          return (
            <div
              className="card-container"
              key={item.id}
              onClick={() => pokeInfo(item)}
            >
              <div className="card-holder">
                <div className="pokemon-id">{item.id}</div>
                <div className="card-title">{item.name}</div>
                <img src={item.sprites.front_default} alt="" />
              </div>
            </div>
          );
        })
      )}
    </>
  );
};

export default Card;

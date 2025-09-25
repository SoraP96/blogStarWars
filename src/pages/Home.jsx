import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { ItemCard } from "../components/ItemCard.jsx";

export const Home = () => {

  const { store } = useGlobalReducer();

  // Componente interno "Row" para no repetir estructura entre Characters/Planets/Vehicles
  // Recibe un título (title), el tipo (type) y la data (array de items)
  // Le damos un valor por defecto [] a "data" para evitar errores si llega undefined
  const Row = ({ title, type, data = [] }) => {
    return (
      <>
        <h2 className="mt-4 mb-2">{title}</h2>
        <div className="d-flex gap-3 overflow-auto pb-2 row-scroll">
          {data.map((item) => (
            <div key={item.uid} style={{ minWidth: 280, maxWidth: 280 }}>
              <ItemCard type={type} item={item} />
            </div>
          ))}
        </div>
      </>
    );
  };

  //?. es el operador de encadenamiento opcional
  //Se usa por si alguna propiedad anidada del objeto es nula devuelva undefined en vez de un error
  //?? Operador de Fusión Nula 
  //Se usa el valor es undefined o null, usa el valor que le sigue al operador ?? 
  return (
    <div className="container-xxl my-4">
      <Row title="Characters" type="people" data={store.people} />
      <Row title="Planets"    type="planets" data={store.planets} />
      <Row title="Vehicles"   type="vehicles" data={store.vehicles} />
    </div>
  );
};

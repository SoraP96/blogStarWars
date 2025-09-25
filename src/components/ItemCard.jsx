import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export function ItemCard({ type, item }) {
  const { store, actions } = useGlobalReducer();
  const isFav = store.favorites.some((f) => f.uid === item.uid && f.type === type);

  return (
    <div className="card h-100">
      {/* Caja “No Image” con proporción 16:9 */}
      <div className="ratio ratio-16x9 no-image" style={{ minHeight: 120 }}>
        <span>No Image</span>
      </div>

      <div className="card-body">
        <h5 className="card-title mb-0">{item.name || "Sin nombre"}</h5>
      </div>

      <div className="card-footer d-flex justify-content-between align-items-center">
        <Link to={`/${type}/${item.uid}`} className="btn btn-outline-light btn-sm">
          Learn more
        </Link>

        <button
          className={`btn btn-sm ${isFav ? "btn-danger" : "btn-outline-danger"}`}
          onClick={() => actions.toggleFavorite({ uid: item.uid, type, name: item.name })}
          title={isFav ? "Quitar de favoritos" : "Agregar a favoritos"}
        >
          ♥
        </button>
      </div>
    </div>
  );
}

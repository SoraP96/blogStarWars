import { Link } from "react-router-dom";
import star_wars_logo from "../assets/img/star_wars_logo.png";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
	const { store, actions } = useGlobalReducer();

	return (
		<nav className="navbar bg-dark border-bottom border-body mb-4">
			<div className="container-fluid">
				<Link to="/">
					<img src={star_wars_logo} alt="star wars logo" />
				</Link>

				<div className="dropdown">
					<button
						className="btn btn-secondary dropdown-toggle"
						type="button"
						data-bs-toggle="dropdown"
					>
						Favorites{" "}
						<span className="badge bg-light text-dark">
							{store.favorites.length}
						</span>
					</button>

					<ul className="dropdown-menu dropdown-menu-end">
						{store.favorites.length === 0 && (
							<li className="dropdown-item text-muted">Empty</li>
						)}

						{store.favorites.map((f) => (
							<li key={`${f.type}-${f.uid}`} className="dropdown-item d-flex align-items-center justify-content-between gap-2">
								<Link className="text-decoration-none flex-grow-1" to={`/${f.type}/${f.uid}`}>
									{f.name}
								</Link>

								<button
									className="btn btn-sm btn-outline-danger"
									title="Eliminar de favoritos"
									onClick={(e) => {
										e.preventDefault();   // evita navegar si se hace click en el botón
										e.stopPropagation();  // evita que el dropdown se cierre por el click en el item
										actions.toggleFavorite({ uid: f.uid, type: f.type, name: f.name });
									}}
								>
									<i className="bi bi-trash"></i>
								</button>
							</li>
						))}
					</ul>
				</div>
			</div>
		</nav>
	);
};

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export function Details({ type }) {
  const { id } = useParams();
  //raw guarda la respuesta de la API (para descripción, etc.)
  // propsReady guarda las propiedades ya transformadas (URLs → nombres)
  const [raw, setRaw] = useState(null);
  const [propsReady, setPropsReady] = useState(null);
  const { store, actions } = useGlobalReducer();

//Devuelve name o title desde la URL
//Si falla, devolvemos Unknown
  async function getNameFromUrl(url) {
    try {
      const res = await fetch(url);
      if (!res.ok) return "Unknown";
      const json = await res.json();
      const p = json.result?.properties || {};
      return p.name || p.title || "Unknown";
    } catch {
      return "Unknown";
    }
  }


  useEffect(() => {
    //para evitar setState si el componente se desmonta:
    let isMounted = true;

    async function load() {
      const json = await actions.getDetails(type, id);
      if (!isMounted) return;

      setRaw(json);

      const props = json.result?.properties || {};

      const transformed = {};

      for (const [key, value] of Object.entries(props)) {
        const lower = key.toLowerCase();
        if (lower === "url")   continue;
        if (lower === "films") continue;

        if (typeof value === "string" && value.startsWith("https://www.swapi.tech/api/")) {
          transformed[key] = await getNameFromUrl(value);
          continue;
        }

        if (Array.isArray(value)) {
          const names = [];
          for (const v of value) {
            if (typeof v === "string" && v.startsWith("https://www.swapi.tech/api/")) {
              names.push(await getNameFromUrl(v));
            } else {
              names.push(String(v));
            }
          }
          transformed[key] = names.filter(Boolean).join(", ") || "—";
          continue;
        }

        transformed[key] = value ?? "—";
      }

      if (!isMounted) return;
      setPropsReady(transformed);
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [type, id, actions]);

  if (!raw || !propsReady) {
    return <div className="container my-5">Cargando detalle...</div>;
  }

  const name = propsReady.name || raw.result?.uid || "Sin nombre";

  const description = raw.result?.description || "Sin descripción disponible.";

  return (
    <div className="container-xxl my-5">
      {/* Cabecera con imagen (placeholder) y texto */}
      <div className="row g-4">
        {/* Columna izquierda: caja No Image */}
        <div className="col-lg-5">
          <div className="ratio ratio-4x3 no-image rounded d-flex align-items-center justify-content-center">
            <span className="text-muted">No Image</span>
          </div>
        </div>

        {/* Columna derecha: título y descripción */}
        <div className="col-lg-7">
          <h1 className="mb-3" style={{ letterSpacing: ".02em", fontWeight: 800 }}>
            {name}
          </h1>
          <p className="text-muted">{description}</p>
        </div>
      </div>

      {/* Grid de propiedades (clave/valor) */}
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mt-2">
        {Object.entries(propsReady).map(([k, v]) => {
          // Protección extra: no mostrar "url" ni "films" si se me van
          const lower = k.toLowerCase();
          if (lower === "url" || lower === "films") return null;

          return (
            <div key={k} className="col">
              <div className="card h-100">
                <div className="card-body">
                  <div className="prop-label mb-1">{k}</div>
                  <div className="prop-value">{String(v)}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Import necessary hooks and functions from React.
import { useContext, useReducer, createContext, useEffect } from "react";
import storeReducer, { initialStore } from "../store"  // Import the reducer and the initial state.

// Create a context to hold the global state of the application
// We will call this global state the "store" to avoid confusion while using local states
const StoreContext = createContext()

const API = "https://www.swapi.tech/api";


// Define a provider component that encapsulates the store and warps it in a context provider to 
// broadcast the information throught all the app pages and components.
export function StoreProvider({ children }) {
    // Initialize reducer with the initial state.
    const [store, dispatch] = useReducer(storeReducer, initialStore())
    // Provide the store and dispatch method to all child components.

    const loadList = async (endpoint, key) => {
        dispatch({type: "LOADING"});
        try{
            const res = await fetch(`${API}/${endpoint}`);
            const data = await res.json();
            dispatch({ type: "SET_LIST" , payload: {key, items: data.results || []}});            
        } catch (e) {
            dispatch({ type: "ERROR", payload: e.message});
        }
    };

    const loadPeople = () => loadList("people", "people");
    const loadPlanets = () => loadList("planets", "planets");
    const loadVehicles = () => loadList("vehicles","vehicles");

    const getDetails = async (type, id) =>{
        const res = await fetch (`${API}/${type}/${id}`);
        return res.json();
    }

    const toggleFavorite = ({uid, type, name })=>
        dispatch({type: "TOGGLE_FAVORITE", payload: {uid, type, name}});

        useEffect(()=>{
            loadPeople();
            loadPlanets();
            loadVehicles();
        }, []);

        const value = {store, dispatch, actions: {loadPeople, loadPlanets, loadVehicles, getDetails, toggleFavorite}};

    return <StoreContext.Provider value={value}>
        {children}
    </StoreContext.Provider>
}

// Custom hook to access the global state and dispatch function.
export default function useGlobalReducer() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useGlobalReducer must be used within StoreProvider");
  return ctx; // { store, dispatch, actions }
}


export const initialStore=()=>({
    people:[],
    vehiclse:[],
    planets:[],
    favorites:[],
    loading: false,
    error: null,
});

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'LOADING':
      return{
        ...store, loading:true, error:null
      };

    case 'ERROR':
      return{
        ...store, loading:false, error: action.payload
      };
    
    case 'SET_LIST':{
      const {key, items} = action.payload;
      return{
        ...store, loading: false, [key]:items
      };
    }

    case 'TOGGLE_FAVORITE':{
      const {uid, type, name} = action.payload;
      const exist = store.favorites.some(f => f.uid === uid && f.type === type);
      return{
        ...store,
        favorites: exist
        ? store.favorites.filter(f => !(f.uid === uid && f.type === type))
        : [...store.favorites, {uid, type, name}]
      };
    }

    default:
      throw Error("Unknown action.");
  }    
}

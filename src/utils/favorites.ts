const STORAGE_KEY = 'ny-vestnik:favorites';

export function readFavoritesId():number[]{ //чтение данных
    const saved = localStorage.getItem(STORAGE_KEY);
    
    if (saved === null) return[];

    let ids:unknown;

    try{
        ids = JSON.parse(saved);
    }catch{
        return [];
    }

    if(!Array.isArray(ids))return [];

    return ids.filter(
    (id): id is number =>
      typeof id === 'number' && Number.isSafeInteger(id) && id > 0
  );
}

export function toggleFavorite(id: number): number[] { // изменение данных
  const ids = readFavoritesId();

  const nextIds = ids.includes(id)
    ? ids.filter(savedId => savedId !== id)
    : [...ids, id];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));

  return nextIds;
}
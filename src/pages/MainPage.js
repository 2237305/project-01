import React, { useState, useMemo } from 'react';
import gamesData from '../data/games';
import GameCard from '../components/GameCard';
import Controls from '../components/Controls';
import styles from './MainPage.module.css';

export default function MainPage() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('rating-desc');
  const [genre, setGenre] = useState('All');

  const displayed = useMemo(() => {
    // 1. Filter by search query AND genre simultaneously
    const filtered = gamesData.filter(game => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        game.title.toLowerCase().includes(q) ||
        game.developer.toLowerCase().includes(q) ||
        game.genre.toLowerCase().includes(q);
      const matchesGenre = genre === 'All' || game.genre === genre;
      return matchesSearch && matchesGenre;
    });

    // 2. Sort the already-filtered results
    const [field, dir] = sort.split('-');
    filtered.sort((a, b) => {
      let aVal = a[field];
      let bVal = b[field];
      if (field === 'title') {
        return dir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return dir === 'asc' ? aVal - bVal : bVal - aVal;
    });

    return filtered;
  }, [search, sort, genre]);

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Discover <span className={styles.accent}>Great Games</span>
        </h1>
        <p className={styles.heroSub}>
          Browse, filter, and sort our curated collection of top-rated video games.
        </p>
      </div>

      <div className={styles.container}>
        <Controls
          search={search} setSearch={setSearch}
          sort={sort} setSort={setSort}
          genre={genre} setGenre={setGenre}
          count={displayed.length} total={gamesData.length}
        />

        {displayed.length === 0 ? (
          <div className={styles.empty}>
            <p>No games match your search. Try different filters!</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {displayed.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

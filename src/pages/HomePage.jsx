import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import NoteList from '../components/NoteList';
import NoteSearch from '../components/NoteSearch';
import { getActiveNotes } from '../utils/network-data';
import LocaleContext from '../contexts/LocaleContext';

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { locale } = useContext(LocaleContext);
  const navigate = useNavigate();
  const keyword = searchParams.get('keyword') || '';

  useEffect(() => {
    async function fetchNotes() {
      setLoading(true);
      const { error, data } = await getActiveNotes();
      if (!error) {
        setNotes(data);
      }
      setLoading(false);
    }
    fetchNotes();
  }, []);

  function onKeywordChangeHandler(newKeyword) {
    setSearchParams({ keyword: newKeyword });
  }

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <section className="homepage">
      <h2>{locale === 'id' ? 'Catatan Aktif' : 'Active Notes'}</h2>
      <NoteSearch keyword={keyword} keywordChange={onKeywordChangeHandler} />
      
      {loading ? (
        <p className="notes-list__empty">{locale === 'id' ? 'Memuat catatan...' : 'Loading notes...'}</p>
      ) : (
        <NoteList notes={filteredNotes} emptyMessage={locale === 'id' ? 'Tidak ada catatan' : 'No notes'} />
      )}

      <div className="homepage__action">
        <button
          className="action"
          type="button"
          title={locale === 'id' ? 'Tambah' : 'Add'}
          onClick={() => navigate('/notes/new')}
        >
          <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>
    </section>
  );
}

export default HomePage;
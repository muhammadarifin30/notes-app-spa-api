import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import NoteList from '../components/NoteList';
import NoteSearch from '../components/NoteSearch';
import { getArchivedNotes } from '../utils/network-data';
import LocaleContext from '../contexts/LocaleContext';

function ArchivePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { locale } = useContext(LocaleContext);
  const keyword = searchParams.get('keyword') || '';

  useEffect(() => {
    async function fetchArchivedNotes() {
      setLoading(true);
      const { error, data } = await getArchivedNotes();
      if (!error) {
        setNotes(data);
      }
      setLoading(false);
    }
    fetchArchivedNotes();
  }, []);

  function onKeywordChangeHandler(newKeyword) {
    setSearchParams({ keyword: newKeyword });
  }

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <section className="archives-page">
      <h2>{locale === 'id' ? 'Catatan Arsip' : 'Archived Notes'}</h2>
      <NoteSearch keyword={keyword} keywordChange={onKeywordChangeHandler} />
      
      {loading ? (
        <p className="notes-list__empty">{locale === 'id' ? 'Memuat arsip...' : 'Loading archives...'}</p>
      ) : (
        <NoteList notes={filteredNotes} emptyMessage={locale === 'id' ? 'Arsip kosong' : 'Archive is empty'} />
      )}
    </section>
  );
}

export default ArchivePage;
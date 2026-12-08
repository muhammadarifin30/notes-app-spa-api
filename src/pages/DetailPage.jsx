import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import parser from 'html-react-parser';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/network-data';
import { showFormattedDate } from '../utils/index';
import LocaleContext from '../contexts/LocaleContext';
import { FiArchive, FiTrash2, FiInbox } from 'react-icons/fi';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const { locale } = useContext(LocaleContext);

  useEffect(() => {
    async function fetchNote() {
      setLoading(true);
      const { error, data } = await getNote(id);
      if (!error) {
        setNote(data);
      }
      setLoading(false);
    }
    fetchNote();
  }, [id]);

  async function onDeleteHandler(noteId) {
    await deleteNote(noteId);
    navigate('/');
  }

  async function onArchiveHandler(noteId) {
    await archiveNote(noteId);
    navigate('/archives');
  }

  async function onUnarchiveHandler(noteId) {
    await unarchiveNote(noteId);
    navigate('/');
  }

  if (loading) {
    return <p className="notes-list__empty">{locale === 'id' ? 'Memuat detail catatan...' : 'Loading note detail...'}</p>;
  }

  if (!note) {
    return <p className="notes-list__empty">{locale === 'id' ? 'Catatan tidak ditemukan' : 'Note not found'}</p>;
  }

  return (
    <section className="detail-page">
      <h3 className="detail-page__title">{note.title}</h3>
      <p className="detail-page__createdAt">{showFormattedDate(note.createdAt)}</p>
      <div className="detail-page__body">{parser(note.body)}</div>

      <div className="detail-page__action">
        {note.archived ? (
          <button className="action" type="button" title="Batal Arsip" onClick={() => onUnarchiveHandler(note.id)}>
            <FiInbox />
          </button>
        ) : (
          <button className="action" type="button" title="Arsip" onClick={() => onArchiveHandler(note.id)}>
            <FiArchive />
          </button>
        )}
        <button className="action" type="button" title="Hapus" onClick={() => onDeleteHandler(note.id)}>
          <FiTrash2 />
        </button>
      </div>
    </section>
  );
}

export default DetailPage;
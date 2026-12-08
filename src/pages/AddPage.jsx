import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/network-data';
import LocaleContext from '../contexts/LocaleContext';
import { FiCheck } from 'react-icons/fi';

function AddPage() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const { locale } = useContext(LocaleContext);
  const navigate = useNavigate();

  function onTitleChangeHandler(event) {
    setTitle(event.target.value);
  }

  function onInputBodyHandler(event) {
    setBody(event.target.innerHTML);
  }

  async function onSubmitHandler(event) {
    event.preventDefault();
    const { error } = await addNote({ title, body });
    if (!error) {
      navigate('/');
    }
  }

  return (
    <section className="add-new-page">
      <form onSubmit={onSubmitHandler} className="add-new-page__input">
        <input
          type="text"
          placeholder={locale === 'id' ? 'Catatan rahasia ...' : 'Secret note ...'}
          value={title}
          onChange={onTitleChangeHandler}
          required
        />
        <div
          className="add-new-page__input__body"
          data-placeholder={locale === 'id' ? 'Sebenarnya saya adalah ...' : 'Actually I am ...'}
          contentEditable
          onInput={onInputBodyHandler}
        />
        <div className="homepage__action">
          <button className="action" type="submit" title="Simpan">
            <FiCheck />
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddPage;
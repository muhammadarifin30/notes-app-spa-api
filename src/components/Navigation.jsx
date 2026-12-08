import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FiLogOut, FiMoon, FiSun, FiGlobe } from 'react-icons/fi';
import ThemeContext from '../contexts/ThemeContext';
import LocaleContext from '../contexts/LocaleContext';

function Navigation({ logout, name }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { locale, toggleLocale } = useContext(LocaleContext);

  return (
    <nav className="navigation">
      <ul>
        <li>
          <Link to="/archives">{locale === 'id' ? 'Arsip' : 'Archive'}</Link>
        </li>
        <li>
          <button type="button" onClick={toggleLocale} className="toggle-locale" title="Ubah Bahasa">
            <FiGlobe /> {locale.toUpperCase()}
          </button>
        </li>
        <li>
          <button type="button" onClick={toggleTheme} className="toggle-theme" title="Ubah Tema">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
        </li>
        <li>
          <button className="button-logout" type="button" onClick={logout} title="Logout">
            {name} <FiLogOut />
          </button>
        </li>
      </ul>
    </nav>
  );
}

Navigation.propTypes = {
  logout: PropTypes.func.isRequired,
  name: PropTypes.string.isRequired,
};

export default Navigation;
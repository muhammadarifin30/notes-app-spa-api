import React from 'react';

const LocaleContext = React.createContext({
  locale: 'id',
  toggleLocale: () => {},
});

export default LocaleContext;
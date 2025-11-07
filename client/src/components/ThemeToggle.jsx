const ThemeToggle = ({ theme, setTheme }) => (
  <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
    {theme === 'light' ? '🌙 Noćna' : '☀️ Dnevna'}
  </button>
);

export default ThemeToggle;

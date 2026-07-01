import './Sidebar.css';

const Sidebar = ({ menuOpen }) => {
  return (
    <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
      <h3>Casino Menu</h3>
      <a href="#games">Home</a>
      <a href="#games">Live Casino</a>
      <a href="#games">Slots</a>
      <a href="#offers">Promotions</a>
      <a href="#security">VIP</a>
    </aside>
  );
};

export default Sidebar;

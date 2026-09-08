import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <nav className="flex px-4 py-2 items-center justify-between sm:justify-between sm:items-center sm:py-5">
      {/* Logo Section */}
      <div className="">
        <img src={logo} alt="website logo" />
      </div>
      {/* Nav Item Section */}
      <div className="">
        <ul className="flex gap-5 text-slate-700">
          <li>Home</li>
          <li>Fixture</li>
          <li>Teams</li>
          <li>Schedule</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

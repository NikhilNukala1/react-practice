const Header = () => {
  return (
    <div className="header">   
      <img
        className="logo"
        src="https://www.freepik.com/icon/burger_5100385#fromView=keyword&page=1&position=3&uuid=18dc4a4f-a3bb-44a4-9d52-ed49d35f8cb2"
        alt="logo"
      /> 
      <div className="navLinks">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>
    </div>
  );
}
export default Header;
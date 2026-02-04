const Header = () => {
  return (
    <>
      <header>
        {/* Para chamar imagens basta chamar o nome do arquivo direto, e o mesmo deve estar na pasta public para que seja possivel acessa-lo */}
        <img src="./logo.png" alt="" />
      </header>
    </>
  );
};

export default Header;

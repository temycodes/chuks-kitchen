import Navbar from "../_components/Navbar";

function layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default layout;

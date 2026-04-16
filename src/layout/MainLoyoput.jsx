import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function MainLoyoput() {
  return (
    <>
      <main>
        {/*Navbar*/}
        <Navbar />
        <Outlet></Outlet>
        {/*Footer*/}
      </main>
    </>
  );
}

export default MainLoyoput;

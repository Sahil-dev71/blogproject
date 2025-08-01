import React, { useId } from "react";
import { useNavigate,Link } from "react-router";
import { useSelector } from "react-redux";
import  {Logo,LogoutBtn,Container} from "../index"


function Header() {
  const navigate = useNavigate();
  const isAuth = useSelector((state) => {
    state.auth.status;
  });
  // const isAuth=true;
  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/login",
      active: !isAuth,
    },
    {
      name: "Signin",
      slug: "/signin",
      active: !isAuth,
    },
    {
      name: "Add Post",
      slug: "/add-Post",
      active: isAuth,
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: isAuth,
    },
  ];
  return (
    <header>
      <Container>
        <nav className="flex">
          <div className="mr-4">
            <Link to={"/"}>
              <Logo width="70px" />
            </Link>
          </div>
          <ul className="flex ml-auto">
            {navItems.map((item) => 
              item.active ? (
                <li key={item.name}>
                  <button
                    onClick={()=>navigate(item.slug)}
                    className="inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
                  >
                    {item.name}
                  </button>
                </li>
              ) : null
            )}
            {isAuth && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;

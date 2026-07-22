import { Link, useLocation } from "react-router-dom";


const AppHead = () => {
    const location = useLocation() 
  return (
    <>
      <div className="site-nav">
        <Link to={"/"} className="brand_link">
        <div className="brand">
          <span className="dotkey"></span><span>Roomly</span>
        </div>
        </Link>
        <div className="nav-links">
          <Link to={"/search"} onClick={()=>console.log(location)}><span className={` ${location.pathname=='/search'?'active':''}`}>Find a room</span></Link>
          <Link to={"/"}><span className={` ${location.pathname=='/'?'active':''}`}>How it works</span></Link>
          <Link to={"/listing"}><span className={` ${location.pathname=='/listing'?'active':''}`}>List your room</span></Link>
          <Link to={"/help"}><span className={` ${location.pathname=='/help'?'active':''}`}>Help</span></Link>
        </div>
        <div className="nav-actions">
          <div className="btn ghost">Log in</div>
          <Link to={"/listing"}><div className="btn dark">List your room</div></Link>
        </div>
      </div>
    </>
  );
};

export default AppHead;

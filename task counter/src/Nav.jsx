import { Link, Outlet } from "react-router-dom"


const Navbar = () => {
    return (
        <>
            <div style={{ display: "flex", justifyContent:"space-between",margin:"10px"}}>
                <div>NavBar</div>
                <div style={{display:"flex",gap:"10px"}}>
                    <Link to="home" style={{textDecoration:"none"}}>home</Link>
                    <Link to="about" style={{}}>about</Link> 
                </div>    
            </div>
            <Outlet />
        </>
    )
}

export default Navbar
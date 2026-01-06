import "./index.css";
import jobicon from "../../assets/job.png";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const Header = () => {
    const navigate = useNavigate();

    const onlogout = () => {
        Cookies.remove("myToken");
        navigate("/login");
    }
    return (
        <nav>
            <Link to="/jobs">
                <img src={jobicon} width="80px"></img>
            </Link>
            <ul className="mynavitems">
                <li className="navTitles">
                    <Link to="/" className="m-3" > Home</Link >
                </li>
                <li className="navTitles">
                    <Link to="/jobs"> Jobs</Link >
                </li>
            </ul>
            <button className="btm btn-primary p-2 rounded" onClick={onlogout}>Logout</button>
        </nav>
    )
}

export default Header;
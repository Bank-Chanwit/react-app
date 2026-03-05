import "./Header.css";
import { BsFillSunFill ,BsMoonStars } from "react-icons/bs";

export default function Header(props){
    const {theme,setTheme} =props;
    function ToggleTheme(){
        if(theme === "light"){
            setTheme("drak")
        }
        else{
            setTheme("light")
        }
    }
    return(
        <header>
            <div className="logo">
                <span>Task Management</span>
            </div>
            <div className="theme-container">
                <span>{theme === "light" ? "LightMode" : "DrakMode"}</span>
                <span className="icon" onClick={ToggleTheme}>
                    {theme==="light" ? <BsFillSunFill/> : <BsMoonStars />}
                </span>
            </div>
        </header>
    )
}
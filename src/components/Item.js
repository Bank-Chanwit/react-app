import "./Item.css";
import { BsTrash2 } from "react-icons/bs";
import { RiEdit2Line } from "react-icons/ri";

export default function Item(props){
    const {dataItem,deleteTask,editTask} = props
    return(
        <div className="list-item">
            <p>{dataItem.title}</p>
            <div className="bunton-container">
                <BsTrash2 className="btn" onClick={()=>deleteTask(dataItem.id)}/>
                <RiEdit2Line className="btn" onClick={()=>editTask(dataItem.id)}/>
            </div>
        </div>
    )
}
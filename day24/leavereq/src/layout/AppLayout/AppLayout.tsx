import Header from "../../components/Header/Header";
import Main from "../../components/Main/Main";
import SideBar from "../../components/SideBar/SideBar";
import './Applayout.css';
export default function AppLayout(){
    return (
        <div className="app-layout">
        <Header/>
        <SideBar/>
        <Main />
        </div>
    )
}
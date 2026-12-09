import '../../assets/logo.png' 
import './Header.css'
export default function Header(){
    return(
        <div className='header'>
            <img src="logo.png" alt="logo-img" className='logo-img'/>
            <button id='profile-button'>U</button>
        </div>
    )
}
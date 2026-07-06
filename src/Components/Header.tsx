import { Link } from 'react-router-dom';
import logo from '../Assets/Images/logo.png';

type HeaderProps = {
    isAuthenticated: boolean,
    userName?: string;
};

export const Header = (props: HeaderProps) => {
    return (
        <>
    <nav className="navbar default-layout col-lg-12 col-12 p-0 fixed-top d-flex align-items-top flex-row">
     <div className="text-center navbar-brand-wrapper d-flex align-items-center justify-content-start">
         <div className="me-3">
             <button className="navbar-toggler navbar-toggler align-self-center" type="button" data-bs-toggle="minimize">
                 <span className="icon-menu"></span>
             </button>
         </div>
         <div>
            <Link to="/">
            <a className="navbar-brand brand-logo">
                 <img src={logo} alt="logo" />
             </a>
            </Link>
             
         </div>
     </div>
     <div className="navbar-menu-wrapper d-flex align-items-top">
        <ul className="navbar-nav">
            <li className="nav-item font-weight-semibold d-none d-lg-block ms-0">
              <h1 className="welcome-text">
                Welcome, <span className="text-black fw-bold">{props.isAuthenticated ? props.userName : 'Guest'}</span>
              </h1>
              <h3 className="welcome-sub-text">Have a great day ahead!</h3>
            </li>
          </ul>
        <ul className="navbar-nav ms-auto">
            <li className="nav-item">
                <Link to="/my-profile" className="nav-link">
                    <i className="fa fa-user" aria-hidden="true"></i>
                    My Profile
                </Link>
            </li>
            <li className="nav-item">
                <a className="nav-link" href=""><i className="fa fa-sign-out" aria-hidden="true"></i> Logout</a>
            </li>
        </ul>
        <button className="navbar-toggler navbar-toggler-right d-lg-none align-self-center" type="button" data-bs-toggle="offcanvas">
            <span className="mdi mdi-menu"></span>
        </button>
        </div>

        
    </nav>
        </>
         
    )
}
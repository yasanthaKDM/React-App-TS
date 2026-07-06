type NavigatorProps = {
    isAuthenticated: boolean,
    IsAdmin: boolean
};

export const Navigator = (props: NavigatorProps) => {
    return (
        <>
        <div className="container-fluid page-body-wrapper">
            <nav className="sidebar sidebar-offcanvas" id="sidebar">
                <ul className="nav">
                    <li className="nav-item nav-category">Main Menu</li>
                    <li className="nav-item nav-Patients">
                        <a className="nav-link" href="" data-bs-toggle="collapse" aria-expanded="false" aria-controls="ui-basic">
                            <i className="menu-icon mdi mdi-account-multiple"></i>
                            <span className="menu-title">Patients</span>
                            <i className="menu-arrow"></i>
                        </a>
                    </li>
                    <li className="nav-item nav-Prescriptions">
                        <a className="nav-link" href="" data-bs-toggle="collapse" aria-expanded="false" aria-controls="ui-basic">
                            <i className="menu-icon mdi mdi-account-card-details"></i>
                            <span className="menu-title">Prescriptions</span>
                            <i className="menu-arrow"></i>
                        </a>
                    </li>
                </ul>
        </nav>
        </div>
        </>    )
}
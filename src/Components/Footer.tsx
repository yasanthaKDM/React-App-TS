type FooterProps = {
    systemVersion: string
};

export const Footer = (props: FooterProps) => {
    return (
        <>
        <footer className="footer">
            <div className="">
                <div className="float-none d-block mt-1 mt-sm-0 text-center">{props.systemVersion} 
                © {new Date().getFullYear()} - Powered by 
                <span style={{ fontFamily: 'Righteous', color: '#4834d4' }}><b>MCode Solutions</b></span></div>
            </div>
        </footer>
        </>    )
}
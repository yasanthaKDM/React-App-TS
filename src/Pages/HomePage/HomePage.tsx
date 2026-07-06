type HomePageProps = {
    title: string
};


export const HomePage = (props: HomePageProps) => {
    return (
        <div>
            {props.title}
        </div>
    )
}
type MyProfilePageProps = {
    title: string
};


export const MyProfilePage = (props: MyProfilePageProps) => {
    return (
        <div>
            {props.title}
        </div>
    )
}
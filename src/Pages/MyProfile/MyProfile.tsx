type MyProfilePageProps = {
    title: string
};


export const MyProfilePage = (props: MyProfilePageProps) => {
    return (
        <div className="content-wrapper">
    <div className="row">
        <div className="col-lg-12 grid-margin stretch-card">
            <div className="card">
                <div className="card-body">
                    <h4 className="card-title">Prescriptions</h4>
                    <div className="table-responsive">
                        <table className="table table-hover" id="prescriptionTable">
                            <thead>
                                <tr>
                                    <th>
                                        Prescription Number
                                    </th>
                                    <th>
                                        Patient
                                    </th>
                                    <th>
                                        Test By
                                    </th>
                                    <th>
                                        Created Date
                                    </th>
                                    <th>Options</th>
                                </tr>
                            </thead>
                        </table>
                    </div>
                </div>
            </div>
        </div>

    </div>
</div>
    )
}
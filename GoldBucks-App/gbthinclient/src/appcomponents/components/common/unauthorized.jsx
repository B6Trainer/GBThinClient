import { useNavigate } from "react-router-dom"

const Unauthorized = () => {
    const navigate = useNavigate();

    const goBack = () => navigate(-1);

    return (

        <div className="container-fluid pt-5 mb-3">
        <div className="card">
        <div className="flip-back">
        <section>
            <h1>Unauthorized !!</h1>
            <br />
            <h3>You do not have access to the requested page.</h3>
            <div className="flexGrow">
                <button onClick={goBack}>Go Back</button>
            </div>
        </section>
        </div>
        </div>
        </div>
    )
}

export default Unauthorized
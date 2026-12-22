import { useNavigate } from "react-router-dom"

const UseNavigateHook = ()=>{
    const navigate = useNavigate()
    const goToHome = ()=>{
        navigate("/home")
    }

    return(
        <div>
            UseNavigateHook
            <button onClick={goToHome}>goToHome</button>
        </div>
    )
}

export default UseNavigateHook
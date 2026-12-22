import { useParams } from "react-router-dom"

const UseParamsHook = ()=>{
    const params = useParams()
    
    return(
        <div>{params.id}</div>
    )
}

export default UseParamsHook
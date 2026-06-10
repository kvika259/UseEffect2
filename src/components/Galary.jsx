import { useEffect, useState } from "react"
import Images from "./Images"
import Update from "./Update"

const Galary = ()=>{
    const [count, setCount] = useState(0)
    const [list, setList] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [selector, setSelector] = useState([])

    
    useEffect(()=>{         // загрузка рандомных трёх при первой прогрузке страницы
        setIsLoading(true);
        const fetchImages = async () =>{
            try {
                const response = await fetch(`https://dog.ceo/api/breeds/image/random/${quantity}`)
                const data = await response.json()
                console.log(data)
                setList(data.message)
            } catch (error) {}
            finally {setIsLoading(false)}
        }
        fetchImages()


        const fetchBreeds = async ()=>{     // загрузка всех пород
            try {
                const response = await fetch ("https://dog.ceo/api/breeds/list/all") 
                const data = await response.json()
                setSelector(Object.keys(data.message))               
            } catch (error) {}
        }
        fetchBreeds()
    },[])    

    return (<>
        <h2>Галерея собак</h2>
        <p>Картинки обновлены {count} раз(а)</p>
        <Update  setCount={setCount} setList={setList} setIsLoading={setIsLoading} selector={selector}/>
        {isLoading? <p>Загрузка...</p> : <Images list={list}/>}
    </>)
}


export default Galary

import { useState, useEffect } from "react"

const Update = ({setCount, setList, setIsLoading, selector}) =>{

    const [quantity, setQuantity] = useState(3)
    const [selectedBreed, setSelectedBreed] = useState("")

    const handleChange = (e)=>{
        if (e.target.value >0 && e.target.value <51){setQuantity(e.target.value)}}

    useEffect(()=>{     // обновление картинок под новый выбор породы
        const fetchBreeds = async ()=>{
            setIsLoading(false)
            setCount(count=>count+1)
            try {
                const response = await fetch (selectedBreed == ""? `https://dog.ceo/api/breeds/image/random/${quantity}`:`https://dog.ceo/api/breed/${selectedBreed}/images/random/${quantity}`) 
                const data = await response.json()
                console.log(data)
                setList(data.message)               
            } catch (error) {}
            finally {setIsLoading(false)}
        }
        fetchBreeds()       
    }, [selectedBreed])

    const handleClick = () =>{ // обновление по кнопке
        setIsLoading(false)
        setCount(count=>count+1)
        const fetchNewImages = async () =>{
            try {
                const response = await fetch(selectedBreed == ""? `https://dog.ceo/api/breeds/image/random/${quantity}`:`https://dog.ceo/api/breed/${selectedBreed}/images/random/${quantity}`)
                const data = await response.json()
                console.log(data)
                setList(data.message)
            } catch (error) {}
            finally {setIsLoading(false)}
        }
        fetchNewImages()
    }

    return <div>
            Порода: 
            <select value={selectedBreed} onChange={(e) => setSelectedBreed(e.target.value)}>
                <option value={""}>all</option>
                {selector.map(i=><option value={i}>{i}</option>)}
            </select> 
            <br/>
            Показать
            <input value={quantity} onChange={handleChange} type="number"></input>
            <button onClick={handleClick}>Обновить</button>
        </div>
}

export default Update
import { useState } from "react"

const AddMovieForm = () => {

    const [formData,setFormData] = useState({
        title:"",
        releaseYear:"",
        genre:"",
        director:"",
        actors:"",
        language:"",
        country:"",
        rating:"",
        plot:"",
        awards:"",
        postUrl:"",
        trailerUrl:""
    })

    const handleChange = (e) => {
        const {name,value} = e.target
        setFormData((prevState) => ({
            ...prevState,
            [name] : name === "releaseYear" || name === "rating" ? parseInt(value) :value
        }));
    }   
    const handleSubmit = async(e) => {
        e.preventDefault()

        try {
            const response = await fetch("https://bi-1-2-cw-backend-seven.vercel.app/movies",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(formData)})

            if (!response.ok) {
                console.log("Status:", response.status)
                const errorBody = await response.text()
                console.log("Error body:", errorBody)
                throw new Error("Failed to add Movies")
            } 

            const data = await response.json()

            console.log("Added movie",data)

        } catch(err) {
            console.log(err)

        }

    }
    
    return (
        <div>
        <h2>Add New Movie</h2>
        <form onSubmit={handleSubmit}>
            <label>Title</label>
            <input type="text" name="title" value={formData.title} onChange = {handleChange}/>
            <br/>
            <br/>



            <label>Release Year</label>
            <input type="number" name="releaseYear" value={formData.releaseYear} onChange={handleChange}/>
            <br/>
            <br/>


            <label>Genre</label>
            <input type="text" name="genre" value={formData.genre} onChange={handleChange}/>
            <br/>
            <br/>


            <label>Director</label>
            <input type="text" name="director" value={formData.director} onChange={handleChange}/>
            <br/>
            <br/>


            <label>Actors</label>
            <input type="text" name="actors" value={formData.actors} onChange={handleChange}/>
            <br/>
            <br/>


            <label>Language</label>
            <input type="text" name="language" value={formData.language} onChange={handleChange}/>
            <br/>
            <br/>


            <label>Country</label>
            <input type="text" name="country" value={formData.country} onChange={handleChange}/>
            <br/>
            <br/>


            <label>Rating</label>
            <input type="text" name="rating" value={formData.rating} onChange={handleChange}/>
            <br/>
            <br/>



            <label>Plot</label>
            <input type="text" name="plot" value={formData.plot} onChange={handleChange}/>
            <br/>
            <br/>



            <label>Awards</label>
            <input type="text" name="awards" value={formData.awards} onChange={handleChange}/>
            <br/>
            <br/>



            <label>Post Url</label>
            <input type="text" name="postUrl" value={formData.postUrl} onChange={handleChange}/>
            <br/>
            <br/>



            <label>Trailer Url</label>
            <input type="text" name="trailerUrl" value={formData.trailerUrl} onChange={handleChange}/>
            <br/>
            <br/>



            <button>Submit</button>
        </form>
        </div>

    )


}

export default AddMovieForm
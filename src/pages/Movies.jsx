import { useEffect, useState } from "react";
import  axios from "axios";


export const Movie =()=>

{
    const [data, setData]=useState([]);
    const API=
   " https://www.omdbapi.com/?i=tt3896198&apikey=4f482b4&s=titanic&page=1";

    
    const getMoviesData =async()=>
    {
        try {
            const res=  await axios.get(API);
            console.log(res.data.search);
            setData(res.data.search);
        } catch (error) {
            console.log(error);
            
        }
    

    };
    useEffect (() =>{ getMoviesData()},[]);
    
    return <ul>
        {
            data.map ((curElem)=>
            {return <Card key={curElem.imdbID} movieData={curElem}/>;

            })

        }
    </ul>
}

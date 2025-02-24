import { useEffect, useState } from "react";
import { deletePost, getPost } from "../services/PostApi.jsx";
import { Form } from "./Form.jsx";

export const  Posts =()=>
{
  const [data,setData]=useState([]);
  const[updateDataApi,setUpdateDataApi]=useState({});


    const getPostData = async()=>
          {
            const res= await getPost();
            console.log(res.data);
            setData(res.data);
          };
          useEffect (()=>{
            getPostData();
          },[]);


          const handleDeletePost= async(id)=>
          { 
            try {
            const res= await deletePost(id);
            if (res.status == 200){
              const newUpdatePosts = data.filter((curPost)=>{
              return curPost.id != id});
              setData(newUpdatePosts);
            
            }else{
              console.log("faild to delete post:",res.status)
            }
            
          } catch (error) {
            console.log(error);
          }
          };

         const handleUpdatePost =(curElem)=> {setUpdateDataApi(curElem)};

        
          return (
          <>
          
          
          <section className="section-form">
              <Form data={data}
              setData={setData} 
              updateDataApi={updateDataApi}
              setUpdateDataApi={setUpdateDataApi}/>
          </section>



          <section className="section-post">
            <ol>
              {
                data.map ((curElem)=>
                { const {id,body,title}=curElem;
                  return( <li key={curElem.id} >
                    <p>Title:{title}</p>
                    <p>Body:{body}</p>

                    <button onClick={()=>handleUpdatePost(curElem)}>Edit</button>
                    
                    <button className="btn-delete" onClick= {()=> handleDeletePost(id)}>Delete</button>
                  
                </li>

                )})
              }
            </ol>
          </section>;
          </>
        )}

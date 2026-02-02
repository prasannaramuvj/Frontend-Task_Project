
import { useState } from "react"
function Form3(){

const initialValue = {
  name:"",
  email:"",
  age:""
};

    const [input,setInput] = useState(initialValue);
    const [error,setError] = useState({})

  const validateField = (name,value)=>{
    return validator[name]?validator[name](value):"";
  }
  


  const validator = {

    name:(value)=>(!value.trim() ? "name is required" :""),
    age:(value)=>(!value || value > 18 ? "age is required and above 18" :""),
    email:(value)=>
      !value.trim()?"mail is required":!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)?"email format is required":""
  };

    const handleChange = (e)=>{
      const{name,value} = e.target;

      setInput((prev)=>({...prev,[name]:value}));



      setError((prev)=>({
        ...prev,[name]:validateField(name,value)
      }));

    }


  const handleSubmit = (e)=>{
    e.preventDefault();
const errors = {};
    

    Object.keys(input).forEach((key)=>{
      const err =validateField(key , input[key]);
      // const err = validator[key] ? validator[key](input[key]) : "";


      if(err) errors[key] = err;
    });

    setError(errors)
 
    if(Object.keys(errors).length === 0){

      localStorage.setItem('data',JSON.stringify(input));
      alert("success");

      setInput(initialValue)
    }

  }





  return(
    <>
    <form action="" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" value={input.name} onChange={handleChange} />
        {error.name && <span style={{ color: "red" }}>{error.name}</span>
}
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" value={input.email} onChange={handleChange} />
        {error.email && <span style={{ color: "red" }}>{error.email}</span>
}

      </div>
     <div>
        <label htmlFor="age">Age</label>
        <input type="number" id="age" name="age" value={input.age} onChange={handleChange} />
        {error.age && <span style={{ color: "red" }}>{error.age}</span>
}

      </div>
      <button type="submit">Click</button>
    </form>
    </>
  )



}

  export default Form3
// import { useEffect } from "react";
import { useState} from "react"

function Form(){

const initialvalue = {
  name: "",
  password: "",
  age: "",
  gender: "",
  dob: "",
  country: "",
  skill: [],
  message: "",
  file: "",
  agree: false,
  phonenumber: "",
  experience: "",
  range: 0,
  color: "",
};
const [input,setInput] = useState(()=>{
  const data = localStorage.removeItem('formdata');
  const parsed = data?JSON.parse(data):initialvalue;
   return {
    ...initialvalue,
    ...parsed,
    skill: Array.isArray(parsed.skill) ? parsed.skill : [], // 👈 Fix here
  };
})
const [error,setError] = useState({})

const handleChange =(e)=>{
  const {name, value, checked, type,files} = e.target;

  if(type === 'checkbox' && name === "skill"){
    setInput((prev) =>{
      const newskill = checked?[...prev.skill,value]:prev.skill.filter((s)=> s !== value);

      return {...prev, skill:newskill}
    });
  }else{

  setInput((prev)=>({
    ...prev,[name]:type === "checkbox"?checked: type === "file" ? files[0]:value,
  }));
}
 
};
 

 function validate(){

  let newerror = {}
  if(input.name.trim() === "")  newerror.name="Name is required";
  if(input.password.trim() === "")  newerror.password = "Password is required";
  if(input.age < 18)  newerror.age = "Age is required";
  if(!input.gender)   newerror.gender = "Select your gender";
  if(input.dob === "") newerror.dob = "Date is required";
  if(!input.country)   newerror.country = "Country is required";
  if(input.skill.length <= 1)   newerror.skill = "select atleast two skills";
  if(!input.agree)  newerror.agree = "Confirm the checkbox";
  if(!input.file)   newerror.file = "Upload your file";
  if(input.phonenumber.trim()||!input.phonenumber === "")  newerror.phonenumber = "Phone number is required";
  if(!input.experience)  newerror.experience="Select  your experience";
  if(!input.range)    newerror.range="Select  your experience";
  if(!input.color)     newerror.color="select any color";
  if(input.message.trim() === "")  newerror.message="Message is required";

  return newerror


 }



const handleSubmit = (e)=>{
  e.preventDefault();
  const validation = validate();
  setError(validation);

  if(Object.keys(validation).length === 0){
  localStorage.setItem('formdata',JSON.stringify(input));
  
  alert("success")
//   useEffect(()=>{
//   localStorage.setItem('formdata',JSON.stringify(input));
//   console.log(input)
// },[input])
setInput(initialvalue)


}
};
  return(
    <>
    <form action="" id="form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" value={input.name} onChange={handleChange} />
        {error.name && <p style={{ color: "red" }}>{error.name}</p>}
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password" value={input.password} onChange={handleChange} />
           {error.password && <p style={{ color: "red" }}>{error.password}</p>}
      </div>
      <div>
        <label htmlFor="age">Age</label>
        <input type="number" id="age"  name="age"  value={input.age} onChange={handleChange}/>
           {error.age && <p style={{ color: "red" }}>{error.age}</p>}
      </div>
      <div>
        <input type="radio" id="male"  name="gender" value={'male'} checked={input.gender === "male" }  onChange={handleChange}/>
        <label htmlFor="male">Male</label>
        <input type="radio" id="female"  name="gender" value={'female'} checked={input.gender === "female" }  onChange={handleChange} />
        <label htmlFor="male">Female</label>
        <input type="radio" id="others"  name="gender" value={'others'} checked={input.gender === "others" }  onChange={handleChange} />
        <label htmlFor="others">Others</label>
           {error.gender && <p style={{ color: "red" }}>{error.gender}</p>}
      </div>
      <div>
        <label htmlFor="dob">Date of Birth</label>
        <input type="date" id="dob" name="dob" value={input.dob} onChange={handleChange} />
           {error.dob && <p style={{ color: "red" }}>{error.dob}</p>}
      </div>
      <div>
        <label htmlFor="country">Select Country</label>
        <select name="country"  value={input.country} id="country" onChange={handleChange}>
          <option value="">select</option>
          <option value="india">India</option>
          <option value="usa">USA</option>
          <option value="japan">Japan</option>
        </select>
           {error.country && <p style={{ color: "red" }}>{error.country}</p>}
      </div>
      <div>
        <label htmlFor="java">
          <input type="checkbox" id="java" name="skill" value="java"  checked={input.skill.includes('java')} onChange={handleChange} />Java
        </label>
        <label htmlFor="js">
          <input type="checkbox" id="js" name="skill"  value="js" checked={input.skill.includes('js')} onChange={handleChange} />Js
        </label>
        <label htmlFor="python">
          <input type="checkbox" id="python" name="skill" value="python"  checked={input.skill.includes('python')} onChange={handleChange}/>Python
        </label>
           {error.skill && <p style={{ color: "red" }}>{error.skill}</p>}
      </div>
      <div>
        <textarea id="message" cols="30" rows="10" name ="message" value={input.message} onChange={handleChange} />
           {error.message && <p style={{ color: "red" }}>{error.message}</p>}
      </div>
      <div>
        <input type="file" name="file" onChange={handleChange} />
      </div>
      <div>
        <label>
         Agree above term and condition <input type="checkbox" name="agree"  checked={input.agree} onChange={handleChange} />
        </label>
           {error.agree && <p style={{ color: "red" }}>{error.agree}</p>}

      </div>
      <div>
        <input type="tel" name="phonenumber" value={input.phonenumber}  onChange={handleChange}/>
      </div>
      <div>
        <label htmlFor="experience">Experience</label>
        <select name="experience"  value={input.experience} id="experience" onChange={handleChange}>
          <option value="">select</option>

          <option value="2">2 year</option>
          <option value="5">5 year</option>
        </select>
           {error.experience && <p style={{ color: "red" }}>{error.experience}</p>}

      </div>
      <div>
        <input type="range" min={'0'} max={'50'} step={'10'} name="range" value={input.range} onChange={handleChange}/>
           {error.range && <p style={{ color: "red" }}>{error.range}</p>}

      </div>
      <div>
        <label htmlFor="color">Background Color</label>
        <input type="color" id="color" name="color" value={input.color} onChange={handleChange}/>
           {error.color && <p style={{ color: "red" }}>{error.color}</p>}

        </div>
        <button type="submit">Submit</button>
    </form>
    </>
  )
}

export default Form
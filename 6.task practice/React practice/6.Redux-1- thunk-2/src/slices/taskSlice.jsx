import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";



const initialState = {
  taskList:[],
  selectedTask:{},
  isLoading:false,
  error:''
}



const BASE_URL = 'http://localhost:8000/tasks'
export const getTaskfromserver = createAsyncThunk(
  "tasks/getTaskfromserver",
  async(_,{rejectWithValue})=>{
    const response = await fetch(BASE_URL)
    if(response.ok){
      const jsonresponse = await response.json()
      return jsonresponse
    }
    else{
      return rejectWithValue({error:"NO task Found"})
    }
  }
)





export const addTaskfromserver = createAsyncThunk(
  "tasks/addTaskfromserver",
  async(task,{rejectWithValue})=>{
    const option = {
      method:"POST",
      body:JSON.stringify(task),
        headers:{
          "Content-type":"application/json; charset=UTF-8"
        }
    }
    const response = await fetch(BASE_URL,option)
    if(response.ok){
      const jsonresponse = await response.json()
      return jsonresponse
    }
    else{
      return rejectWithValue({error:"NO task Found"})
    }
  }
)



export const updateTaskfromserver = createAsyncThunk(
  "tasks/updateTaskfromserver",
  async(task,{rejectWithValue})=>{
    const option = {
      method:"PATCH",
      body:JSON.stringify(task),
        headers:{
          "Content-type":"application/json; charset=UTF-8"
        }
    }
    const response = await fetch(BASE_URL +"/"+task.id,option)
    if(response.ok){
      const jsonresponse = await response.json()
      return jsonresponse
    }
    else{
      return rejectWithValue({error:"NO task Updated"})
    }
  }
)


export const deleteTaskfromserver = createAsyncThunk(
  "tasks/deleteTaskfromserver",
  async(task,{rejectWithValue})=>{
    const option = {
      method:"DELETE",
    }
    const response = await fetch(BASE_URL +"/"+task.id,option)
    if(response.ok){
      const jsonresponse = await response.json()
      return jsonresponse
    }
    else{
      return rejectWithValue({error:"NO task Deleted"})
    }
  }
)


const taskslice = createSlice({
  name:'tasksSlice',
  initialState,
  reducers:{

    removeTaskfromList:(state,action)=>{

      state.taskList = state.taskList.filter((task)=>task.id !== action.payload.id)
    },
   
    setSelectedTask:(state,action)=>{
      state.selectedTask = action.payload
    }
  },
  extraReducers:(builder)=>{
    builder
    .addCase(getTaskfromserver.pending,(state)=>{
      state.isLoading = true;
    })
    .addCase(getTaskfromserver.fulfilled,(state,action)=>{
      state.isLoading = false
      state.error=''
      state.taskList = action.payload
    })
    .addCase(getTaskfromserver.rejected,(state,action)=>{
      state.isLoading = false
      state.error = action.payload?.error || ''
      state.taskList = []
    })
    .addCase(addTaskfromserver.pending,(state)=>{
      state.isLoading = true;
    })
    .addCase(addTaskfromserver.fulfilled,(state,action)=>{
      state.isLoading = false
      state.error=''
      state.taskList.push(action.payload)
    })
    .addCase(addTaskfromserver.rejected,(state,action)=>{
      state.isLoading = false
      state.error = action.payload?.error || ''
    })
    .addCase(updateTaskfromserver.pending,(state)=>{
      state.isLoading = true;
    })
    .addCase(updateTaskfromserver.fulfilled,(state,action)=>{
      state.isLoading = false
      state.error=''
      state.taskList = state.taskList.map((task)=> task.id === action.payload.id ? action.payload:task)
    })
    .addCase(updateTaskfromserver.rejected,(state,action)=>{
      state.isLoading = false
      state.error = action.payload?.error || ''
    })
    .addCase(deleteTaskfromserver.pending,(state)=>{
      state.isLoading = true;
    })
    .addCase(deleteTaskfromserver.fulfilled,(state,action)=>{
      state.isLoading = false
      state.error = ''
      const deletedId = action?.meta?.arg?.id ?? action?.payload?.id
      if(deletedId !== undefined){
        state.taskList = state.taskList.filter((t)=> t.id !== deletedId)
      }
    })
    .addCase(deleteTaskfromserver.rejected,(state,action)=>{
      state.isLoading = false
      state.error = action.payload?.error || ''
    })
  }
});

export const {addTasktoList, removeTaskfromList,updateTaskfromList,setSelectedTask} = taskslice.actions;

export default taskslice.reducer


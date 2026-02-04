import React, { useContext, useState } from "react";
import withAuth from "../utils/withAuth";
import { Navigate, useNavigate } from "react-router-dom";
import "../App.css";
import RestoreIcon  from "@mui/icons-material/Restore";
import IconButton  from "@mui/material/IconButton";
import { Button, TextField } from "@mui/material";
//import { addToUserHistory } from "../../../backend/src/controllers/userController";
import {AuthContext} from "../contexts/AuthContext";


 function HomeComponent(){
    let navigate =useNavigate();
 const [meetingCode,setMeetingCode]=useState("");
 const {addToUserHistory}=useContext(AuthContext);
  let handleJoinVideoCall=async()=>{
    await addToUserHistory(meetingCode);
     navigate(`/${meetingCode}`)
  }
    
    return(
        <>
         <div className="navbar">
            <div style={{display:"flex",alignItems:"center"}}>
                <h2>Video Call</h2>
            </div>
            <div style={{display:"flex",alignItems:"center"}}>
                <IconButton onClick={
                    ()=>{
                        navigate("/history");
                    }
                }>
                    <RestoreIcon/>
                </IconButton>
                <p>History</p>
            <Button onClick={()=>{
                localStorage.removeItem("token")
                navigate("/auth")
            }}>
                Logout
            </Button>
            </div>

         </div>

         <div className="meetContainer">
            <div className="leftPanel">
                <div>
                <h2>Providing Quality Video call just like Quality Education</h2>
              
                <div style={{display:"flex",gap:"10px"}}>
                   
                    <TextField onChange={e=>setMeetingCode(e.target.value)}id="outlined"></TextField>
                    <Button onClick={handleJoinVideoCall} variant="contained">Join</Button>
                </div>
            </div>
            </div>
             <div className="rightPanel">
            <img srcSet="/logo3.pmg.svg"alt=""/>
         </div>
         </div>
        
         </>
    )
}

export default withAuth(HomeComponent);
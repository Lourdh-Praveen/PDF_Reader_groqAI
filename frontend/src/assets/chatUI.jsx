import { IoMdSend } from "react-icons/io";
import './chatUi.css'
import React,{ useState } from "react";
function ChatUI({file}){
    const [Search,setSearch]=useState('');
    const [Messages,setMessage]=useState([]);

    async function handleMessage(e){
        e.preventDefault();
    if (!Search.trim()) return;
       const userMessage={sender:'user',text:Search};
       setMessage((prev)=>[...prev,userMessage]);
       const formData=new FormData();
       formData.append('document',file);
       formData.append('query',Search);

       const response=await fetch('http://localhost:8000/ask',{
          method: "POST",
         body: formData
    });

     const result=await response.json();
     const botMessage={sender:'botMsg',text:result.answer};
     setMessage((prev)=>[...prev,botMessage]);
       setSearch('');
    }

    return(
        <div className="chatContent">
            <div className="chatMessage">
                {Messages.map((msg, i) => (
          <div
            key={i} className={msg.sender === 'user' ?'userMsg':'botMsg'}
  >
            {msg.text}
          </div>
        ))}
            </div>
            <div className="chatSearch">
                <form onSubmit={handleMessage}>
                    <label htmlFor="chatMessage">Search</label>
                     <input id="chatMessage" type="text" onChange={(e)=>setSearch(e.target.value)}  value={Search} placeholder="Ask about the document..."/>
                     <button type="submit"><IoMdSend /></button>
                </form>
            </div>
           
        </div>
    )
}


export default React.memo(ChatUI);
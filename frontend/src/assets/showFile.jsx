import { useEffect, useState } from 'react';
import ChatUI from './chatUI';
import './showFile.css'

function ShowFile({file})
{

  const[fileURL,setFileUrl]=useState(null);

useEffect(()=>{

  if(!file) return;

 const fileUrl=URL.createObjectURL(file);
 setFileUrl(fileUrl);


 return ()=>URL.revokeObjectURL(fileUrl);

},[file])
  
    
    if (!fileURL)   return <div>No valid file selected</div>;

    return (
        <div className="PDFcontainer">
    <div className="chatContent item2">
       <ChatUI file={file} />
    </div>
    <div className="fileContent item">
         <iframe
          src={fileURL}
          width="100%"
          height="100%"
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px"
          }}
        ></iframe>
    </div>
        </div>
        
    )
}

export default ShowFile;
import './uploadFile.css';
import { FaCloudUploadAlt } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

function UploadFile({setFile}){

    const navigate =useNavigate();
    const handleFile=(e)=>{
        const selectedFile=e.target.files[0];
        if(selectedFile){
        setFile(selectedFile)
        navigate('/show');
        }
    }


    return(
        <div className="upload-container">
      <form>
        <label htmlFor="file-upload" className="upload-label">
          <FaCloudUploadAlt className="upload-icon" />
          <p>Click to upload file</p>
        </label>
        <input id="file-upload" type="file" onChange={handleFile} hidden/>
      </form>
    </div>
  );
}

export default UploadFile;
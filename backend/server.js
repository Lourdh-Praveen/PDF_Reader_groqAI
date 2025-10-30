import express from 'express';
import cors from 'cors';
import fs from 'fs';
import multer from 'multer';
import { PDFParse } from 'pdf-parse';
import dotenv from 'dotenv';
import Groq from 'groq-sdk'


const app=express();
dotenv.config();
const PORT=process.env.PORT;

app.use(express.json());
app.use(cors());
const upload = multer({ dest: 'uploads/' });

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post('/ask',upload.single('document'),async(req,res)=>{
    const query = req.body.query;
    const filePath = req.file.path; 

   const parser = new PDFParse({ url: filePath});
   const result = await parser.getText();


   const prompt = `You are an assistant that answers questions based on PDF content.
PDF content:
${result.text}
User question:
${query}`;

    const chatCompletion = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",
    messages: [
      { role: "system", content: "You are a helpful PDF analysis assistant." },
        { role: "user", content: prompt },
        ],
    temperature: 0.7,
    max_completion_tokens: 500,
    top_p: 1,
    stream: false,
    reasoning_effort: "medium",
  });

  const answer = chatCompletion.choices[0]?.message?.content || "No response.";
     
    fs.unlinkSync(filePath);

    res.json({
      success: true,
      query,
      answer,
    });


     
});

app.listen(PORT,()=>{
    console.log(`server running on ${PORT}`);
})



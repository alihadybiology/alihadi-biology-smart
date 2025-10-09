import express from 'express';
import OpenAI from 'openai';
import dotenv from 'dotenv';
dotenv.config();
const app=express();app.use(express.json());app.use(express.static('.'));
if(!process.env.OPENAI_API_KEY){console.error('OPENAI_API_KEY not set');process.exit(1)}
const client=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
app.post('/chat',async(req,res)=>{res.json({reply:'مرحباً هذه نسخة الاختبار.'})});
app.listen(process.env.PORT||3000,()=>console.log('ok'))
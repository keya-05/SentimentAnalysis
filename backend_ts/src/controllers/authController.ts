// controllers/authController.ts
import { Request, Response } from 'express';
import { findUserByUsername,createUser, saveFeedback } from '../models/authModels';
import { logger } from '../../logger';
import jwt from 'jsonwebtoken';

//logger.logMsg('INFO', "User login attempt");
//logger.logMsg('ERROR', "Database connection failed");
//logger.logMsg('DEBUG', "Token issued to user abc123");

export const submitFeedback = async (req: Request, res: Response) => {
  const { username, feedback } = req.body;

  try {
    await saveFeedback(username, feedback);
    logger.info(`Feedback received from user '${username}'`);
    res.status(201).json({ message: 'Feedback submitted successfully.' });
  } catch (error: any) {
    logger.error(`Error saving feedback from '${username}': ${error.message}`);
    res.status(500).json({ error: 'Server error.' });
  }
};

export const register = async(req:Request,res:Response)=>{
  const{username,password}=req.body;
  //exception handling in case user exists
  try{
    const existingUser= await findUserByUsername(username);
    if(existingUser){
      logger.warn(`Registration failed, User '${username}' already exists.`);
      return res.status(409).json({error:'Username already exists!'});
    }
    await createUser(username,password);
    logger.info(`User '${username}' registered successfully!`);
    res.status(201).json({message:'user registered successfully'});
  }
  catch(error:any){
    logger.error(`Registration error for '${username}': '${error.message}'`);
    res.status(500).json({error:"Server error"});
  }
};

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  try {
    const user = await findUserByUsername(username);

    if (!user) {
      logger.warn(`Login failed: user '${username}' not found`);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isPasswordCorrect = password === user.password; 
    if (!isPasswordCorrect) {
      logger.warn(`Login failed: incorrect password for user '${username}'`);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, {
      expiresIn: '1h'
    });

    logger.info(`Login successful for user '${username}' - token issued`);

    res.json({ token });
  } catch (error: any) {
    logger.error(`Login error for '${username}': ${error.message}`);
    res.status(500).json({ error: 'Server error' });
  }
};



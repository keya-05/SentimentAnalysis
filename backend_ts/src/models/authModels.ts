import db from '../config/db';
import jwt, { JwtPayload } from "jsonwebtoken";

export interface User {
  id: number;
  username: string;
  password: string;
}

// Get user by username
export const findUserByUsername=async(username:string)=>{
  const [rows]:any=await db.query('SELECT * FROM users WHERE username=?',[username]);
  return rows[0];
};
//create a user
export const createUser=async(username:string,password:string)=>{
  const[result]:any=await db.query('INSERT INTO users(username,password) VALUES (?,?)',[username,password]);
  return result;
};

export const saveFeedback = async (token: string, feedback: string) => {
  try {
    const decoded = jwt.verify(token, "secret") as JwtPayload;
    if (!decoded || !decoded.username) {
      throw new Error("Invalid token: username not found");
    }
    const username = decoded.username;
    const [result]: any = await db.query(
      "INSERT INTO feedback (feedback, username) VALUES (?, ?)",
      [feedback, username]
    );
    return result;
  } catch (err) {
    console.error("Error saving feedback:", err);
    throw err;
  }
};


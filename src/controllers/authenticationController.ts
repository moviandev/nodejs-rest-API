import express from 'express';

import { createUser, getUserByEmail } from '../db/users';
import { authentication, random } from '../helpers/authenticationHelper';


export const signup = async (req: express.Request, res: express.Response) => {
  try {
    const { email, password, username } = req.body;

    if (!email || !password || !username) {
      return res.status(400);
    }

    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return res.status(409);
    }

    const salt = random();
    const user = await createUser({
      username,
      email,
      authentication: {
        password: authentication(password, salt),
        salt,
      }
    });

    return res.status(201).json(user).end();

  } catch (error) {
    console.error('Error during signup:', error);
    res.sendStatus(400);
  }
}
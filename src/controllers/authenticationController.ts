import express from 'express';

import { createUser, getUserByEmail } from '../db/users';
import { authentication, random } from '../helpers';


export const signup = async (req: express.Request, res: express.Response) => {
  try {
    const { email, password, username } = req.body;

    if (!email || !password || !username) {
      return res.sendStatus(400);
    }

    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return res.sendStatus(409);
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

export const login = async (req: express.Request, res: express.Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.sendStatus(400);
    }

    const user = await getUserByEmail(email).select('+authentication.password +authentication.salt');
    if (!user) {
      return res.sendStatus(404);
    }

    const expectedHash = authentication(password, user.authentication.salt);
    if (user.authentication.password !== expectedHash) {
      return res.sendStatus(403);
    }

    const salt = random();
    user.authentication.sessionToken = authentication(user._id.toString(), salt);

    await user.save();

    res.cookie('APP-AUTH', user.authentication.sessionToken, { domain: 'localhost', path: '/' });

    res.status(200).json(user).end();
  } catch (error) {
    console.error('Error during login:', error);
    res.sendStatus(400);
  }
}
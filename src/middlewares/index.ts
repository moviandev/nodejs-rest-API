import express from 'express';
import { get, merge } from 'lodash';

import { getUserBySessionToken } from '../db/users';

export const isOwner = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  try {
    const { id } = req.params;
    const currentUserId = get(req, 'identity._id') as string;
    if (!currentUserId) {
      return res.sendStatus(403);
    }

    if (currentUserId.toString() !== id) {
      return res.sendStatus(403);
    }

    return next();

  } catch (error) {
    console.error('Error in isOwner middleware:', error);
    return res.sendStatus(500);
  }
}

export const isAuthenticated = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const sessionToken = req.cookies['APP-AUTH'];
  if (!sessionToken) {
    return res.status(403).end();
  }

  const existingUser = await getUserBySessionToken(sessionToken);
  if (!existingUser) {
    return res.status(403).end();
  }

  merge(req, { identity: existingUser });

  return next();
}
import express from 'express';
import { get, merge } from 'lodash';

import { getUserBySessionToken } from '../db/users';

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
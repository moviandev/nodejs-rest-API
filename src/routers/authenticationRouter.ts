import express from 'express';

import { signup } from '../controllers/authenticationController';

export default (router: express.Router) => {
  router.post('/auth/signup', signup);
}
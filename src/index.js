import { createBullBoard } from '@bull-board/api';
import { BullAdapter } from '@bull-board/api/bullAdapter';
import { ExpressAdapter } from '@bull-board/express';
import express from 'express';
import { StatusCodes } from 'http-status-codes';

import connectDB from './config/dbConfig.js';
// import mailer from './config/mailConfig.js';
import { PORT } from './config/serverConfig.js';
import mailQueue from './queues/mailQueue.js';
import apiRouter from './routes/apiRoutes.js'


const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const bullServerAdapter = new ExpressAdapter();

bullServerAdapter.setBasePath('/ui');

createBullBoard({
  queues: [new BullAdapter(mailQueue)],
  serverAdapter : bullServerAdapter
});

app.use('/ui', bullServerAdapter.getRouter());

app.use('/api' , apiRouter);

app.get('/ping', (req, res) => {
  res.status(StatusCodes.OK).json({ message: 'pong' });
});

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
/*
  const mailResponse = await mailer.sendMail({
    from : 'hiranmaymushahary124@gmail.com',
    to : 'hiranmay.mushahary@iitgn.ac.in',
    subject : 'Welcome mail',
    text : 'WELCOME TO THE HOTEL'

  })

  console.log(mailResponse);

  */

});


// username hiranmaymushahary124_db_user
// password LNk3eMtZEaZH9n77
// mongodb+srv://<db_username>:<db_password>@cluster0.qzyiozh.mongodb.net/

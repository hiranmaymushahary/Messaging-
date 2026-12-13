import express from 'express';
import { StatusCodes } from 'http-status-codes';

import bullServerAdapter from './config/bullBoardConfig.js';
import connectDB from './config/dbConfig.js';
// import mailer from './config/mailConfig.js';
import { PORT } from './config/serverConfig.js';
import apiRouter from './routes/apiRoutes.js'


const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));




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

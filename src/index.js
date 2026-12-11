import express from 'express';
import { StatusCodes } from 'http-status-codes';

import connectDB from './config/dbConfig.js';
import { PORT } from './config/serverConfig.js';
import apiRouter from './routes/apiRoutes.js'


const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));




app.use('/api' , apiRouter);

app.get('/ping', (req, res) => {
  res.status(StatusCodes.OK).json({ message: 'pong' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});


// username hiranmaymushahary124_db_user
// password LNk3eMtZEaZH9n77
// mongodb+srv://<db_username>:<db_password>@cluster0.qzyiozh.mongodb.net/

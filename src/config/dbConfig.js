import mongoose from 'mongoose';

import { DEV_DB_URL, NODE_ENV, PROD_DB_URL } from './serverConfig.js';


export default async function connectDB() {
  try {
    if(NODE_ENV === 'development') {
      await mongoose.connect(DEV_DB_URL);
    } else if (NODE_ENV === 'production') {
      await mongoose.connect(PROD_DB_URL);
    } else {
      throw new Error('Invalid NODE_ENV');
    }

    console.log(`Conncted to mongodb database from ${NODE_ENV} environment`)

  } catch (error) {
    console.log('Error connecting to database' , error);
  }
}


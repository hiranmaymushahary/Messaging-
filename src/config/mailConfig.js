import nodemailer from 'nodemailer'

import { MAIL_ID , MAIL_PASSWORD } from './serverConfig.js';
// Create a transporter using SMTP
export default  nodemailer.createTransport({
  service : 'Gmail',
  host: 'smtp.example.com',
  port: 465,
  secure: true, 
  auth: {
    user: MAIL_ID,
    pass: MAIL_PASSWORD,
  },
});


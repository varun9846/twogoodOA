var nodemailer = require("nodemailer");
//-----------------------------------------------------------------------------
export async function sendMail(subject, toEmail, otpText) {
  var transporter = nodemailer.createTransport({
    host: 'smtp.zoho.com',       
    port: 465,                   
    secure: true,                
    auth: {
      user: process.env.NODEMAILER_ZOHO_EMAIL,    
      pass: process.env.NODEMAILER_ZOHO_PW  
    }
  });

  var mailOptions = {
    from: process.env.NODEMAILER_ZOHO_EMAIL,
    to: toEmail,
    subject: subject,
    text: otpText,
    // attachments: [{
    //         filename: ,
    //         path: change with file path
    //     }]
  };

  await new Promise((resolve, reject) => {
    // send mail
    transporter.sendMail(mailOptions, (err, response) => {
      if (err) {
        reject(err);
      } else {
        resolve(response);
      }
    });
  });
}

export async function sendMailWithAttachment(tmpOptions) {
  var transporter = nodemailer.createTransport({
    host: 'smtp.zoho.com',       
    port: 465,                   
    secure: true,                
    auth: {
      user: process.env.NODEMAILER_ZOHO_EMAIL,    
      pass: process.env.NODEMAILER_ZOHO_PW  
    },
  });

  var mailOptions = {
    from: process.env.NODEMAILER_ZOHO_EMAIL,
    ...tmpOptions
  };

  return new Promise((resolve, reject) => {
    console.log('Attempting to send email...', mailOptions, {
      user: process.env.NODEMAILER_ZOHO_EMAIL,
      pass: process.env.NODEMAILER_ZOHO_PW,
    });
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Error sending email:', error);
            reject(error);
        } else {
            console.log('Email sent successfully:', info.response);
            resolve(info);
        }
    });
});
}

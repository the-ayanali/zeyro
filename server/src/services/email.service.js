import transporter from "../config/mail.js";
import {verificationEmailTemplate} from "../templates/emails/verification.email.js";

export const sendVerificationEmail = async ({email, name, verificationUrl}) => {
  const html = verificationEmailTemplate({name, verificationUrl});

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Verify your ZEYRO Account",
    html,
  });
};
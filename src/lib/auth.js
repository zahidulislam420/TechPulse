import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { Resend } from 'resend';

const client = new MongoClient(process.env.BETTER_AUTH_MONGODB_URI);
const db = client.db("tech-pulse");
const resend = new Resend(process.env.RESEND_API_KEY);

export const auth = betterAuth({
     emailAndPassword: { 
    enabled: true,
    requireEmailVerification: true, 
  }, 
   socialProviders: {
        google: { 
            clientId: process.env.BETTER_AUTH_GOOGLE_CLIENT_ID,
            clientSecret: process.env.BETTER_AUTH_GOOGLE_CLIENT_SECRET,
        }, 
    },

 emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      const { error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'Acme <onboarding@resend.dev>',
        to: user.email,
        subject: 'Verify Email',
        html: `<p>Click the link to verify your email: <a href="${url}">Verify email</a></p>`,
      });

      if (error) {
        console.error("Resend verification email failed:", error);
        throw new Error(`Failed to send verification email: ${error.message}`);
      }
    },
    sendOnSignUp: true,
    sendOnSignIn: true,
    expiresIn: 60 * 5
  },
  database: mongodbAdapter(db, {
    client
  }),
});

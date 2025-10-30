import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import "dotenv/config";
import { verifyWebhook } from '@clerk/express/webhooks'
import {
  clerkClient,
  clerkMiddleware,
  getAuth,
  requireAuth,
} from "@clerk/express";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend origin
    credentials: true, // allow cookies/headers
  })
);
app.use(clerkMiddleware());

app.listen(4000, () => {
  console.log("server starte at 4000");
});

app.get("/get-me", async (req, res) => {
  const { isAuthenticated, userId } = getAuth(req);

  const user = await clerkClient.users.getUser(userId);
  return res.status(200).json({
    isAuthenticated: isAuthenticated,
    userId: userId,
    user: user,
  });
});

app.get("/protected", requireAuth(), async (req, res) => {
  const { isAuthenticated, userId } = getAuth(req);
  const user = await clerkClient.users.getUser(userId);
  return res.status(200).json({
    isAuthenticated: isAuthenticated,
    userId: userId,
    user: user,
  });
});


app.post('/api/webhooks',  express.raw({ type: "application/json" }), async  (req, res) => {
try {
    const evt = await verifyWebhook(req)

    // Do something with payload
    // For this guide, log payload to console
    // we can write query over here to save the details of user to the DB
    const { id } = evt.data
    const eventType = evt.type
    console.log(`Received webhook with ID ${id} and event type of ${eventType}`)
    console.log('Webhook payload:', evt.data)

    return res.send('Webhook received')
  } catch (err) {
    console.error('Error verifying webhook:', err)
    return res.status(400).send('Error verifying webhook')
  }
})
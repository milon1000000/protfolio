import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

export default {
	node_env:
		process.env.NODE_ENV || (process.env.VERCEL ? "production" : "development"),
	port: process.env.PORT || 5000,
	database_url: process.env.DATABASE_URL,
	smtp_user: process.env.SMTP_USER!,
	email_sender: process.env.EMAIL_SENDER,
	email_receiver: process.env.EMAIL_RECEIVER,
	smtp_password: process.env.SMTP_PASSWORD!,
};

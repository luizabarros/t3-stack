CREATE TABLE IF NOT EXISTS "verification_tokens" (
	"token" text PRIMARY KEY NOT NULL,
	"expires" timestamp NOT NULL
);

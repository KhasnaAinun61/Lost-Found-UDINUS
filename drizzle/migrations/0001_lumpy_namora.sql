CREATE TABLE "claims" (
	"id" text PRIMARY KEY NOT NULL,
	"report_id" text NOT NULL,
	"claimant_name" text NOT NULL,
	"claimant_email" text NOT NULL,
	"whatsapp" text NOT NULL,
	"proof" text NOT NULL,
	"status" text DEFAULT 'Menunggu Verifikasi' NOT NULL,
	"created_at" text DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "claims" ADD CONSTRAINT "claims_report_id_reports_id_fk" FOREIGN KEY ("report_id") REFERENCES "public"."reports"("id") ON DELETE no action ON UPDATE no action;
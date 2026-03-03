ALTER TABLE "audit_logs" ALTER COLUMN "table_name" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "audit_logs" ALTER COLUMN "record_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "audit_logs" ALTER COLUMN "action" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "audit_logs" ALTER COLUMN "old_data" SET DATA TYPE jsonb USING old_data::jsonb;--> statement-breakpoint
ALTER TABLE "audit_logs" ALTER COLUMN "new_data" SET DATA TYPE jsonb USING old_data::jsonb;--> statement-breakpoint
ALTER TABLE "audit_logs" ALTER COLUMN "changed_at" SET NOT NULL;
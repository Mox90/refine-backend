ALTER TABLE "audit_logs" RENAME COLUMN "changed_by" TO "performed_by";--> statement-breakpoint
ALTER TABLE "audit_logs" RENAME COLUMN "changed_at" TO "created_at";
CREATE TYPE "public"."task_kind" AS ENUM('routine', 'action');--> statement-breakpoint
CREATE TABLE "pillars" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"goal_id" uuid NOT NULL,
	"title" text NOT NULL,
	"position" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "pillars_goal_position_unique" UNIQUE("goal_id","position"),
	CONSTRAINT "pillars_position_check" CHECK ("pillars"."position" BETWEEN 0 AND 7)
);
--> statement-breakpoint
CREATE TABLE "task_pillars" (
	"task_id" uuid NOT NULL,
	"pillar_id" uuid NOT NULL,
	CONSTRAINT "task_pillars_task_id_pillar_id_pk" PRIMARY KEY("task_id","pillar_id")
);
--> statement-breakpoint
CREATE TABLE "tasks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"title" text NOT NULL,
	"kind" "task_kind" NOT NULL,
	"recurrence" integer[],
	"scheduled_for" date,
	"due_date" date,
	"completed_at" timestamp with time zone,
	"archived_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "tasks_kind_fields" CHECK (("tasks"."kind" = 'routine' AND "tasks"."recurrence" IS NOT NULL AND "tasks"."scheduled_for" IS NULL AND "tasks"."due_date" IS NULL AND "tasks"."completed_at" IS NULL)
        OR ("tasks"."kind" = 'action'  AND "tasks"."recurrence" IS NULL AND "tasks"."scheduled_for" IS NOT NULL)),
	CONSTRAINT "tasks_recurrence_valid" CHECK ("tasks"."recurrence" IS NULL OR (cardinality("tasks"."recurrence") > 0 AND "tasks"."recurrence" <@ ARRAY[1,2,3,4,5,6,7]))
);
--> statement-breakpoint
ALTER TABLE "pillars" ADD CONSTRAINT "pillars_goal_id_goals_id_fk" FOREIGN KEY ("goal_id") REFERENCES "public"."goals"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "task_pillars" ADD CONSTRAINT "task_pillars_task_id_tasks_id_fk" FOREIGN KEY ("task_id") REFERENCES "public"."tasks"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "task_pillars" ADD CONSTRAINT "task_pillars_pillar_id_pillars_id_fk" FOREIGN KEY ("pillar_id") REFERENCES "public"."pillars"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "task_pillars_pillar_idx" ON "task_pillars" USING btree ("pillar_id");--> statement-breakpoint
CREATE INDEX "tasks_user_scheduled_idx" ON "tasks" USING btree ("user_id","scheduled_for");
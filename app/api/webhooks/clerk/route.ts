import { clerkClient } from "@clerk/nextjs/server";
import { WebhookEvent } from "@clerk/nextjs/server";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { Webhook } from "svix";
import * as Sentry from "@sentry/nextjs";

const { logger } = Sentry;

import { createUser, deleteUser, updateUser } from "@/lib/actions/user.actions";

export async function POST(req: Request) {
    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SIGNING_SECRET || process.env.WEBHOOK_SECRET;

    if (!WEBHOOK_SECRET) {
        throw new Error(
            "Please add CLERK_WEBHOOK_SIGNING_SECRET from Clerk Dashboard to .env or .env.local"
        );
    }

    // Get the headers from Next.js asynchronously
    const headerPayload = await headers();
    const svix_id = headerPayload.get("svix-id");
    const svix_timestamp = headerPayload.get("svix-timestamp");
    const svix_signature = headerPayload.get("svix-signature");

    // If there are no headers, error out
    if (!svix_id || !svix_timestamp || !svix_signature) {
        return new Response("Error occured -- no svix headers", {
            status: 400,
        });
    }

    // Get the body
    const payload = await req.json();
    const body = JSON.stringify(payload);

    // Create a new Svix instance with your secret.
    const wh = new Webhook(WEBHOOK_SECRET);

    let evt: WebhookEvent;

    // Verify the payload with the headers
    try {
        evt = wh.verify(body, {
            "svix-id": svix_id,
            "svix-timestamp": svix_timestamp,
            "svix-signature": svix_signature,
        }) as WebhookEvent;
    } catch (err) {
        logger.error("Error verifying webhook:", { error: err });
        return new Response("Error occured", {
            status: 400,
        });
    }

    // Get the ID and type
    const { id } = evt.data;
    const eventType = evt.type;

    // CREATE
    if (eventType === "user.created") {
        return Sentry.startSpan(
            {
                op: "webhook.process",
                name: `Process user.created for ${id}`,
            },
            async (span) => {
                const { id, email_addresses, image_url, first_name, last_name } = evt.data;

                const user = {
                    id: id,
                    email: email_addresses[0].email_address,
                    name: first_name || last_name ? `${first_name} ${last_name}` : "User",
                    image: image_url,
                };

                const newUser = await createUser(user);

                // Set public metadata
                if (newUser) {
                    const client = await clerkClient();
                    await client.users.updateUserMetadata(id, {
                        publicMetadata: {
                            userId: newUser.id,
                        },
                    });
                }

                return NextResponse.json({ message: "OK", user: newUser });
            }
        );
    }

    // UPDATE
    if (eventType === "user.updated") {
        return Sentry.startSpan(
            {
                op: "webhook.process",
                name: `Process user.updated for ${id}`,
            },
            async (span) => {
                const { id, image_url, first_name, last_name } = evt.data;

                const user = {
                    name: first_name || last_name ? `${first_name} ${last_name}` : "User",
                    image: image_url,
                };

                const updatedUser = await updateUser(id, user);

                return NextResponse.json({ message: "OK", user: updatedUser });
            }
        );
    }

    // DELETE
    if (eventType === "user.deleted") {
        return Sentry.startSpan(
            {
                op: "webhook.process",
                name: `Process user.deleted for ${id}`,
            },
            async (span) => {
                const { id } = evt.data;

                const deletedUser = await deleteUser(id!);

                return NextResponse.json({ message: "OK", user: deletedUser });
            }
        );
    }

    logger.info(logger.fmt`Webhook handled with ID: ${id} and type: ${eventType}`);

    return new Response("", { status: 200 });
}

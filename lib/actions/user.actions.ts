import { prisma } from "../prisma";
import type { Plan } from "../../generated/prisma/client";

export type CreateUserParams = {
    id: string;
    email: string;
    name: string;
    image: string;
};

export type UpdateUserParams = {
    name: string;
    image: string;
    email?: string;
};

export async function createUser(user: CreateUserParams) {
    try {
        const newUser = await prisma.user.create({ data: user });
        return JSON.parse(JSON.stringify(newUser));
    } catch (error) {
        console.error('Error creating user:', error);
        throw new Error(typeof error === 'string' ? error : JSON.stringify(error));
    }
}

export async function updateUser(clerkId: string, user: UpdateUserParams) {
    try {
        const updatedUser = await prisma.user.update({
            where: { id: clerkId },
            data: user,
        });
        return JSON.parse(JSON.stringify(updatedUser));
    } catch (error) {
        console.error('Error updating user:', error);
        throw new Error(typeof error === 'string' ? error : JSON.stringify(error));
    }
}

export async function deleteUser(clerkId: string) {
    try {
        const deletedUser = await prisma.user.delete({
            where: { id: clerkId },
        });
        return JSON.parse(JSON.stringify(deletedUser));
    } catch (error: any) {
        if (error.code === 'P2025') {
            console.warn(`Attempted to delete non-existent user: ${clerkId}`);
            return null;
        }
        console.error('Error deleting user:', error);
        throw new Error(typeof error === 'string' ? error : JSON.stringify(error));
    }
}

export async function updateUserCredits(clerkId: string, creditFee: number) {
    try {
        const updatedUserCredits = await prisma.user.update({
            where: { id: clerkId },
            data: {
                credits: {
                    increment: creditFee,
                },
            },
        });

        return JSON.parse(JSON.stringify(updatedUserCredits));
    } catch (error) {
        console.error('Error updating user credits:', error);
        throw new Error(typeof error === 'string' ? error : JSON.stringify(error));
    }
}

export async function updateUserPlan(clerkId: string, plan: Plan, stripeCustomerId?: string) {
    try {
        const updatedUser = await prisma.user.update({
            where: { id: clerkId },
            data: {
                plan: plan,
                ...(stripeCustomerId ? { stripeCustomerId } : {})
            },
        });

        return JSON.parse(JSON.stringify(updatedUser));
    } catch (error) {
        console.error('Error updating user plan:', error);
        throw new Error(typeof error === 'string' ? error : JSON.stringify(error));
    }
}

export async function getUserCreditsAndPlan(clerkId: string) {
    try {
        const user = await prisma.user.findUnique({
            where: { id: clerkId },
            select: { credits: true, plan: true },
        });

        if (!user) throw new Error("User not found");

        return JSON.parse(JSON.stringify(user));
    } catch (error) {
        console.error('Error fetching user credits:', error);
        throw new Error(typeof error === 'string' ? error : JSON.stringify(error));
    }
}

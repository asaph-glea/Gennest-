"use server";

import { prisma } from "../prisma";

// Get all projects for a user
export async function getAllProjects(userId: string) {
    try {
        const projects = await prisma.project.findMany({
            where: { userId },
            orderBy: { createdAt: "desc" },
        });
        return JSON.parse(JSON.stringify(projects));
    } catch (error) {
        console.error("Error fetching projects:", error);
        throw new Error(typeof error === "string" ? error : JSON.stringify(error));
    }
}

// Get a single project by ID
export async function getProjectById(projectId: string) {
    try {
        const project = await prisma.project.findUnique({
            where: { id: projectId },
        });

        if (!project) throw new Error("Project not found");

        return JSON.parse(JSON.stringify(project));
    } catch (error) {
        console.error("Error fetching project:", error);
        throw new Error(typeof error === "string" ? error : JSON.stringify(error));
    }
}

// Toggle public visibility of a project
export async function toggleProjectPublic(projectId: string, isPublic: boolean) {
    try {
        const updatedProject = await prisma.project.update({
            where: { id: projectId },
            data: { isPublic },
        });
        return JSON.parse(JSON.stringify(updatedProject));
    } catch (error) {
        console.error("Error toggling project visibility:", error);
        throw new Error(typeof error === "string" ? error : JSON.stringify(error));
    }
}

// Delete a project
export async function deleteProject(projectId: string) {
    try {
        const deletedProject = await prisma.project.delete({
            where: { id: projectId },
        });
        return JSON.parse(JSON.stringify(deletedProject));
    } catch (error) {
        console.error("Error deleting project:", error);
        throw new Error(typeof error === "string" ? error : JSON.stringify(error));
    }
}

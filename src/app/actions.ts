
'use server';

import { doubtClearanceChatbot } from "@/ai/flows/doubt-clearance-chatbot";
import { ensureEnrollment, checkEnrollment } from "@/firebase/server";

export async function handleChat(history: { role: 'user' | 'assistant', content: string }[], question: string) {
  if (!question) {
    return { answer: "Please ask a question." };
  }
  
  // For simplicity, we'll use the latest question. A more advanced implementation
  // might use the full history.
  try {
    const result = await doubtClearanceChatbot({ question });
    return { answer: result.answer };
  } catch (error) {
    console.error("Chatbot Error:", error);
    return { answer: "Sorry, I'm having trouble connecting to my knowledge base. Please try again later." };
  }
}

export async function enrollCourseAction(userId: string, courseId: string) {
  if (!userId || !courseId) return { success: false, error: 'Missing user or course.' };
  return await ensureEnrollment(userId, courseId);
}

export async function isEnrolledAction(userId: string, courseId: string) {
  if (!userId || !courseId) return { enrolled: false };
  return await checkEnrollment(userId, courseId);
}

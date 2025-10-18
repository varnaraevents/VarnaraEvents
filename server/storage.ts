import { type Contact, type InsertContact, type ChatMessage, type InsertChatMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createContactSubmission(contact: InsertContact): Promise<Contact>;
  getContactSubmissions(): Promise<Contact[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatMessages(): Promise<ChatMessage[]>;
}

export class MemStorage implements IStorage {
  private contacts: Map<string, Contact>;
  private chatMessages: Map<string, ChatMessage>;

  constructor() {
    this.contacts = new Map();
    this.chatMessages = new Map();
  }

  async createContactSubmission(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      createdAt: new Date(),
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContactSubmissions(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    
    const responses = [
      "Thank you for reaching out! I'm here to help you plan your perfect event. One of our event coordinators will get back to you shortly.",
      "That's a great question! Let me connect you with our event planning team who can provide you with detailed information.",
      "We'd love to help make your event unforgettable! Our team will contact you soon to discuss your requirements.",
      "Varnara Events specializes in creating bespoke celebrations. Let me have one of our experts reach out to you with more details.",
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    const chatMessage: ChatMessage = {
      ...insertMessage,
      id,
      response: randomResponse,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, chatMessage);
    return chatMessage;
  }

  async getChatMessages(): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }
}

export const storage = new MemStorage();

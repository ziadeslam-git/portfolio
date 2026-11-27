export interface ContactMessage { name: string; email: string; message: string; company: string }
/** Mock only. Replace with the real delivery API in Phase 9. */
export async function sendContact(data: ContactMessage): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 1200));
  if (data.message.includes("#fail")) throw new Error("Mock delivery failure");
}

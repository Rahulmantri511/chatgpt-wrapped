// Types for ChatGPT conversation export
export interface ChatGPTMessage {
  id: string;
  author: {
    role: 'user' | 'assistant' | 'system' | 'tool';
    name?: string;
    metadata?: Record<string, unknown>;
  };
  create_time: number | null;
  update_time: number | null;
  content: {
    content_type: string;
    parts?: string[];
    text?: string;
  };
  status: string;
  end_turn?: boolean;
  weight: number;
  metadata: Record<string, unknown>;
  recipient: string;
}

export interface ChatGPTConversation {
  title: string;
  create_time: number;
  update_time: number;
  mapping: Record<string, {
    id: string;
    message: ChatGPTMessage | null;
    parent: string | null;
    children: string[];
  }>;
  moderation_results: unknown[];
  current_node: string;
  plugin_ids: string[] | null;
  conversation_id: string;
  conversation_template_id: string | null;
  id: string;
}

export interface ParsedMessage {
  id: string;
  role: 'user' | 'assistant' | 'system' | 'tool';
  content: string;
  timestamp: Date | null;
  wordCount: number;
}

export interface ParsedConversation {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  messages: ParsedMessage[];
  totalMessages: number;
  userMessages: number;
  assistantMessages: number;
  totalWords: number;
}

export interface WrappedData {
  conversations: ParsedConversation[];
  totalConversations: number;
  totalMessages: number;
  totalUserMessages: number;
  totalAssistantMessages: number;
  totalWords: number;
  dateRange: {
    start: Date;
    end: Date;
  };
}

/**
 * Parse ChatGPT exported conversations.json file
 */
export function parseConversations(data: ChatGPTConversation[]): WrappedData {
  const conversations: ParsedConversation[] = [];
  
  for (const conv of data) {
    const messages: ParsedMessage[] = [];
    
    // Extract messages from the mapping
    for (const nodeId in conv.mapping) {
      const node = conv.mapping[nodeId];
      if (node.message && node.message.content) {
        const content = extractContent(node.message.content);
        if (content && node.message.author.role !== 'system') {
          messages.push({
            id: node.message.id,
            role: node.message.author.role,
            content,
            timestamp: node.message.create_time 
              ? new Date(node.message.create_time * 1000) 
              : null,
            wordCount: countWords(content),
          });
        }
      }
    }
    
    // Sort messages by timestamp
    messages.sort((a, b) => {
      if (!a.timestamp || !b.timestamp) return 0;
      return a.timestamp.getTime() - b.timestamp.getTime();
    });
    
    const userMessages = messages.filter(m => m.role === 'user').length;
    const assistantMessages = messages.filter(m => m.role === 'assistant').length;
    const totalWords = messages.reduce((sum, m) => sum + m.wordCount, 0);
    
    conversations.push({
      id: conv.id || conv.conversation_id,
      title: conv.title || 'Untitled',
      createdAt: new Date(conv.create_time * 1000),
      updatedAt: new Date(conv.update_time * 1000),
      messages,
      totalMessages: messages.length,
      userMessages,
      assistantMessages,
      totalWords,
    });
  }
  
  // Sort by creation date
  conversations.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  
  const allDates = conversations.map(c => c.createdAt);
  
  return {
    conversations,
    totalConversations: conversations.length,
    totalMessages: conversations.reduce((sum, c) => sum + c.totalMessages, 0),
    totalUserMessages: conversations.reduce((sum, c) => sum + c.userMessages, 0),
    totalAssistantMessages: conversations.reduce((sum, c) => sum + c.assistantMessages, 0),
    totalWords: conversations.reduce((sum, c) => sum + c.totalWords, 0),
    dateRange: {
      start: allDates.length > 0 ? allDates[0] : new Date(),
      end: allDates.length > 0 ? allDates[allDates.length - 1] : new Date(),
    },
  };
}

function extractContent(content: ChatGPTMessage['content']): string {
  if (content.parts && content.parts.length > 0) {
    return content.parts.filter(p => typeof p === 'string').join('\n');
  }
  if (content.text) {
    return content.text;
  }
  return '';
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(w => w.length > 0).length;
}

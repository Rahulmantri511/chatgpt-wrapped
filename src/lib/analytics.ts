import { format, getHours, getDay, getMonth } from 'date-fns';
import { ParsedConversation, WrappedData } from './parser';

export interface TopicCount {
    topic: string;
    count: number;
    percentage: number;
    emoji: string;
}

export interface FieldCategory {
    name: string;
    count: number;
    percentage: number;
    color: string;
    emoji: string;
}

export interface TimeAnalytics {
    hourlyActivity: number[]; // 24 hours
    dailyActivity: number[]; // 7 days (0 = Sunday)
    monthlyActivity: number[]; // 12 months
    peakHour: number;
    peakDay: string;
    peakMonth: string;
}

export interface ConversationHighlight {
    id: string;
    title: string;
    messageCount: number;
    wordCount: number;
    date: Date;
}

export interface WordFrequency {
    word: string;
    count: number;
    size: number; // For word cloud sizing
}

export interface AnalyticsResult {
    basics: {
        totalConversations: number;
        totalMessages: number;
        totalWords: number;
        avgMessagesPerConvo: number;
        avgWordsPerMessage: number;
        daysActive: number;
    };
    topics: TopicCount[];
    fields: FieldCategory[];
    timeAnalytics: TimeAnalytics;
    longestConversations: ConversationHighlight[];
    mostActiveConversations: ConversationHighlight[];
    wordCloud: WordFrequency[];
    streaks: {
        longestStreak: number;
        currentStreak: number;
    };
    funFacts: string[];
}

// Topic keywords mapping
const TOPIC_KEYWORDS: Record<string, { keywords: string[]; emoji: string }> = {
    'Coding & Programming': {
        keywords: ['code', 'python', 'javascript', 'react', 'api', 'function', 'debug', 'error', 'programming', 'developer', 'typescript', 'css', 'html', 'backend', 'frontend', 'database', 'sql', 'git', 'github', 'algorithm', 'data structure', 'nextjs', 'nodejs'],
        emoji: '💻',
    },
    'Writing & Content': {
        keywords: ['write', 'essay', 'article', 'blog', 'content', 'story', 'creative', 'email', 'letter', 'copywriting', 'editing', 'grammar'],
        emoji: '✍️',
    },
    'Learning & Education': {
        keywords: ['learn', 'explain', 'teach', 'understand', 'study', 'course', 'tutorial', 'education', 'homework', 'assignment', 'exam'],
        emoji: '📚',
    },
    'Business & Work': {
        keywords: ['business', 'startup', 'marketing', 'sales', 'strategy', 'meeting', 'presentation', 'project', 'management', 'career', 'resume', 'interview', 'job'],
        emoji: '💼',
    },
    'Creative & Design': {
        keywords: ['design', 'creative', 'art', 'logo', 'ui', 'ux', 'color', 'layout', 'brand', 'illustration', 'graphic', 'figma'],
        emoji: '🎨',
    },
    'Data & Analytics': {
        keywords: ['data', 'analysis', 'analytics', 'statistics', 'chart', 'graph', 'metrics', 'dashboard', 'excel', 'spreadsheet', 'visualization'],
        emoji: '📊',
    },
    'AI & Machine Learning': {
        keywords: ['ai', 'machine learning', 'neural', 'model', 'training', 'gpt', 'llm', 'prompt', 'chatbot', 'automation', 'artificial intelligence'],
        emoji: '🤖',
    },
    'Personal & Life': {
        keywords: ['advice', 'help', 'personal', 'life', 'relationship', 'health', 'fitness', 'recipe', 'travel', 'hobby', 'recommendation'],
        emoji: '🌟',
    },
    'Research & Science': {
        keywords: ['research', 'science', 'study', 'experiment', 'hypothesis', 'paper', 'journal', 'academic', 'theory', 'physics', 'chemistry', 'biology'],
        emoji: '🔬',
    },
    'Brainstorming & Ideas': {
        keywords: ['idea', 'brainstorm', 'creative', 'think', 'concept', 'innovation', 'solution', 'problem solving', 'strategy'],
        emoji: '💡',
    },
};

// Stop words to filter out from word cloud
const STOP_WORDS = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with',
    'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been', 'be', 'have', 'has', 'had',
    'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must',
    'shall', 'can', 'need', 'dare', 'ought', 'used', 'it', 'its', 'this', 'that',
    'these', 'those', 'i', 'you', 'he', 'she', 'we', 'they', 'what', 'which', 'who',
    'whom', 'whose', 'where', 'when', 'why', 'how', 'all', 'each', 'every', 'both',
    'few', 'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own',
    'same', 'so', 'than', 'too', 'very', 'just', 'also', 'now', 'here', 'there', 'then',
    'once', 'if', 'about', 'into', 'through', 'during', 'before', 'after', 'above',
    'below', 'between', 'under', 'again', 'further', 'then', 'once', 'me', 'my', 'your',
    'his', 'her', 'our', 'their', 'him', 'them', 'us', 'like', 'get', 'got', 'make',
    'made', 'going', 'want', 'using', 'use', 'used', 'one', 'two', 'first', 'new',
    'way', 'well', 'know', 'see', 'look', 'come', 'think', 'back', 'after', 'work',
    'year', 'day', 'time', 'good', 'over', 'take', 'because', 'being', 'still', 'even',
    'many', 'any', 'something', 'thing', 'things', 'dont', "don't", 'im', "i'm", 'ive',
    "i've", 'cant', "can't", 'wont', "won't", 'etc', 'please', 'thank', 'thanks', 'hi',
    'hello', 'yes', 'no', 'okay', 'ok'
]);

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function analyzeData(data: WrappedData): AnalyticsResult {
    const { conversations } = data;

    // Basic stats
    const totalConversations = conversations.length;
    const totalMessages = conversations.reduce((sum, c) => sum + c.totalMessages, 0);
    const totalWords = conversations.reduce((sum, c) => sum + c.totalWords, 0);
    const avgMessagesPerConvo = totalConversations > 0 ? Math.round(totalMessages / totalConversations) : 0;
    const avgWordsPerMessage = totalMessages > 0 ? Math.round(totalWords / totalMessages) : 0;

    // Days active
    const uniqueDays = new Set(conversations.map(c => format(c.createdAt, 'yyyy-MM-dd')));
    const daysActive = uniqueDays.size;

    // Topic analysis
    const topics = analyzeTopics(conversations);

    // Field categorization
    const fields = categorizeFields(conversations);

    // Time analytics
    const timeAnalytics = analyzeTime(conversations);

    // Longest conversations
    const longestConversations = [...conversations]
        .sort((a, b) => b.totalMessages - a.totalMessages)
        .slice(0, 5)
        .map(c => ({
            id: c.id,
            title: c.title,
            messageCount: c.totalMessages,
            wordCount: c.totalWords,
            date: c.createdAt,
        }));

    // Most active conversations by words
    const mostActiveConversations = [...conversations]
        .sort((a, b) => b.totalWords - a.totalWords)
        .slice(0, 5)
        .map(c => ({
            id: c.id,
            title: c.title,
            messageCount: c.totalMessages,
            wordCount: c.totalWords,
            date: c.createdAt,
        }));

    // Word cloud
    const wordCloud = generateWordCloud(conversations);

    // Streaks
    const streaks = calculateStreaks(conversations);

    // Fun facts
    const funFacts = generateFunFacts({
        totalConversations,
        totalMessages,
        totalWords,
        daysActive,
        topics,
        timeAnalytics,
        longestConversations,
    });

    return {
        basics: {
            totalConversations,
            totalMessages,
            totalWords,
            avgMessagesPerConvo,
            avgWordsPerMessage,
            daysActive,
        },
        topics,
        fields,
        timeAnalytics,
        longestConversations,
        mostActiveConversations,
        wordCloud,
        streaks,
        funFacts,
    };
}

function analyzeTopics(conversations: ParsedConversation[]): TopicCount[] {
    const topicCounts: Record<string, number> = {};

    for (const conv of conversations) {
        const text = (conv.title + ' ' + conv.messages.map(m => m.content).join(' ')).toLowerCase();

        for (const [topic, { keywords }] of Object.entries(TOPIC_KEYWORDS)) {
            for (const keyword of keywords) {
                if (text.includes(keyword.toLowerCase())) {
                    topicCounts[topic] = (topicCounts[topic] || 0) + 1;
                    break; // Count each conversation once per topic
                }
            }
        }
    }

    const total = Object.values(topicCounts).reduce((a, b) => a + b, 0);

    return Object.entries(topicCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([topic, count]) => ({
            topic,
            count,
            percentage: total > 0 ? Math.round((count / total) * 100) : 0,
            emoji: TOPIC_KEYWORDS[topic]?.emoji || '📌',
        }));
}

function categorizeFields(conversations: ParsedConversation[]): FieldCategory[] {
    const categories: Record<string, { count: number; color: string; emoji: string }> = {
        'Tech & Code': { count: 0, color: '#8B5CF6', emoji: '💻' },
        'Creative': { count: 0, color: '#EC4899', emoji: '🎨' },
        'Learning': { count: 0, color: '#10B981', emoji: '📚' },
        'Business': { count: 0, color: '#F59E0B', emoji: '💼' },
        'Personal': { count: 0, color: '#3B82F6', emoji: '🌟' },
        'Other': { count: 0, color: '#6B7280', emoji: '📝' },
    };

    const techKeywords = ['code', 'programming', 'api', 'debug', 'developer', 'software', 'app', 'website', 'database', 'server'];
    const creativeKeywords = ['design', 'art', 'creative', 'story', 'write', 'content', 'image', 'video', 'music'];
    const learningKeywords = ['learn', 'explain', 'how', 'what', 'why', 'understand', 'tutorial', 'course', 'study'];
    const businessKeywords = ['business', 'marketing', 'sales', 'strategy', 'startup', 'career', 'job', 'work', 'project'];
    const personalKeywords = ['advice', 'help', 'personal', 'life', 'health', 'travel', 'recipe', 'recommendation'];

    for (const conv of conversations) {
        const text = (conv.title + ' ' + conv.messages.slice(0, 3).map(m => m.content).join(' ')).toLowerCase();

        if (techKeywords.some(k => text.includes(k))) {
            categories['Tech & Code'].count++;
        } else if (creativeKeywords.some(k => text.includes(k))) {
            categories['Creative'].count++;
        } else if (learningKeywords.some(k => text.includes(k))) {
            categories['Learning'].count++;
        } else if (businessKeywords.some(k => text.includes(k))) {
            categories['Business'].count++;
        } else if (personalKeywords.some(k => text.includes(k))) {
            categories['Personal'].count++;
        } else {
            categories['Other'].count++;
        }
    }

    const total = conversations.length;

    return Object.entries(categories)
        .filter(([, data]) => data.count > 0)
        .sort((a, b) => b[1].count - a[1].count)
        .map(([name, data]) => ({
            name,
            count: data.count,
            percentage: total > 0 ? Math.round((data.count / total) * 100) : 0,
            color: data.color,
            emoji: data.emoji,
        }));
}

function analyzeTime(conversations: ParsedConversation[]): TimeAnalytics {
    const hourlyActivity = new Array(24).fill(0);
    const dailyActivity = new Array(7).fill(0);
    const monthlyActivity = new Array(12).fill(0);

    for (const conv of conversations) {
        const date = conv.createdAt;
        hourlyActivity[getHours(date)]++;
        dailyActivity[getDay(date)]++;
        monthlyActivity[getMonth(date)]++;
    }

    const peakHour = hourlyActivity.indexOf(Math.max(...hourlyActivity));
    const peakDayIndex = dailyActivity.indexOf(Math.max(...dailyActivity));
    const peakMonthIndex = monthlyActivity.indexOf(Math.max(...monthlyActivity));

    return {
        hourlyActivity,
        dailyActivity,
        monthlyActivity,
        peakHour,
        peakDay: DAYS[peakDayIndex],
        peakMonth: MONTHS[peakMonthIndex],
    };
}

function generateWordCloud(conversations: ParsedConversation[]): WordFrequency[] {
    const wordCounts: Record<string, number> = {};

    for (const conv of conversations) {
        // Focus on user messages for word cloud
        const userMessages = conv.messages.filter(m => m.role === 'user');
        const text = userMessages.map(m => m.content).join(' ').toLowerCase();

        const words = text.split(/\s+/)
            .map(w => w.replace(/[^a-zA-Z]/g, ''))
            .filter(w => w.length > 3 && !STOP_WORDS.has(w));

        for (const word of words) {
            wordCounts[word] = (wordCounts[word] || 0) + 1;
        }
    }

    const sorted = Object.entries(wordCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 50);

    const maxCount = sorted[0]?.[1] || 1;

    return sorted.map(([word, count]) => ({
        word,
        count,
        size: Math.max(12, Math.round((count / maxCount) * 48)),
    }));
}

function calculateStreaks(conversations: ParsedConversation[]): { longestStreak: number; currentStreak: number } {
    if (conversations.length === 0) return { longestStreak: 0, currentStreak: 0 };

    const dates = [...new Set(conversations.map(c => format(c.createdAt, 'yyyy-MM-dd')))].sort();

    let longestStreak = 1;
    let currentStreak = 1;
    let tempStreak = 1;

    for (let i = 1; i < dates.length; i++) {
        const prevDate = new Date(dates[i - 1]);
        const currDate = new Date(dates[i]);
        const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            tempStreak++;
            longestStreak = Math.max(longestStreak, tempStreak);
        } else {
            tempStreak = 1;
        }
    }

    // Check if the last date is today or yesterday for current streak
    const today = format(new Date(), 'yyyy-MM-dd');
    const yesterday = format(new Date(Date.now() - 86400000), 'yyyy-MM-dd');

    if (dates[dates.length - 1] === today || dates[dates.length - 1] === yesterday) {
        currentStreak = tempStreak;
    } else {
        currentStreak = 0;
    }

    return { longestStreak, currentStreak };
}

function generateFunFacts(data: {
    totalConversations: number;
    totalMessages: number;
    totalWords: number;
    daysActive: number;
    topics: TopicCount[];
    timeAnalytics: TimeAnalytics;
    longestConversations: ConversationHighlight[];
}): string[] {
    const facts: string[] = [];

    // Words facts
    const booksEquivalent = Math.round(data.totalWords / 50000);
    if (booksEquivalent > 0) {
        facts.push(`📖 You wrote the equivalent of ${booksEquivalent} novel${booksEquivalent > 1 ? 's' : ''}!`);
    }

    // Time facts
    const hourEmoji = data.timeAnalytics.peakHour < 6 ? '🌙' :
        data.timeAnalytics.peakHour < 12 ? '🌅' :
            data.timeAnalytics.peakHour < 18 ? '☀️' : '🌆';
    facts.push(`${hourEmoji} You're most active at ${data.timeAnalytics.peakHour}:00`);

    // Day fact
    facts.push(`📅 ${data.timeAnalytics.peakDay}s are your power days!`);

    // Top topic
    if (data.topics.length > 0) {
        facts.push(`${data.topics[0].emoji} ${data.topics[0].topic} is your #1 interest`);
    }

    // Consistency
    if (data.daysActive > 30) {
        facts.push(`🔥 You chatted on ${data.daysActive} different days!`);
    }

    // Conversations per day average
    const avgPerDay = (data.totalConversations / Math.max(data.daysActive, 1)).toFixed(1);
    facts.push(`💬 Average of ${avgPerDay} conversations per active day`);

    return facts.slice(0, 5);
}

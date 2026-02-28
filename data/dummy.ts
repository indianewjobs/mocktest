export type Role = 'student' | 'admin';

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
}

export interface Option {
    id: string;
    text: string;
}

export interface Question {
    id: string;
    text: string;
    options: Option[];
    correctOptionId: string;
}

export interface MockTest {
    id: string;
    title: string;
    description: string;
    durationMinutes: number;
    totalQuestions: number;
    questions: Question[];
}

export interface AttemptRecord {
    id: string;
    testId: string;
    testTitle: string;
    userId: string;
    date: string;
    score: number;
    totalQuestions: number;
    attempted: number;
    correctAnswers: number;
    wrongAnswers: number;
    percentage: number;
}

export const dummyUsers: User[] = [
    { id: '1', name: 'Student One', email: 'student@example.com', role: 'student' },
    { id: '2', name: 'Admin User', email: 'admin@example.com', role: 'admin' },
];

export const dummyQuestions: Question[] = [
    {
        id: 'q1',
        text: 'What is the capital of India?',
        options: [
            { id: 'o1', text: 'Mumbai' },
            { id: 'o2', text: 'New Delhi' },
            { id: 'o3', text: 'Kolkata' },
            { id: 'o4', text: 'Chennai' },
        ],
        correctOptionId: 'o2',
    },
    {
        id: 'q2',
        text: 'Who is known as the Father of the Nation in India?',
        options: [
            { id: 'o1', text: 'Jawaharlal Nehru' },
            { id: 'o2', text: 'Sardar Vallabhbhai Patel' },
            { id: 'o3', text: 'Mahatma Gandhi' },
            { id: 'o4', text: 'Subhas Chandra Bose' },
        ],
        correctOptionId: 'o3',
    },
    {
        id: 'q3',
        text: 'Which is the longest river in India?',
        options: [
            { id: 'o1', text: 'Ganga' },
            { id: 'o2', text: 'Yamuna' },
            { id: 'o3', text: 'Godavari' },
            { id: 'o4', text: 'Brahmaputra' },
        ],
        correctOptionId: 'o1',
    },
];

export const dummyTests: MockTest[] = [
    {
        id: 't1',
        title: 'SSC CGL Tier 1 Full Mock Test',
        description: 'A comprehensive mock test based on the latest exam pattern for SSC CGL Tier 1.',
        durationMinutes: 60,
        totalQuestions: 3,
        questions: dummyQuestions,
    },
    {
        id: 't2',
        title: 'IBPS PO Prelims Free Mock',
        description: 'Practice for your banking exams with this high-quality mock.',
        durationMinutes: 60,
        totalQuestions: 0,
        questions: [],
    },
    {
        id: 't3',
        title: 'UPSC CSE Prelims GS Paper 1',
        description: 'Test your general studies preparation with UPSC-level questions.',
        durationMinutes: 120,
        totalQuestions: 0,
        questions: [],
    },
];

export const dummyAttempts: AttemptRecord[] = [
    {
        id: 'a1',
        testId: 't1',
        testTitle: 'SSC CGL Tier 1 Full Mock Test',
        userId: '1',
        date: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        score: 2,
        totalQuestions: 3,
        attempted: 3,
        correctAnswers: 2,
        wrongAnswers: 1,
        percentage: 66.67,
    }
];

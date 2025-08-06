import type { Complaint } from './types';

export const mockComplaints: Complaint[] = [
  {
    id: 'COMP-001',
    title: 'Leaky Faucet in Room 201',
    description:
      'The faucet in the bathroom of room 201 has been dripping constantly for the past three days. It\'s wasting water and the noise is making it difficult to sleep. I have tried tightening it myself, but it seems to require a proper repair. Please send maintenance to fix it as soon as possible.',
    category: 'Hostel',
    status: 'Pending',
    student: { name: 'Alice Johnson', avatarUrl: 'https://placehold.co/32x32.png' },
    createdAt: '2024-07-28T10:00:00Z',
    attachments: [],
  },
  {
    id: 'COMP-002',
    title: 'Incorrect Grade for CS101 Midterm',
    description:
      'I believe my grade for the CS101 midterm exam has been calculated incorrectly. I reviewed the grading rubric and my answers, and I should have received a higher score on question 5. I have attached a scan of my exam paper and my reasoning for the correction.',
    category: 'Academics',
    status: 'In Progress',
    student: { name: 'Bob Williams', avatarUrl: 'https://placehold.co/32x32.png' },
    assignee: { name: 'Prof. Smith', avatarUrl: 'https://placehold.co/32x32.png' },
    createdAt: '2024-07-27T14:30:00Z',
    attachments: [{ name: 'midterm_scan.pdf', url: '#' }],
    response: 'Thank you for bringing this to our attention. Professor Smith is currently reviewing your exam and will provide an update within 48 hours.'
  },
  {
    id: 'COMP-003',
    title: 'Bus to Downtown is always late',
    description:
      'The 8:00 AM shuttle bus to the downtown campus has been consistently late by 15-20 minutes every day this week. This is causing students to be late for their morning classes. Can the transport department please look into this and ensure the bus runs on schedule?',
    category: 'Transport',
    status: 'Resolved',
    student: { name: 'Charlie Brown', avatarUrl: 'https://placehold.co/32x32.png' },
    assignee: { name: 'Transport Dept.', avatarUrl: 'https://placehold.co/32x32.png' },
    createdAt: '2024-07-25T09:00:00Z',
    attachments: [],
    response: 'We have spoken with the transport provider and have implemented a new tracking system to ensure punctuality. The issue should now be resolved.'
  },
  {
    id: 'COMP-004',
    title: 'Wi-Fi not working in library',
    description: 'The Wi-Fi connection in the main library has been unstable for the past two days, especially on the third floor. It keeps disconnecting, which is very disruptive for students trying to study or attend online classes.',
    category: 'Hostel',
    status: 'In Progress',
    student: { name: 'Diana Prince', avatarUrl: 'https://placehold.co/32x32.png' },
    assignee: { name: 'IT Support', avatarUrl: 'https://placehold.co/32x32.png' },
    createdAt: '2024-07-28T11:00:00Z',
    attachments: [],
  },
  {
    id: 'COMP-005',
    title: 'Request for new course material',
    description: 'The recommended textbook for the advanced physics course (PHY303) is outdated. I would like to request that the department consider updating the course material to a more modern and relevant textbook. I have some suggestions if needed.',
    category: 'Academics',
    status: 'Pending',
    student: { name: 'Eve Adams', avatarUrl: 'https://placehold.co/32x32.png' },
    createdAt: '2024-07-28T12:00:00Z',
    attachments: [{name: 'book_suggestions.docx', url: '#'}],
  },
];

export const mockStaff = [
    { id: 'staff-1', name: 'Admin Staff 1', avatarUrl: 'https://placehold.co/32x32.png' },
    { id: 'staff-2', name: 'Prof. Smith', avatarUrl: 'https://placehold.co/32x32.png' },
    { id: 'staff-3', name: 'IT Support', avatarUrl: 'https://placehold.co/32x32.png' },
    { id: 'staff-4', name: 'Transport Dept.', avatarUrl: 'https://placehold.co/32x32.png' },
];

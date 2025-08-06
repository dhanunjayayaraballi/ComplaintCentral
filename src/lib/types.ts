export type Complaint = {
  id: string;
  title: string;
  description: string;
  summary?: string;
  category: 'Academics' | 'Hostel' | 'Transport' | 'Other';
  status: 'Pending' | 'In Progress' | 'Resolved';
  student: {
    name: string;
    avatarUrl: string;
  };
  assignee?: {
    name: string;
    avatarUrl: string;
  };
  createdAt: string;
  attachments: {
    name: string;
    url: string;
  }[];
  response?: string;
};

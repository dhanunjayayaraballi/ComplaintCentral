import { config } from 'dotenv';
config();

import '@/ai/flows/categorize-complaint.ts';
import '@/ai/flows/summarize-complaint.ts';
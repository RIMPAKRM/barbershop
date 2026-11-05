import mastersJson from './masters.json';
import servicesJson from './services.json';
import { Master } from '@/types';
import { Service } from '@/types';

export const masters: Master[] = mastersJson as Master[];
export const services: Service[] = servicesJson as Service[];

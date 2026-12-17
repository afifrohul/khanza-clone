export type * from './auth';
export type * from './navigation';
export type * from './ui';

export type Locale = 'id' | 'en';
export interface SharedData {
    // Properti yang sudah ada sebelumnya
    locale: Locale;
    [key: string]: unknown;
}
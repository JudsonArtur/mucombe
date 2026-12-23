export interface HealthResponse {
  application: string;
  status: 'online' | 'offline';
}
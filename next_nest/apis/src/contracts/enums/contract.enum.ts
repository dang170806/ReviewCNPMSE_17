// UPCOMING, ACTIVE, EXPIRED tính khi đọc theo startDate/endDate; ENDED khi đã có endedOn
export enum ContractStatus {
  UPCOMING = 'UPCOMING',
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  ENDED = 'ENDED',
}

export enum MeterType {
  ELECTRICITY = 'ELECTRICITY',
  WATER = 'WATER',
}

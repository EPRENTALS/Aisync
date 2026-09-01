export interface ChairRentalOption {
  id: string;
  name: string;
  pricePerUnit: number;
  description: string;
  image: string;
}

export interface TableRentalOption {
  id: string;
  name: string;
  pricePerUnit: number;
  description: string;
  image: string;
}

export interface TentRentalOption {
  id: string;
  name: string;
  pricePerUnit: number;
  description: string;
  image: string;
}

export interface DecorRentalOption {
  id: string;
  name: string;
  pricePerUnit: number;
  description: string;
  image: string;
}

export interface OntarioRegion {
  id: string;
  name: string;
  permitLeadTimeDays: number;
  avgPermitFee: number;
  municipalNotes: string;
}

export interface QuoteEstimate {
  chairId: string;
  chairCount: number;
  tableId: string;
  tableCount: number;
  tentId: string;
  tentCount: number;
  decorIds?: string[];
  layoutStyle: string;
  hasSetupAndTearDown: boolean;
  hasPermitProcess: boolean;
  hasFullLogistics: boolean;
  startTime?: string;
  endTime?: string;
  regionId: string;
  subtotalChairs: number;
  subtotalTables: number;
  subtotalTents: number;
  setupFee: number;
  permitFee: number;
  logisticsFee: number;
  totalEstimate: number;
}

export type InquiryStatus = 'pending' | 'approved' | 'quote_sent' | 'completed' | 'cancelled';

export interface BookingInquiry {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventDate: string;
  startTime?: string;
  endTime?: string;
  eventLocation: string;
  regionId: string;
  chairId: string;
  chairCount: number;
  tableId: string;
  tableCount: number;
  tentId: string;
  tentCount: number;
  decorIds?: string[];
  decorNames?: string[];
  layoutStyle: string;
  hasSetupAndTearDown: boolean;
  hasPermitProcess: boolean;
  hasFullLogistics: boolean;
  estimatedTotal: number;
  specialInstructions?: string;
  status: InquiryStatus;
  createdAt: string;
  adminNotes?: string;
}

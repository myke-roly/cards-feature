import { DebitCardStatus } from '../../constants/debitCardTypes';

export interface DebitCardStatusInfo {
  status: DebitCardStatus;
  label: string;
  color: string;
  isActive: boolean;
  canTransact: boolean;
}

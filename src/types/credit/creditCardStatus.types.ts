import { CreditCardStatus } from '../../constants/creditCardTypes';

export interface CreditCardStatusInfo {
  status: CreditCardStatus;
  label: string;
  color: string;
  isEnabled: boolean;
  canTransact: boolean;
  showSensitiveData: boolean;
}

import { AdditionalCardStatus } from '../../constants/additionalCardTypes';

export interface AdditionalCardStatusInfo {
  status: AdditionalCardStatus;
  label: string;
  color: string;
  isActive: boolean;
  canTransact: boolean;
  showSensitiveData: boolean;
}

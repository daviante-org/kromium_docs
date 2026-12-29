import { ApiParameter } from './ApiParameter';

export interface ApiMethodItem {
  name: string;
  signature: string;
  description: string;
  returns?: string;
  returnType?: string;
  isSuspend?: boolean;
  isCompanion?: boolean;
  throws?: string[];
  parameters?: ApiParameter[];
}

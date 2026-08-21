import { StackProps } from '@mui/material';

export interface CopyableProps extends StackProps {
  copyText: string;
  displayText: string;
  isLink?: boolean;
}

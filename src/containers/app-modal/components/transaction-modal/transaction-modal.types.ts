import { ReactElement } from 'react';
import { TransactionModals } from 'types';

export type TransactionModalDataValues = {
  title1: string;
  title2?: string;
  icon: ReactElement;
  body1?: string;
  body2?: string | ReactElement;
  isCopyable?: boolean;
  buttonText?: string;
};

export type TransactionModalData = {
  [key in TransactionModals]: TransactionModalDataValues;
};

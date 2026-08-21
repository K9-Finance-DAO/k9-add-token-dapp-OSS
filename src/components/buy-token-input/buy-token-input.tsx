import { Box, InputAdornment, MenuProps, Stack, TextField, TextFieldProps, Typography } from '@mui/material';
import { formatCurrency } from 'lib';

import { CurrencySelect, SelectProps, TokenInfo, UserBalance } from './components';

type BalanceProps = {
  balanceRawValue: string;
} & TokenInfo;

interface InputWithSelectProps {
  inputProps: TextFieldProps;
  selectProps: MenuProps & SelectProps;
  priceInUsd: string;
  balanceProps: BalanceProps;
  onMaxClick: () => void;
}

export const BuyTokenInput = ({
  inputProps,
  selectProps,
  onMaxClick,
  balanceProps,
  priceInUsd,
}: InputWithSelectProps) => {
  return (
    <TextField
      variant="filled"
      fullWidth
      placeholder={'0.00' || inputProps.placeholder}
      {...inputProps}
      sx={{
        height: 79,
        ...inputProps?.sx,
      }}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end" sx={{ ml: 1 }}>
            <CurrencySelect {...selectProps} />
          </InputAdornment>
        ),
        startAdornment: (
          <>
            <Box
              component="img"
              src={selectProps.currentOption.imgSrc}
              alt={selectProps.currentOption.name}
              width={24}
              height={24}
              mr={1}
            />

            <InputAdornment position="end" sx={{ width: '100%', mt: 1, ml: 0, height: 'auto', order: 3 }}>
              <Stack spacing={1} direction="row" alignItems="center" justifyContent="space-between" width="100%">
                <Typography variant="caption" className="gray truncate">
                  {formatCurrency(priceInUsd)}
                </Typography>

                <UserBalance onMaxClick={onMaxClick} {...balanceProps} />
              </Stack>
            </InputAdornment>
          </>
        ),
      }}
    />
  );
};

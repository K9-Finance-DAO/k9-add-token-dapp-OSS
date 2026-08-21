import { Stack, Typography } from '@mui/material';
import { PaperBox } from 'styles';
import { AddTokenButton } from './add-token-button';

export const AddTokensList = () => {
  return (
    <>
      <PaperBox paddingPx={12} direction="row" alignItems="center" justifyContent="center" sx={{ aspectRatio: '2.75' }}>
        <Stack spacing={2} direction="column" alignItems="center" justifyContent="center">
          <Typography
            variant="h2"
            mx="auto"
            width="fit-content"
            textAlign="center"
            className="gradient secondary"
            mb={3}
          >
            Sepolia Tokens
          </Typography>
          <AddTokenButton token="BONE" chainType="Sepolia" />
          <AddTokenButton token="knBONE" chainType="Sepolia" />
        </Stack>
      </PaperBox>
      <PaperBox paddingPx={12} direction="row" alignItems="center" justifyContent="center" sx={{ aspectRatio: '2.75' }}>
        <Stack spacing={2} direction="column" alignItems="center" justifyContent="center">
          <Typography
            variant="h2"
            mx="auto"
            width="fit-content"
            textAlign="center"
            className="gradient secondary"
            mb={3}
          >
            Puppynet Tokens
          </Typography>
          <Stack spacing={2} direction="row" alignItems="center" justifyContent="center">
            <AddTokenButton token="KNINE" chainType="Puppynet" />
            <AddTokenButton token="esKNINE" chainType="Puppynet" />
          </Stack>
          <Stack spacing={2} direction="row" alignItems="center" justifyContent="center">
            <AddTokenButton token="knBONE" chainType="Puppynet" />
            <AddTokenButton token="WBONE" chainType="Puppynet" />
          </Stack>
          <hr />
          <AddTokenButton token="BONUS" chainType="Puppynet" />
        </Stack>
      </PaperBox>
    </>
  );
};

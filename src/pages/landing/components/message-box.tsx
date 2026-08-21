import { IconButton, Skeleton, Stack, Typography, styled } from '@mui/material';
import { Icon } from 'components';
import { BORDER_RADIUS_L, COLOR_ACCENT, COLOR_BLUE_DUSK, COLOR_GRAY_DARK, FontFamilies, FontWeights, PaperBox } from 'styles';

export const FormBox = styled(Stack)(({ theme }) => ({
  maxWidth: 506,
  width: '100%',
  padding: theme.spacing(1.5),
  border: `2px solid ${COLOR_BLUE_DUSK}`,
  borderRadius: BORDER_RADIUS_L,
  marginTop: theme.spacing(2),
}));

interface MessageBoxProps {
  message?: string;
  title?: string;
}

export const MessageBox = ({ message, title }: MessageBoxProps) => {
  return (
    <FormBox mx="auto" spacing={0.75}>
      <PaperBox paddingPx={12}>
        {/* <PaperBox sx={{ aspectRatio: '1.55', height: '100%' }}> */}
        {/* <Skeleton variant="rounded" height="100%" sx={{ minHeight: 62 }} /> */}

        {title && (
          <Stack direction="row" width="100%" spacing={0.75} justifyContent="center">
            <IconButton>
              <Icon.Info sx={{ color: COLOR_ACCENT }} />
            </IconButton>

            <Typography
              variant="h3"
              mx="auto"
              width="fit-content"
              textAlign="center"
              className="gradient secondary"
              // mb={1}
            >
              {title}
            </Typography>
          </Stack>
        )}

        {message && (
          <Typography
            my={2}
            variant="body2"
            fontFamily={FontFamilies.tertiary}
            textAlign="center"
            // color={COLOR_GRAY_DARK}
          >
            {message}
          </Typography>
        )}
      </PaperBox>
    </FormBox>
  );
};

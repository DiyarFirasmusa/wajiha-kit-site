import { useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { FallbackBoard } from '@/features/fallback/fallback-board';
import { buttonPrimary } from '@/shared/components/button-styles';

/** Shown with HTTP 500 when a route throws, on the 404 page's board. It never prints the error, a stack or a message. */
export function DefaultCatchBoundary({ reset }: ErrorComponentProps) {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <FallbackBoard
      code="500"
      label={t('error.errorLabel')}
      role="alert"
      note={
        <>
          <p>{t('error.errorText')}</p>
          <button
            type="button"
            className={buttonPrimary}
            onClick={() => {
              reset();
              void router.invalidate();
            }}
          >
            {t('error.retry')}
          </button>
        </>
      }
    >
      <h1 className="text-text text-4xl font-semibold">{t('error.errorHeading')}</h1>
    </FallbackBoard>
  );
}

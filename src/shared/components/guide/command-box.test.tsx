import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { getFixedT } from '@/shared/lib/i18n/create-i18n';
import { renderWithI18n } from '@/test/render';
import { CommandBox } from './command-box';

const t = getFixedT('en');

describe('CommandBox', () => {
  it('copies the command and says so, in a button that keeps its name', async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    renderWithI18n(<CommandBox command="/wajiha-kit:review" />);
    const button = screen.getByRole('button', {
      name: `${t('guideUi.copy')}: /wajiha-kit:review`,
    });
    await user.click(button);
    expect(writeText).toHaveBeenCalledWith('/wajiha-kit:review');
    expect(button).toHaveTextContent(t('guideUi.copied'));
    expect(screen.getByRole('status')).toHaveTextContent(t('guideUi.copied'));
  });

  it('selects the command when the clipboard is refused', async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('refused'));
    renderWithI18n(<CommandBox command="npm run check" />);
    await user.click(screen.getByRole('button'));
    expect(screen.getByRole('status')).toHaveTextContent(t('guideUi.copyFailed'));
    expect(window.getSelection()?.toString()).toBe('npm run check');
  });

  it('keeps a message line by line, with the command lines left to right', () => {
    renderWithI18n(<CommandBox message command={'Install the kit:\nclaude plugin install x'} />);
    expect(screen.getByText('claude plugin install x')).toHaveAttribute('dir', 'ltr');
    expect(screen.getByText('Install the kit:')).not.toHaveAttribute('dir');
  });
});

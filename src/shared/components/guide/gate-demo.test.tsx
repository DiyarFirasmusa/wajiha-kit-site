import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { listChecks } from '@/content/guide';
import { renderWithI18n } from '@/test/render';
import { GateDemo } from './gate-demo';

describe('GateDemo', () => {
  it('waits for a command, then shows the real answer of the guard for the one picked', async () => {
    const user = userEvent.setup();
    const { verdicts, gateWords } = await listChecks('en');
    renderWithI18n(<GateDemo verdicts={verdicts} words={gateWords} />);
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent(gateWords.waiting);

    const blocked = verdicts.find((verdict) => verdict.denied);
    const allowed = verdicts.find((verdict) => !verdict.denied);
    if (blocked === undefined || allowed === undefined) {
      throw new Error('The demo needs a blocked and an allowed command.');
    }
    const button = screen.getByRole('button', { name: blocked.command });
    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(status).toHaveTextContent(gateWords.denied);
    expect(status).toHaveTextContent(blocked.reason);

    await user.click(screen.getByRole('button', { name: allowed.command }));
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(status).toHaveTextContent(gateWords.allowed);
    expect(status).toHaveTextContent(allowed.note);
  });
});

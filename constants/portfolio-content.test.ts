import { describe, expect, it } from 'vitest';

import { PROFESSIONAL_EXPERIENCES } from './professional-experience';
import { TOOL_GROUPS, TOOLS } from './tools';

describe('portfolio content', () => {
  it('assigns every tool to a rendered group', () => {
    const categories = new Set(TOOL_GROUPS.map(({ category }) => category));

    expect(TOOLS.length).toBeGreaterThan(0);
    expect(TOOLS.every((tool) => categories.has(tool.category))).toBe(true);
  });

  it('keeps the current Sys House experience highlighted', () => {
    expect(PROFESSIONAL_EXPERIENCES[0]).toMatchObject({
      company: 'Sys House',
      title: 'Engenheiro de Software',
      current: true,
    });
  });

  it('includes the newly reported tools', () => {
    expect(TOOLS.map(({ title }) => title)).toEqual(
      expect.arrayContaining([
        'Codex (ChatGPT)',
        'Claude',
        'Antigravity',
        'SQL Server',
      ]),
    );
  });
});

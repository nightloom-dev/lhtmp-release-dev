import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

test('has owners', () => expect(readFileSync('OWNERS', 'utf8')).toContain('#'));

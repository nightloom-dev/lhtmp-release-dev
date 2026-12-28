import { expect, test } from 'vitest';
import { add, sub } from '../../src/modules/api/index';

test('add', () => expect(add(1, 2)).toBe(3));

test('sub', () => expect(sub(3, 2)).toBe(1));

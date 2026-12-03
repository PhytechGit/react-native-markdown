import { StyleSheet } from 'react-native';

import type { CodeTheme, CodeTokenStyles } from '@/renderer/typescript/codeTheme.types';

export const buildCodeTokenStyles = (codeTheme: CodeTheme): CodeTokenStyles =>
  StyleSheet.create<CodeTokenStyles>({ ...codeTheme.tokens });

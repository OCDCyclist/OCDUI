export const splitCommaSeparatedString = (input: string | null | undefined) => {
    if (typeof input !== 'string') {
      return [];
    }

    return input
      .split(',')
      .map(item => item.trim())
      .filter(item => item !== '');
  }
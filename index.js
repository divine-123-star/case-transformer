class CaseTransformer {
  static toCamelCase(str) {
    return str
      .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
        return index === 0 ? word.toLowerCase() : word.toUpperCase();
      })
      .replace(/\s+/g, '')
      .replace(/[^a-zA-Z0-9]/g, '');
  }

  static toKebabCase(str) {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2')
      .replace(/[\s_]+/g, '-')
      .replace(/[^a-zA-Z0-9-]/g, '')
      .toLowerCase();
  }

  static toSnakeCase(str) {
    return str
      .replace(/([a-z])([A-Z])/g, '$1_$2')
      .replace(/[\s-]+/g, '_')
      .replace(/[^a-zA-Z0-9_]/g, '')
      .toLowerCase();
  }

  static convert(str, targetCase) {
    const converters = {
      'camel': this.toCamelCase,
      'kebab': this.toKebabCase,
      'snake': this.toSnakeCase
    };

    const converter = converters[targetCase.toLowerCase()];
    if (!converter) {
      throw new Error(`Unsupported case format: ${targetCase}`);
    }

    return converter.call(this, str);
  }
}

module.exports = CaseTransformer;
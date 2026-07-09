export function useTextConverter() {
    const convertText = (inputText, caseType) => {
        let result;

        switch (caseType) {
            case 'uppercase':
                result = inputText.toUpperCase();
                break;
            case 'lowercase':
                result = inputText.toLowerCase();
                break;
            case 'sentencecase':
                result = inputText
                    .toLowerCase()
                    .replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
                break;
            case 'titlecase':
                result = inputText
                    .toLowerCase()
                    .replace(/\b\w/g, (c) => c.toUpperCase());
                break;
            case 'capitalizedcase':
                result = inputText
                    .toLowerCase()
                    .split(' ')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ');
                break;
            case 'togglecase': {
                let toggleFlag = true;
                result = inputText
                    .split('')
                    .map((char) => {
                        if (/\w/.test(char)) {
                            const toggledChar = toggleFlag ? char.toUpperCase() : char.toLowerCase();
                            toggleFlag = !toggleFlag;
                            return toggledChar;
                        }
                        return char;
                    })
                    .join('');
                break;
            }
            case 'camelcase':
                result = inputText
                    .toLowerCase()
                    .split(/[\s\-_]+/)
                    .map((word, index) =>
                        index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
                    )
                    .join('');
                break;
            case 'pascalcase':
                result = inputText
                    .toLowerCase()
                    .split(/[\s\-_]+/)
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join('');
                break;
            case 'snakecase':
                result = inputText.toLowerCase().replace(/\s+/g, '_');
                break;
            case 'kebabcase':
                result = inputText.toLowerCase().replace(/\s+/g, '-');
                break;
            case 'alternatingcase': {
                let isUpperCase = true;
                result = inputText
                    .split('')
                    .map((char) => {
                        if (/\w/.test(char)) {
                            const toggledChar = isUpperCase ? char.toUpperCase() : char.toLowerCase();
                            isUpperCase = !isUpperCase;
                            return toggledChar;
                        }
                        return char;
                    })
                    .join('');
                break;
            }
            default:
                result = inputText;
        }

        return result;
    };

    return { convertText };
}
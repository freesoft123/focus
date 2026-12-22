import { format }  from 'sql-formatter';

export default function convert ( value ) {
    let result = format(value || '', {
        indent: '    '
    });
    return result;
}
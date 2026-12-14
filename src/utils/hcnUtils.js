function formatHcn (hcn) {
    if (!hcn) return 'N/A';
    // Formats 10-digit Ontario HCN like 1234-567-890
    const digits = hcn.replace(/\D/g, '');
    if (digits.length === 10) {
        return `${digits.slice(0, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
    }
    return hcn;
}

export {formatHcn}
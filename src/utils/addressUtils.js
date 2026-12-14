function formatAddress(addressString){
    if(!addressString) return null;

    return addressString? `${addressString.line?.[0] || ''}\n${addressString.city || ''}, ${addressString.state || ''} ${addressString.postalCode || ''}`.replace(/^\n+|,\s*$/g, '')
    : 'N/A';
}

export {formatAddress};